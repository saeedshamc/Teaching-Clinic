// Educational & Scientific Visualization — molecular structures, physics sims,
// math visualizations, interactive lessons.

// Molecule representation
export interface Atom {
  id: string;
  element: string;
  position: { x: number; y: number; z: number };
  radius: number; // covalent radius for display
}

export interface Bond {
  atom1: string;
  atom2: string;
  order: 1 | 2 | 3; // single, double, triple
}

export interface Molecule {
  name: string;
  formula: string;
  atoms: Atom[];
  bonds: Bond[];
}

// Water molecule example
export const WATER: Molecule = {
  name: 'Water',
  formula: 'H₂O',
  atoms: [
    { id: 'O', element: 'O', position: { x: 0, y: 0, z: 0 }, radius: 0.66 },
    { id: 'H1', element: 'H', position: { x: 0.96, y: 0, z: 0 }, radius: 0.31 },
    { id: 'H2', element: 'H', position: { x: -0.24, y: 0.93, z: 0 }, radius: 0.31 },
  ],
  bonds: [
    { atom1: 'O', atom2: 'H1', order: 1 },
    { atom1: 'O', atom2: 'H2', order: 1 },
  ],
};

// Physics simulation — projectile motion
export interface Projectile {
  position: { x: number; y: number; z: number };
  velocity: { x: number; y: number; z: number };
  mass: number;
}

export function projectilePosition(p: Projectile, t: number, gravity = 9.8): { x: number; y: number; z: number } {
  return {
    x: p.position.x + p.velocity.x * t,
    y: p.position.y + p.velocity.y * t - 0.5 * gravity * t * t,
    z: p.position.z + p.velocity.z * t,
  };
}

// Trajectory points
export function trajectory(p: Projectile, duration = 5, steps = 50): { x: number; y: number; z: number }[] {
  const points: { x: number; y: number; z: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * duration;
    points.push(projectilePosition(p, t));
  }
  return points;
}

// Math visualization — function plotter
export function plotFunction(fn: (x: number) => number, xMin: number, xMax: number, steps = 100): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + (i / steps) * (xMax - xMin);
    points.push({ x, y: fn(x) });
  }
  return points;
}

// Interactive lesson structure
export interface Lesson {
  id: string;
  title: string;
  description: string;
  objectives: string[];
  sections: LessonSection[];
}

export interface LessonSection {
  id: string;
  title: string;
  content: string;
  visualization?: string; // 3D model URL or shader name
  interactive?: boolean;
}

export function createLesson(id: string, title: string, description: string): Lesson {
  return {
    id, title, description,
    objectives: [],
    sections: [],
  };
}

// Quiz system
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export function checkAnswer(question: QuizQuestion, selectedIndex: number): { correct: boolean; explanation: string } {
  return {
    correct: selectedIndex === question.correctAnswer,
    explanation: question.explanation,
  };
}

// Progress tracking
export class LessonProgress {
  private completed = new Set<string>();
  private quizScores = new Map<string, number>();

  completeLesson(lessonId: string) {
    this.completed.add(lessonId);
  }

  recordQuizScore(lessonId: string, score: number) {
    this.quizScores.set(lessonId, score);
  }

  isCompleted(lessonId: string): boolean {
    return this.completed.has(lessonId);
  }

  getScore(lessonId: string): number {
    return this.quizScores.get(lessonId) || 0;
  }

  getProgress(): { completed: number; total: number; percentage: number } {
    const total = 10; // assume 10 lessons
    const completed = this.completed.size;
    return {
      completed,
      total,
      percentage: (completed / total) * 100,
    };
  }
}
