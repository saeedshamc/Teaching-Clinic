# راه‌حل تمرین‌های جلسهٔ ۱۴۱

## ۱. Molecule

```ts
WATER.atoms.length === 3; // O + 2H
WATER.bonds.length === 2;
```

## ۲. Projectile

```ts
const p = { position: {x:0,y:0,z:0}, velocity: {x:10,y:10,z:0}, mass: 1 };
projectilePosition(p, 1) // → { x: 10, y: ~5.1, z: 0 }
```

## ۳. Trajectory

```ts
trajectory(p, 5, 50).length === 51; // 0 to 50 inclusive
```

## ۴. Function plotter

```ts
plotFunction(x => x*x, 0, 10, 100).length === 101;
// points[100].y === 100
```

## ۵. Lesson creation

```ts
const lesson = createLesson('l1', 'Intro', 'Learn basics');
lesson.sections.push({ id: 's1', title: 'Part 1', content: '...' });
// lesson.sections.length === 1
```

## ۶. Quiz

```ts
const q = { id:'q1', question:'2+2?', options:['3','4','5'], correctAnswer:1, explanation:'4' };
checkAnswer(q, 1).correct === true;
checkAnswer(q, 0).correct === false;
```

## ۷. Progress tracking

```ts
const progress = new LessonProgress();
for (let i = 0; i < 5; i++) progress.completeLesson(`l${i}`);
progress.getProgress().completed === 5;
progress.getProgress().percentage === 50;
```

## ۸. Full lesson

```ts
const lesson = createLesson('photosynthesis', 'Photosynthesis', 'How plants make food');
lesson.objectives.push('Understand light reactions');
lesson.sections.push(
  { id: 'intro', title: 'Introduction', content: '...' },
  { id: 'process', title: 'Process', content: '...', interactive: true },
  { id: 'quiz', title: 'Quiz', content: '...' },
);
```
