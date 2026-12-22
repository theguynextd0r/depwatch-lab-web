const test = require("node:test");
const assert = require("node:assert");
const { render } = require("../src/index.js");

test("render greets", () => {
  assert.strictEqual(render("Ada"), "Hi Ada");
});
