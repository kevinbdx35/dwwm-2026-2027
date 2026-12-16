// Already written: do not change this file. Used by the control tests (*.test.js) of the week.
// runSpec() runs YOUR test file (a *.spec.js) with Vitest, on a copy of the exercise folder,
// with the right logic.js or with a wrong one (a file of the bugs/ folder). It answers true when
// every test of your file passes, false when at least one fails (or when the file has no test,
// or a test without expect: such a test checks nothing).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const HERE = import.meta.dirname;
const VITEST = path.join(HERE, 'node_modules', 'vitest', 'vitest.mjs');
let count = 0;

/**
 * Runs one spec file of an exercise folder, on a temporary copy of the folder.
 * @param {object} options
 * @param {string} options.folder - the exercise folder (absolute path)
 * @param {string} options.spec - the spec file name, in that folder (for example 'musees.spec.js')
 * @param {string} [options.logic] - a file (absolute path) copied over logic.js in the copy
 * @returns {{ passed: boolean, tests: number, output: string }}
 */
export function runSpec({ folder, spec, logic }) {
  count += 1;
  const copy = path.join(HERE, 'node_modules', '.essais', `${path.basename(folder)}-${process.pid}-${count}`);
  fs.rmSync(copy, { recursive: true, force: true });
  fs.cpSync(folder, copy, { recursive: true });
  if (logic !== undefined) {
    fs.copyFileSync(logic, path.join(copy, 'logic.js'));
  }
  const report = path.join(copy, 'report.json');
  const result = spawnSync(
    process.execPath,
    [
      VITEST,
      'run',
      spec,
      '--root',
      copy,
      '--reporter=json',
      `--outputFile=${report}`,
      '--watch=false',
      // A test without expect fails: it checks nothing.
      '--expect.requireAssertions',
    ],
    { cwd: copy, encoding: 'utf8', env: { ...process.env, EXERCISES_DIR: '' } },
  );
  let tests = 0;
  let failures = 1;
  if (fs.existsSync(report)) {
    const json = JSON.parse(fs.readFileSync(report, 'utf8'));
    tests = json.numPassedTests + json.numFailedTests;
    failures = json.numFailedTests + json.numFailedTestSuites;
  }
  fs.rmSync(copy, { recursive: true, force: true });
  return { passed: tests > 0 && failures === 0, tests, output: `${result.stdout}${result.stderr}` };
}

// The result of each spec file on the right logic.js, computed once per test file.
const onRightLogic = new Map();

/**
 * Is a wrong version caught? Only if your file is first green on the right logic.js (the normal case),
 * then red on the wrong one. An empty or unfinished file catches nothing.
 * @param {object} options
 * @param {string} options.folder - the exercise folder (absolute path)
 * @param {string} options.spec - the spec file name, in that folder
 * @param {string} options.logic - the wrong version (absolute path), copied over logic.js
 * @returns {boolean}
 */
export function catches({ folder, spec, logic }) {
  const key = `${folder}|${spec}`;
  if (!onRightLogic.has(key)) onRightLogic.set(key, runSpec({ folder, spec }).passed);
  if (!onRightLogic.get(key)) return false;
  return !runSpec({ folder, spec, logic }).passed;
}
