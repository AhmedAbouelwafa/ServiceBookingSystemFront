import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      <div *ngFor="let toast of toastService.toasts()" 
           class="toast glass" 
           [ngClass]="toast.type"
           (click)="toastService.remove(toast.id)">
           
        <div class="icon">
          <span *ngIf="toast.type === 'success'">✓</span>
          <span *ngIf="toast.type === 'error'">✕</span>
          <span *ngIf="toast.type === 'info'">ℹ</span>
        </div>
        <div class="message">{{ toast.message }}</div>
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      top: 2rem;
      right: 2rem;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .toast {
      min-width: 300px;
      padding: 1rem 1.5rem;
      border-left: 4px solid;
      display: flex;
      align-items: center;
      gap: 1rem;
      animation: slideIn 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
      cursor: pointer;
      background: rgba(15, 23, 42, 0.95); /* More opaque for readability */
    }
    
    .toast.success { border-color: #34d399; }
    .toast.success .icon { color: #34d399; background: rgba(52, 211, 153, 0.1); }
    
    .toast.error { border-color: #f87171; }
    .toast.error .icon { color: #f87171; background: rgba(248, 113, 113, 0.1); }
    
    .toast.info { border-color: #60a5fa; }
    .toast.info .icon { color: #60a5fa; background: rgba(96, 165, 250, 0.1); }
    
    .icon {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
    }
    
    .message {
      color: white;
      font-weight: 500;
      font-size: 0.95rem;
    }

    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `]
})
export class ToastComponent {
  toastService = inject(ToastService);
}
