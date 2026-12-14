const assert = require("node:assert/strict");
const test = require("node:test");
const { isValidHost } = require("./server");

test("accepts hostnames and IP addresses", () => {
  for (const host of ["shop-printer.club", "localhost", "example.com.", "127.0.0.1", "::1"]) {
    assert.equal(isValidHost(host), true, `${host} should be accepted`);
  }
});

test("rejects malformed hosts and shell syntax", () => {
  for (const host of ["", "-example.com", "bad host", "example.com;echo", "example..com", `${"a".repeat(64)}.com`]) {
    assert.equal(isValidHost(host), false, `${host} should be rejected`);
  }
});
