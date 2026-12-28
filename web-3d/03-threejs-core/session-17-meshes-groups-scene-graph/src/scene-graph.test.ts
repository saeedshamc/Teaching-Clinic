import { describe, it, expect } from "vitest";
import * as THREE from "three";
import { createRobot, findByName, countObjects } from "./scene-graph";

describe("createRobot", () => {
  it("creates a group", () => {
    const robot = createRobot();
    expect(robot).toBeInstanceOf(THREE.Group);
  });

  it("has torso, head, arms, legs", () => {
    const robot = createRobot();
    expect(findByName(robot, "torso")).not.toBeNull();
    expect(findByName(robot, "head")).not.toBeNull();
    expect(findByName(robot, "armL")).not.toBeNull();
    expect(findByName(robot, "armR")).not.toBeNull();
    expect(findByName(robot, "legL")).not.toBeNull();
    expect(findByName(robot, "legR")).not.toBeNull();
  });

  it("head is above torso", () => {
    const robot = createRobot();
    const head = findByName(robot, "head")!;
    const torso = findByName(robot, "torso")!;
    expect(head.position.y).toBeGreaterThan(torso.position.y);
  });
});

describe("findByName", () => {
  it("finds nested nodes", () => {
    const robot = createRobot();
    const elbow = findByName(robot, "armL")!.userData.elbow;
    expect(elbow).toBeDefined();
  });

  it("returns null for missing", () => {
    const robot = createRobot();
    expect(findByName(robot, "nonexistent")).toBeNull();
  });
});

describe("countObjects", () => {
  it("counts all descendants", () => {
    const robot = createRobot();
    const count = countObjects(robot);
    expect(count).toBeGreaterThan(10);
  });
});
