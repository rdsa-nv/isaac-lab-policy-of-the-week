import { describe, expect, it } from "vitest";
import { latestPolicy, policies } from "./policies";

describe("weekly policy catalog", () => {
  it("keeps issue numbers and slugs unique", () => {
    expect(new Set(policies.map((policy) => policy.issue)).size).toBe(policies.length);
    expect(new Set(policies.map((policy) => policy.slug)).size).toBe(policies.length);
  });

  it("orders the latest policy first", () => {
    const dates = policies.map((policy) => Date.parse(policy.published));
    expect(dates).toEqual([...dates].sort((a, b) => b - a));
    expect(latestPolicy).toBe(policies[0]);
  });

  it("publishes verifiable release metadata", () => {
    for (const policy of policies) {
      expect(policy.checkpoint.sha256).toMatch(/^[a-f0-9]{64}$/);
      expect(policy.checkpoint.publisher.length).toBeGreaterThan(1);
      expect(policy.isaacLabRevision).toMatch(/^[a-f0-9]{7,40}$/);
      expect(policy.checkpoint.url).toMatch(/^https:\/\//);
      expect(policy.checkpoint.manifestUrl).toContain("/releases/download/");
      expect(policy.runCommand).toContain(policy.checkpoint.url);
      expect(policy.runCommand).toContain(policy.checkpoint.sha256);
      expect(policy.rollout.ariaLabel.length).toBeGreaterThan(10);
      expect(policy.rollout.hudLabel.length).toBeGreaterThan(3);
      expect(policy.provenance.length).toBeGreaterThan(40);
    }
  });
});
