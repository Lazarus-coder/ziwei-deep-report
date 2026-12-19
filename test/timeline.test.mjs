import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

test("timeline headings use chart facts and invalid drafts preserve the last render", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "timeline-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const render = fileURLToPath(new URL("../render/render-report.mjs", import.meta.url));
  const decades = Array.from({ length: 8 }, (_, i) => ({
    no: i + 1, range: [1 + i * 10, 10 + i * 10], startYear: 2000 + i * 10, endYear: 2009 + i * 10, palace: "命宫"
  }));
  const liunian = Array.from({ length: 80 }, (_, i) => ({ year: 2000 + i, age: i + 1, ganZhi: "庚辰" }));
  const keyYears = [{ head: "2000 错误｜虚99" }, { year: 2009 }];
  const content = {
    timeline: { decades: decades.map(({ no }) => ({ no, keyYears: no === 1 ? keyYears : [] })) },
    yearNotes: Object.fromEntries(liunian.map(({ year }) => [year, "主题"]))
  };
  writeFileSync(join(dir, "data.json"), JSON.stringify({ decades, liunian }));
  function run() {
    writeFileSync(join(dir, "content.json"), JSON.stringify(content));
    return spawnSync(process.execPath, [render, "content.json", "data.json", "out.html"], { cwd: dir, encoding: "utf8" });
  }
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  const output = () => readFileSync(join(dir, "out.html"), "utf8");
  const valid = output();
  assert.match(valid, /2000 庚辰｜虚1｜庚辰年/);
  assert.match(valid, /2009 庚辰｜虚10/);
  for (const year of [2000, 2010]) {
    keyYears[1].year = year;
    assert.match(run().stderr, /keyYears/);
  }
  keyYears[1].year = 2009;
  content.yearStars = { 2080: true };
  assert.match(run().stderr, /yearStars\.2080/);
  delete content.yearStars;
  content.yearNotes[2025] = " ";
  assert.match(run().stderr, /yearNotes\.2025/);
  content.yearNotes[2025] = "主题";
  content.timeline.decades[1].no = 1;
  assert.match(run().stderr, /decades\[1\]\.no/);
  assert.equal(output(), valid);
});
