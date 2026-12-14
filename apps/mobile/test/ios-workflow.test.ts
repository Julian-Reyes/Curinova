import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import config from '../capacitor.config.ts';

const workflow = readFileSync(
  join(import.meta.dirname, '../../../.github/workflows/ios.yml'),
  'utf8',
);
const job = (name: string) => {
  const start = workflow.indexOf(`\n  ${name}:\n`);
  const next = workflow.slice(start + 1).search(/\n {2}[a-z0-9-]+:\n/);
  return next === -1 ? workflow.slice(start) : workflow.slice(start, start + 1 + next);
};

describe('iPhone build workflow (D35)', () => {
  it('builds on the Xcode 27 runner', () => {
    expect(job('simulator')).toContain('runs-on: xcode-27');
    expect(job('testflight')).toContain('runs-on: xcode-27');
  });

  it('opens the app with its permanent bundle ID', () => {
    expect(job('simulator')).toContain(`xcrun simctl launch "$DEVICE" ${config.appId ?? ''}`);
  });

  it('uploads to TestFlight only when started by hand from main, after the simulator build', () => {
    const testflight = job('testflight');
    expect(testflight).toContain(
      "if: github.event_name == 'workflow_dispatch' && inputs.testflight && github.ref == 'refs/heads/main'",
    );
    expect(testflight).toContain('needs: simulator');
    expect(testflight).toContain('CURRENT_PROJECT_VERSION=${{ github.run_number }}');
  });

  it('keeps the App Store Connect key out of the log and off the runner', () => {
    expect(workflow).not.toMatch(/echo[^\n]*ASC_KEY_P8/);
    expect(job('testflight')).toMatch(/if: always\(\)\n\s+run: rm -rf "\$RUNNER_TEMP\/asc"/);
  });

  it('puts a time limit on every job', () => {
    const jobs = workflow.slice(workflow.indexOf('\njobs:')).match(/^ {2}[a-z0-9-]+:\n/gm) ?? [];
    const limits = workflow.match(/timeout-minutes: \d+/g) ?? [];
    expect(jobs.length).toBe(2);
    expect(limits.length).toBe(jobs.length);
  });
});
