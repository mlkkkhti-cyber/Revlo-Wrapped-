/**
 * Canvas Particle Burst Engine
 * Renders high-velocity holographic foil shards, prismatic glitter, and golden sparks.
 */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  rotation: number;
  rotSpeed: number;
  shape: 'shard' | 'spark' | 'diamond';
  aspectRatio: number;
}

const HOLOGRAPHIC_COLORS = [
  '#F59E0B', // Solar Amber
  '#EC4899', // Prismatic Magenta
  '#06B6D4', // Cyan
  '#8B5CF6', // Royal Violet
  '#10B981', // Emerald Mint
  '#FFFFFF', // White Spark
  '#FCD34D', // Gold
  '#38BDF8', // Sky Blue
];

export class ParticleEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private particles: Particle[] = [];
  private animationFrameId: number | null = null;
  private isRunning: boolean = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.resize();
  }

  public resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    if (this.ctx) {
      this.ctx.scale(dpr, dpr);
    }
  }

  public burst(originX?: number, originY?: number, count = 80) {
    const rect = this.canvas.getBoundingClientRect();
    const x = originX !== undefined ? originX : rect.width / 2;
    const y = originY !== undefined ? originY : rect.height / 2;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 12;
      const color = HOLOGRAPHIC_COLORS[Math.floor(Math.random() * HOLOGRAPHIC_COLORS.length)];
      const shapes: Particle['shape'][] = ['shard', 'spark', 'diamond'];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];

      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed * (0.8 + Math.random() * 0.4),
        vy: Math.sin(angle) * speed * (0.8 + Math.random() * 0.4) - 2.5, // slight upward bias
        size: 3 + Math.random() * 7,
        color,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.018,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        shape,
        aspectRatio: 1 + Math.random() * 2,
      });
    }

    if (!this.isRunning) {
      this.isRunning = true;
      this.loop();
    }
  }

  private loop = () => {
    if (!this.ctx || !this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    this.ctx.clearRect(0, 0, rect.width, rect.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];

      // Physics
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22; // gravity
      p.vx *= 0.96; // air resistance
      p.vy *= 0.96;
      p.rotation += p.rotSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.rotation);
      this.ctx.globalAlpha = Math.max(0, p.alpha);
      this.ctx.fillStyle = p.color;
      this.ctx.shadowColor = p.color;
      this.ctx.shadowBlur = 8;

      if (p.shape === 'shard') {
        this.ctx.beginPath();
        this.ctx.moveTo(0, -p.size * p.aspectRatio);
        this.ctx.lineTo(p.size * 0.6, p.size * p.aspectRatio * 0.6);
        this.ctx.lineTo(-p.size * 0.6, p.size * p.aspectRatio * 0.8);
        this.ctx.closePath();
        this.ctx.fill();
      } else if (p.shape === 'diamond') {
        this.ctx.beginPath();
        this.ctx.moveTo(0, -p.size);
        this.ctx.lineTo(p.size * 0.8, 0);
        this.ctx.lineTo(0, p.size);
        this.ctx.lineTo(-p.size * 0.8, 0);
        this.ctx.closePath();
        this.ctx.fill();
      } else {
        // Spark ray
        this.ctx.fillRect(-p.size * 0.3, -p.size * 1.5, p.size * 0.6, p.size * 3);
        this.ctx.fillRect(-p.size * 1.5, -p.size * 0.3, p.size * 3, p.size * 0.6);
      }

      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      this.animationFrameId = requestAnimationFrame(this.loop);
    } else {
      this.isRunning = false;
      this.animationFrameId = null;
    }
  };

  public destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    this.particles = [];
    this.isRunning = false;
  }
}
