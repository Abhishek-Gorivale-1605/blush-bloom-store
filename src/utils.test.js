import test from "node:test";
import assert from "node:assert/strict";
import { money } from "./utils.js";

test("money formats Indian rupee amounts", () => {
  assert.equal(money(1000), "₹1,000");
  assert.equal(money(0), "₹0");
});