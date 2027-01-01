// Web Games — game loop, input handling, scoring, collision detection.

export interface GameState {
  score: number;
  lives: number;
  level: number;
  gameOver: boolean;
  paused: boolean;
  time: number;
}

export interface GameEntity {
  id: string;
  position: { x: number; y: number; z: number };
  velocity: { x: number; y: number; z: number };
  size: number; // collision radius
  type: 'player' | 'enemy' | 'pickup' | 'obstacle';
}

export class Game {
  state: GameState;
  entities: GameEntity[] = [];
  private input = { left: false, right: false, up: false, down: false, action: false };

  constructor() {
    this.state = { score: 0, lives: 3, level: 1, gameOver: false, paused: false, time: 0 };
  }

  addEntity(entity: GameEntity) {
    this.entities.push(entity);
  }

  removeEntity(id: string) {
    this.entities = this.entities.filter(e => e.id !== id);
  }

  handleInput(key: string, pressed: boolean) {
    switch (key) {
      case 'ArrowLeft': this.input.left = pressed; break;
      case 'ArrowRight': this.input.right = pressed; break;
      case 'ArrowUp': this.input.up = pressed; break;
      case 'ArrowDown': this.input.down = pressed; break;
      case ' ': this.input.action = pressed; break;
    }
  }

  update(dt: number) {
    if (this.state.gameOver || this.state.paused) return;

    this.state.time += dt;

    // Update player movement
    const player = this.entities.find(e => e.type === 'player');
    if (player) {
      const speed = 5 * dt;
      if (this.input.left) player.position.x -= speed;
      if (this.input.right) player.position.x += speed;
      if (this.input.up) player.position.z -= speed;
      if (this.input.down) player.position.z += speed;
    }

    // Check collisions
    this.checkCollisions();
  }

  private checkCollisions() {
    const player = this.entities.find(e => e.type === 'player');
    if (!player) return;

    for (const entity of this.entities) {
      if (entity.type === 'pickup') {
        const dist = this.distance(player.position, entity.position);
        if (dist < player.size + entity.size) {
          this.state.score += 10;
          this.removeEntity(entity.id);
        }
      } else if (entity.type === 'enemy' || entity.type === 'obstacle') {
        const dist = this.distance(player.position, entity.position);
        if (dist < player.size + entity.size) {
          this.state.lives--;
          this.removeEntity(entity.id);
          if (this.state.lives <= 0) this.state.gameOver = true;
        }
      }
    }
  }

  private distance(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }): number {
    return Math.sqrt((b.x - a.x) ** 2 + (b.y - a.y) ** 2 + (b.z - a.z) ** 2);
  }

  pause() { this.state.paused = !this.state.paused; }

  reset() {
    this.state = { score: 0, lives: 3, level: 1, gameOver: false, paused: false, time: 0 };
    this.entities = [];
  }
}

// High score manager
export class HighScoreManager {
  private scores: { name: string; score: number; date: string }[] = [];

  add(name: string, score: number) {
    this.scores.push({ name, score, date: new Date().toISOString() });
    this.scores.sort((a, b) => b.score - a.score);
    this.scores = this.scores.slice(0, 10); // top 10
  }

  get top(): { name: string; score: number; date: string }[] {
    return this.scores;
  }

  get best(): number {
    return this.scores[0]?.score || 0;
  }
}
