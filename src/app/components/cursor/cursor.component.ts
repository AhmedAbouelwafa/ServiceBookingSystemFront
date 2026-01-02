import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cursor',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cursor-dot" [style.left.px]="mouseX()" [style.top.px]="mouseY()"></div>
    <div class="cursor-glow" [style.left.px]="mouseX()" [style.top.px]="mouseY()"></div>
    
    <!-- Trailing Lines Effect -->
    <svg class="cursor-trail">
      <defs>
        <linearGradient id="trail-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:var(--primary);stop-opacity:0" />
          <stop offset="100%" style="stop-color:var(--secondary);stop-opacity:0.6" />
        </linearGradient>
      </defs>
      <path [attr.d]="trailPath()" fill="none" stroke="url(#trail-gradient)" stroke-width="2" stroke-linecap="round" />
    </svg>
  `,
  styles: [`
    :host {
      pointer-events: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 9999;
      mix-blend-mode: screen;
    }

    .cursor-dot {
      position: absolute;
      width: 8px;
      height: 8px;
      background: white;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
      box-shadow: 0 0 10px white;
    }

    .cursor-glow {
      position: absolute;
      width: 40px;
      height: 40px;
      border: 1px solid rgba(99, 102, 241, 0.5);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
      transition: width 0.2s, height 0.2s;
      animation: pulse 2s infinite;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%);
    }

    .cursor-trail {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }

    @keyframes pulse {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
      50% { transform: translate(-50%, -50%) scale(1.5); opacity: 0.2; }
      100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
    }
  `]
})
export class CursorComponent {
  mouseX = signal(0);
  mouseY = signal(0);
  
  // Trail history
  history: {x: number, y: number}[] = [];
  trailPath = signal('');

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    this.mouseX.set(e.clientX);
    this.mouseY.set(e.clientY);

    // Update trail
    this.history.push({x: e.clientX, y: e.clientY});
    if (this.history.length > 20) this.history.shift();
    
    this.updateTrailPath();
  }

  updateTrailPath() {
    if (this.history.length < 2) {
        this.trailPath.set('');
        return;
    }

    let path = `M ${this.history[0].x} ${this.history[0].y}`;
    for (let i = 1; i < this.history.length; i++) {
        // Smooth curve
         const p0 = this.history[i - 1];
         const p1 = this.history[i];
         const mx = (p0.x + p1.x) / 2;
         const my = (p0.y + p1.y) / 2;
         path += ` Q ${p0.x} ${p0.y}, ${mx} ${my}`;
    }
    // Line to current mouse
    path += ` L ${this.mouseX()} ${this.mouseY()}`;
    
    this.trailPath.set(path);
  }
}
