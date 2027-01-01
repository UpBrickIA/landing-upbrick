import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { isMigrationFile, migrationName, pendingMigrations } from "./migration-plan.mjs";
const PROJECT_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

test("_migrations keys on basename, not path", () => {
  assert.equal(migrationName("/migrations/0002_properties.sql"), "0002_properties.sql");
  assert.equal(migrationName("migrations/archive/0001_legacy.sql"), "0001_legacy.sql");
  assert.equal(migrationName("0001_properties.sql"), "0001_properties.sql");
});

test("a previously applied basename is not scheduled again", () => {
  assert.deepEqual(
    pendingMigrations(["/migrations/archive/0001_legacy.sql"], ["0001_legacy.sql"]),
    [],
  );
});

test("pending migrations are returned in name order", () => {
  assert.deepEqual(
    pendingMigrations(
      ["/migrations/0003_c.sql", "/migrations/0001_a.sql", "/migrations/0002_b.sql"],
      ["0001_a.sql"],
    ),
    [
      { name: "0002_b.sql", path: "/migrations/0002_b.sql" },
      { name: "0003_c.sql", path: "/migrations/0003_c.sql" },
    ],
  );
});

test("non-SQL entries and nested directories are ignored", () => {
  assert.equal(isMigrationFile("archive"), false);
  assert.deepEqual(pendingMigrations(["archive", "README.md"], []), []);
});

test("the project stores migrations at the directory root", () => {
  const entries = readdirSync(join(PROJECT_ROOT, "migrations"));
  const sqlFiles = entries.filter(isMigrationFile);
  assert.ok(sqlFiles.length > 0);
  assert.ok(sqlFiles.every((name) => !name.includes("/")));
});
