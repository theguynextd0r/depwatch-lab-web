const ejs = require("ejs");
const redirects = require("follow-redirects");
const ws = require("ws");

function render(name) {
  return ejs.render("Hi <%= name %>", { name });
}

module.exports = { render, redirects, ws };
