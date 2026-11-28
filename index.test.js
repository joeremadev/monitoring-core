import { test } from "node:test";
import assert from "node:assert/strict";

import {
  BACKUP_MAX_AGE_HOURS,
  SERVICE_LABELS,
  backupStatus,
  formatDetail,
  percentageOf,
  statusForPercentage,
} from "./index.js";

test("percentageOf clamps and rounds", () => {
  assert.equal(percentageOf(5, 100), 5);
  assert.equal(percentageOf(0, 100), 0);
  assert.equal(percentageOf(-5, 100), 0);
  assert.equal(percentageOf(150, 100), 100);
  assert.equal(percentageOf(1, 0), 0);
  assert.equal(percentageOf(Number.NaN, 100), 0);
});

test("statusForPercentage uses 50 and 75", () => {
  assert.equal(statusForPercentage(0), "ok");
  assert.equal(statusForPercentage(49), "ok");
  assert.equal(statusForPercentage(50), "warning");
  assert.equal(statusForPercentage(74), "warning");
  assert.equal(statusForPercentage(75), "critical");
  assert.equal(statusForPercentage(100), "critical");
});

test("formatDetail formats with thousands separators", () => {
  assert.equal(formatDetail(1234, 50000, "filas"), "1,234 de 50,000 filas");
});

test("backupStatus differentiates ok, skipped, stale and failed", () => {
  assert.equal(backupStatus("ok", 1), "ok");
  assert.equal(backupStatus("ok", 25), "warning");
  assert.equal(backupStatus("ok", BACKUP_MAX_AGE_HOURS), "critical");
  assert.equal(backupStatus("skipped", 1), "warning");
  assert.equal(backupStatus("failed", 1), "critical");
});

test("service labels are the canonical names", () => {
  assert.equal(SERVICE_LABELS.database, "Supabase");
  assert.equal(SERVICE_LABELS.r2, "Cloudflare R2");
  assert.equal(SERVICE_LABELS.resend, "Resend");
  assert.equal(SERVICE_LABELS.backups, "Backups");
});
