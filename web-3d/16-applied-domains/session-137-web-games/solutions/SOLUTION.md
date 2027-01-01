# راه‌حل تمرین‌های جلسهٔ ۱۳۷

## ۱. Game state

```ts
const game = new Game();
game.state.score === 0;
game.state.lives === 3;
game.state.gameOver === false;
```

## ۲. Entity management

```ts
game.addEntity(player);
game.addEntity(pickup);
game.addEntity(enemy);
game.removeEntity('enemy1');
game.entities.length === 2;
```

## ۳. Input handling

```ts
game.handleInput('ArrowLeft', true);
game.update(0.1);
player.position.x < 0; // moved left
```

## ۴. Pickup collision

```ts
game.addEntity(makePlayer());
game.addEntity(makePickup(0.4)); // close
game.update(0.016);
game.state.score === 10;
```

## ۵. Enemy collision

```ts
game.addEntity(makePlayer());
game.addEntity(makeEnemy(0.4));
game.update(0.016);
game.state.lives === 2;
```

## ۶. Game over

```ts
game.state.lives = 1;
game.addEntity(makePlayer());
game.addEntity(makeEnemy(0.4));
game.update(0.016);
game.state.gameOver === true;
```

## ۷. Full game

```ts
class MiniGame extends Game {
  spawnWave() {
    for (let i = 0; i < 5; i++) {
      this.addEntity({
        id: `enemy${i}`,
        position: { x: Math.random() * 10 - 5, y: 0, z: Math.random() * 10 - 5 },
        velocity: { x: 0, y: 0, z: 0 },
        size: 0.5, type: 'enemy',
      });
    }
  }
}
```

## ۸. High score

```ts
const hs = new HighScoreManager();
hs.add('Alice', 100);
hs.add('Bob', 200);
hs.top[0].name === 'Bob'; // sorted
```
