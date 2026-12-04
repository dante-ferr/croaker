import { test } from "node:test";
import assert from "node:assert/strict";
import { croakLengthIssue, unescapeSanitized } from "../utils/croakLength.ts";

const MAX = 280;
// What xss-clean does to "<" before the controllers see the body.
const sanitize = (s: string) => s.replace(/</g, "&lt;");

test("280 typed characters containing '<' are accepted", () => {
  const text = "<".repeat(10) + "a".repeat(270);
  assert.equal(text.length, 280);
  assert.ok(sanitize(text).length > MAX); // would have been rejected after sanitization
  assert.equal(croakLengthIssue(text, MAX), null);
});

test("281 typed characters are rejected", () => {
  assert.match(croakLengthIssue("a".repeat(281), MAX) ?? "", /at most 280/);
});

test("empty or missing text is rejected", () => {
  assert.equal(croakLengthIssue("", MAX), "Please write something");
  assert.equal(croakLengthIssue(undefined, MAX), "Please write something");
});

test("unescapeSanitized restores the typed length", () => {
  const text = "<b>".repeat(93) + "a";
  assert.equal(unescapeSanitized(sanitize(text)).length, text.length);
});
