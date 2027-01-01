import assert from "node:assert/strict";
import { test } from "node:test";
import { requireApiKey } from "./private.ts";

const API_KEY_ENV = "UPBRICK_API_KEY";

function withApiKey(value: string | undefined, run: () => void) {
  const previous = process.env[API_KEY_ENV];
  if (value === undefined) delete process.env[API_KEY_ENV];
  else process.env[API_KEY_ENV] = value;

  try {
    run();
  } finally {
    if (previous === undefined) delete process.env[API_KEY_ENV];
    else process.env[API_KEY_ENV] = previous;
  }
}

test("private API stays unavailable until an API key is configured", () => {
  withApiKey(undefined, () => {
    const response = requireApiKey(new Request("https://upbrick.test/api/v1"));
    assert.equal(response?.status, 503);
  });
});

test("private API accepts only its configured key", () => {
  withApiKey("test-key-not-a-secret", () => {
    const allowed = requireApiKey(
      new Request("https://upbrick.test/api/v1", {
        headers: { authorization: "Bearer test-key-not-a-secret" },
      }),
    );
    const denied = requireApiKey(
      new Request("https://upbrick.test/api/v1", {
        headers: { "x-upbrick-key": "wrong-key" },
      }),
    );

    assert.equal(allowed, null);
    assert.equal(denied?.status, 401);
  });
});
