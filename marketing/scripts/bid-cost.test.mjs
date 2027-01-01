import { test } from "node:test";
import assert from "node:assert/strict";
import {
  bidCost, decodeComparison, encodeComparison, euro, initialComparison,
  inputs, validField, yearCost,
} from "../app/pricing/cost.ts";

const example = { people: "5", hours: "40", rate: "50", preHours: "0", preRate: "50", expenses: "0" };
const comparison = { plan: "vanguard", billing: "annual", values: { ...example, preHours: "100", expenses: "5000" } };
const restored = (item) => decodeComparison(JSON.stringify(item));

test("the reset example is 200 bid hours and €10,000, with no extras charged", () => {
  assert.deepEqual(initialComparison, { values: example, plan: "summit", billing: "monthly" });
  assert.deepEqual(bidCost(example), {
    cost: 10000, totalHours: 200, bidHours: 200, bidStaff: 10000, preHours: 0, preStaff: 0, expenses: 0,
  });
  assert.equal(euro(bidCost(example).cost), "€10,000");
});

test("the expanded €20,000 example adds pooled pre-bid hours and expenses only once", () => {
  assert.deepEqual(bidCost(comparison.values), {
    cost: 20000, totalHours: 300, bidHours: 200, bidStaff: 10000, preHours: 100, preStaff: 5000, expenses: 5000,
  });
  const result = bidCost({ ...comparison.values, people: "8", preRate: "30" });
  assert.equal(result.cost, 16000 + 3000 + 5000);
  assert.equal(result.totalHours, 320 + 100);
});

test("decimal points and commas are interchangeable and each staff line rounds once", () => {
  const values = { people: "3", hours: "0,10", rate: "0.05", preHours: "0.1", preRate: "0,05", expenses: "0,99" };
  assert.deepEqual(bidCost(values), {
    cost: 1.02, totalHours: 0.4, bidHours: 0.3, bidStaff: 0.02, preHours: 0.1, preStaff: 0.01, expenses: 0.99,
  });
  assert.equal(euro(bidCost(values).cost), "€1.02");
  assert.equal(bidCost({ ...example, people: "1", hours: "1.5", rate: "2.01" }).cost, 3.02);
});

test("zero rates or hours yield zero staff costs and leave direct expenses intact", () => {
  assert.equal(bidCost({ ...example, hours: "0" }).cost, 0);
  assert.equal(bidCost({ ...example, rate: "0", preRate: "0", preHours: "90", expenses: "15.87" }).cost, 15.87);
  assert.equal(bidCost({ ...example, hours: "0", preHours: "10" }).cost, 500);
});

test("all ceilings are inclusive and checked before multiplication", () => {
  const limits = Object.fromEntries(inputs.map(({ key, max }) => [key, String(max)]));
  assert.deepEqual(bidCost(limits), {
    cost: 101010000000, totalHours: 10100000, bidHours: 10000000, bidStaff: 100000000000,
    preHours: 100000, preStaff: 1000000000, expenses: 10000000,
  });
  assert.equal(validField("expenses", "10000000.00"), 10000000);
  for (const { key, max } of inputs) {
    const over = key === "people" ? String(max + 1) : max + ".01";
    assert.equal(bidCost({ ...example, [key]: over }), null, key);
  }
});

test("incomplete, nonnumeric or out-of-range fields prevent a misleading estimate", () => {
  for (const { key } of inputs) {
    for (const text of [null, undefined, true, 12, "", " ", "12.", "12,", "1,23.4", "1.234", "1e2",
      "€5", "-1", "+1", " 1", "0".repeat(12) + "1", "NaN", "Infinity"]) {
      assert.equal(validField(key, text), null, key + " " + text);
      assert.equal(bidCost({ ...example, [key]: text }), null);
    }
  }
  for (const text of ["0", "0.0", "1.0", "1,5"]) assert.equal(validField("people", text), null);
  assert.equal(validField("people", "1"), 1);
});

test("legacy values keep the original rate, team, frequency and plan without extra charges", () => {
  const legacy = { ...comparison, values: { people: "4", hours: "40", rate: "75" } };
  const migrated = restored(legacy);
  assert.deepEqual(migrated, { ...comparison, values: { ...example, ...legacy.values } });
  assert.equal(bidCost(migrated.values).cost, 12000);
  assert.notDeepEqual(migrated.values, initialComparison.values);
  assert.deepEqual(decodeComparison(encodeComparison(migrated)), migrated);
  assert.equal(restored({ ...legacy, values: { ...legacy.values, hours: "35," } }).values.hours, "35");
  assert.equal(bidCost(restored({ ...legacy, values: { ...legacy.values, rate: "" } }).values), null);
});

test("session round trips retain only known editable fields, plan and billing", () => {
  const newValues = { ...comparison.values, preRate: "47,85", expenses: "1.08" };
  const known = { ...comparison, values: newValues };
  const saved = encodeComparison({ ...known, fee: 0, values: { ...newValues, cost: 0, note: "discard" } });
  assert.deepEqual(JSON.parse(saved), { version: 2, ...known });
  assert.deepEqual(decodeComparison(saved), known);
  assert.equal(bidCost(decodeComparison(saved).values).cost, 14786.08);
  const invalid = encodeComparison({ ...comparison, values: { ...example, preRate: "discard" } });
  assert.ok(!invalid.includes("discard"));
  assert.equal(decodeComparison(invalid).values.preRate, "");
  assert.equal(bidCost(decodeComparison(invalid).values), null);
  assert.ok(!encodeComparison({ ...comparison, plan: "discard", billing: "discard" }).includes("discard"));
});

test("corrupt, oversized and future sessions are rejected instead of partially restored", () => {
  const saved = { version: 2, ...comparison };
  for (const raw of ["", null, "null", "[]", "{", " ".repeat(1025) + JSON.stringify(saved)]) {
    assert.deepEqual(decodeComparison(raw), initialComparison);
  }
  for (const patch of [
    { version: 3 }, { version: undefined }, { values: [] }, { values: null },
    { plan: "admin" }, { billing: "quarterly" }, { values: { ...comparison.values, people: 2 } },
    { values: { ...comparison.values, expenses: undefined } }, { values: { ...comparison.values, hours: "-1" } },
  ]) assert.deepEqual(restored({ ...saved, ...patch }), initialComparison);
});

test("price comparisons use annual or twelve monthly base fees independently of bid costs", () => {
  for (const [plan, monthly, annual] of [["vanguard", 299, 2988], ["summit", 699, 7188]]) {
    assert.equal(yearCost(plan, "monthly"), monthly * 12);
    assert.equal(yearCost(plan, "annual"), annual);
  }
});
