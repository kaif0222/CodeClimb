#!/usr/bin/env node

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const EXPECTED_TOTAL = 3000;
const EXPECTED_DIFFICULTIES = {
  beginner: 600,
  elementary: 600,
  intermediate: 750,
  advanced: 675,
  expert: 375,
};
const EXPECTED_TYPES = new Set(["concept", "code_trace", "debugging", "application", "complexity"]);
const OPTION_KEYS = ["A", "B", "C", "D"];
const sourcePath = process.argv[2];
const outputDir = path.resolve(process.argv[3] ?? path.join(process.cwd(), "..", "question-import"));

if (!sourcePath) {
  console.error("Usage: node scripts/prepare-question-import.mjs <questions.jsonl> [output-directory]");
  process.exit(2);
}

function fail(message) {
  throw new Error(message);
}

function nonEmpty(value, field, id) {
  if (typeof value !== "string" || value.trim().length === 0) {
    fail(`${id}: ${field} must be a non-empty string`);
  }
  return value;
}

function csvCell(value) {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

function writeCsv(fileName, headers, rows) {
  const body = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n") + "\r\n";
  writeFileSync(path.join(outputDir, fileName), body, "utf8");
}

const lines = readFileSync(path.resolve(sourcePath), "utf8").split(/\r?\n/).filter((line) => line.trim().length > 0);
if (lines.length !== EXPECTED_TOTAL) {
  fail(`Expected ${EXPECTED_TOTAL} non-empty JSONL records, found ${lines.length}`);
}

const difficultyTotals = Object.fromEntries(Object.keys(EXPECTED_DIFFICULTIES).map((key) => [key, 0]));
const answerTotals = Object.fromEntries(OPTION_KEYS.map((key) => [key, 0]));
const questionIds = new Set();
const questionTexts = new Set();
const topics = new Map();
const questionRows = [];
const answerRows = [];
const errors = [];
const normalizedBlankOptions = [];

for (const [index, line] of lines.entries()) {
  const lineNumber = index + 1;
  let record;
  try {
    record = JSON.parse(line);
  } catch (error) {
    errors.push(`Line ${lineNumber}: invalid JSON (${error.message})`);
    continue;
  }

  try {
    const id = nonEmpty(record.id, "id", `Line ${lineNumber}`);
    const expectedId = `PY${String(lineNumber).padStart(6, "0")}`;
    if (id !== expectedId) fail(`Expected sequential id ${expectedId}, found ${id}`);
    if (questionIds.has(id)) fail(`Duplicate id ${id}`);
    questionIds.add(id);

    const questionText = nonEmpty(record.question_text, "question_text", id).trim();
    const normalizedText = questionText.toLowerCase().replace(/\s+/g, " ");
    if (questionTexts.has(normalizedText)) fail(`Duplicate normalized question_text: ${id}`);
    questionTexts.add(normalizedText);

    if (record.language !== "Python") fail(`${id}: language must be Python`);
    const pythonVersion = nonEmpty(record.python_version, "python_version", id);
    const topicCode = nonEmpty(record.topic_code, "topic_code", id);
    const topicName = nonEmpty(record.topic_name, "topic_name", id);
    if (!/^PY-[A-Z]{3}$/.test(topicCode)) fail(`${id}: invalid topic_code ${topicCode}`);
    const knownTopic = topics.get(topicCode);
    if (knownTopic && knownTopic !== topicName) fail(`${id}: topic name conflicts for ${topicCode}`);
    topics.set(topicCode, topicName);

    const difficulty = nonEmpty(record.difficulty, "difficulty", id);
    if (!(difficulty in difficultyTotals)) fail(`${id}: invalid difficulty ${difficulty}`);
    difficultyTotals[difficulty] += 1;

    const questionType = nonEmpty(record.question_type, "question_type", id);
    if (!EXPECTED_TYPES.has(questionType)) fail(`${id}: invalid question_type ${questionType}`);

    const options = record.options;
    if (!Array.isArray(options) || options.length !== 4) fail(`${id}: expected exactly four options`);
    if (options.map((option) => option.key).join(",") !== OPTION_KEYS.join(",")) {
      fail(`${id}: options must appear once each in A, B, C, D order`);
    }
    const correctOptionKey = nonEmpty(record.correct_option_key, "correct_option_key", id);
    if (!OPTION_KEYS.includes(correctOptionKey)) fail(`${id}: invalid correct_option_key ${correctOptionKey}`);
    for (const option of options) {
      if (typeof option.text !== "string") fail(`${id}: option ${option.key} must contain text`);
      if (option.text.trim().length === 0) {
        if (option.key === correctOptionKey) fail(`${id}: the correct answer option is blank`);
        const representsPrintedOutput = /^what is printed\?/i.test(questionText);
        option.text = representsPrintedOutput ? "No output" : "''";
        normalizedBlankOptions.push(`${id}:${option.key} → ${representsPrintedOutput ? "No output" : "''"}`);
      }
      nonEmpty(option.text, `option ${option.key}`, id);
    }
    answerTotals[correctOptionKey] += 1;

    const optionExplanations = record.option_explanations;
    if (!Array.isArray(optionExplanations) || optionExplanations.length !== 4) {
      fail(`${id}: expected four option explanations`);
    }
    if (optionExplanations.map((item) => item.option_key).sort().join(",") !== [...OPTION_KEYS].sort().join(",")) {
      fail(`${id}: option explanations must cover A, B, C, and D exactly once`);
    }
    optionExplanations.forEach((item) => nonEmpty(item.text, `explanation for ${item.option_key}`, id));

    if (!Array.isArray(record.tags) || record.tags.length < 2 || record.tags.some((tag) => typeof tag !== "string" || !tag.trim())) {
      fail(`${id}: tags must contain at least two non-empty strings`);
    }
    if (record.status !== "draft") fail(`${id}: expected draft status, found ${record.status}`);

    questionRows.push([
      id,
      "Python",
      pythonVersion,
      topicCode,
      nonEmpty(record.subtopic, "subtopic", id),
      difficulty,
      questionType,
      nonEmpty(record.learning_objective, "learning_objective", id),
      questionText,
      record.code_language ?? null,
      JSON.stringify(options),
      JSON.stringify(record.tags),
      "draft",
    ]);
    answerRows.push([
      id,
      correctOptionKey,
      nonEmpty(record.explanation, "explanation", id),
      JSON.stringify(optionExplanations),
    ]);
  } catch (error) {
    errors.push(`Line ${lineNumber}: ${error.message}`);
  }
}

for (const [difficulty, expected] of Object.entries(EXPECTED_DIFFICULTIES)) {
  if (difficultyTotals[difficulty] !== expected) errors.push(`${difficulty}: expected ${expected}, found ${difficultyTotals[difficulty]}`);
}
for (const key of OPTION_KEYS) {
  if (answerTotals[key] !== EXPECTED_TOTAL / 4) errors.push(`Correct option ${key}: expected ${EXPECTED_TOTAL / 4}, found ${answerTotals[key]}`);
}
if (topics.size !== 20) errors.push(`Expected 20 topics, found ${topics.size}`);

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} issue(s):`);
  for (const error of errors.slice(0, 40)) console.error(`- ${error}`);
  if (errors.length > 40) console.error(`- … and ${errors.length - 40} more`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
const topicRows = [...topics.entries()].sort(([left], [right]) => left.localeCompare(right));
writeCsv("topics.csv", ["topic_code", "topic_name"], topicRows);
writeCsv(
  "questions.csv",
  ["id", "language", "python_version", "topic_code", "subtopic", "difficulty", "question_type", "learning_objective", "question_text", "code_language", "options", "tags", "status"],
  questionRows,
);
writeCsv(
  "question_answer_keys.csv",
  ["question_id", "correct_option_key", "explanation", "option_explanations"],
  answerRows,
);

console.log(`Validated ${questionRows.length} questions across ${topics.size} topics.`);
console.log(`Difficulty totals: ${Object.entries(difficultyTotals).map(([key, value]) => `${key} ${value}`).join(" · ")}`);
console.log(`Answer key balance: ${OPTION_KEYS.map((key) => `${key} ${answerTotals[key]}`).join(" · ")}`);
if (normalizedBlankOptions.length > 0) {
  console.log(`Blank choices made explicit in the import files (${normalizedBlankOptions.length}): ${normalizedBlankOptions.join(", ")}`);
}
console.log(`Created import files in ${outputDir}`);
