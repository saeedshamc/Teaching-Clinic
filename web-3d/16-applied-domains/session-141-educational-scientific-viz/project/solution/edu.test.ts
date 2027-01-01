import { describe, it, expect } from 'vitest';
import { WATER, projectilePosition, trajectory, plotFunction, createLesson, checkAnswer, LessonProgress, type QuizQuestion } from './edu.js';

describe('molecule', () => {
  it('water has 3 atoms and 2 bonds', () => {
    expect(WATER.atoms).toHaveLength(3);
    expect(WATER.bonds).toHaveLength(2);
  });
  it('water formula is correct', () => {
    expect(WATER.formula).toContain('H');
    expect(WATER.formula).toContain('O');
  });
});

describe('projectile motion', () => {
  it('calculates position at t=0', () => {
    const p = { position: { x: 0, y: 0, z: 0 }, velocity: { x: 10, y: 10, z: 0 }, mass: 1 };
    const pos = projectilePosition(p, 0);
    expect(pos.x).toBe(0);
    expect(pos.y).toBe(0);
  });
  it('calculates position at t=1', () => {
    const p = { position: { x: 0, y: 0, z: 0 }, velocity: { x: 10, y: 10, z: 0 }, mass: 1 };
    const pos = projectilePosition(p, 1);
    expect(pos.x).toBe(10);
    expect(pos.y).toBeCloseTo(10 - 4.9); // 10 - 0.5*9.8*1
  });
  it('generates trajectory', () => {
    const p = { position: { x: 0, y: 0, z: 0 }, velocity: { x: 10, y: 10, z: 0 }, mass: 1 };
    const path = trajectory(p, 2, 20);
    expect(path).toHaveLength(21);
    expect(path[0].x).toBe(0);
    expect(path[20].x).toBe(20); // 10 * 2
  });
});

describe('function plotter', () => {
  it('plots linear function', () => {
    const points = plotFunction(x => x * 2, 0, 10, 10);
    expect(points[0].y).toBe(0);
    expect(points[10].y).toBe(20);
  });
  it('plots quadratic', () => {
    const points = plotFunction(x => x * x, 0, 5, 5);
    expect(points[5].y).toBe(25);
  });
});

describe('lesson structure', () => {
  it('creates lesson', () => {
    const lesson = createLesson('l1', 'Introduction', 'Learn basics');
    expect(lesson.id).toBe('l1');
    expect(lesson.title).toBe('Introduction');
  });
});

describe('quiz', () => {
  const question: QuizQuestion = {
    id: 'q1', question: 'What is 2+2?', options: ['3', '4', '5'], correctAnswer: 1,
    explanation: '2+2=4',
  };
  it('checks correct answer', () => {
    const result = checkAnswer(question, 1);
    expect(result.correct).toBe(true);
  });
  it('checks wrong answer', () => {
    const result = checkAnswer(question, 0);
    expect(result.correct).toBe(false);
    expect(result.explanation).toBe('2+2=4');
  });
});

describe('progress tracking', () => {
  it('tracks completed lessons', () => {
    const progress = new LessonProgress();
    progress.completeLesson('l1');
    progress.completeLesson('l2');
    expect(progress.isCompleted('l1')).toBe(true);
    expect(progress.isCompleted('l3')).toBe(false);
  });
  it('calculates progress percentage', () => {
    const progress = new LessonProgress();
    for (let i = 0; i < 5; i++) progress.completeLesson(`l${i}`);
    const p = progress.getProgress();
    expect(p.completed).toBe(5);
    expect(p.percentage).toBe(50);
  });
});
