import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  template: `
    <div class="container fade-in">
        <header class="page-header">
            <div class="profile-avatar-large">
                {{ (user$ | async)?.userName?.charAt(0) | uppercase }}
            </div>
            <h1 class="text-gradient">{{ 'profile.title' | translate }}</h1>
            <p class="subtitle">{{ 'profile.subtitle' | translate }}</p>
        </header>

        <div class="glass profile-card" *ngIf="user$ | async as u">
            <div class="info-group">
                <label>{{ 'profile.username' | translate }}</label>
                <div class="value">{{ u.userName }}</div>
            </div>
            
            <div class="info-group">
                <label>{{ 'profile.email' | translate }}</label>
                <div class="value">{{ u.email }}</div>
            </div>

            <div class="info-group">
                <label>{{ 'profile.roles' | translate }}</label>
                <div class="roles-badges">
                    <span class="badge" *ngFor="let role of u.roles">{{ role }}</span>
                </div>
            </div>
        </div>
    </div>
  `,
  styles: [`
    .page-header {
        text-align: center;
        margin-bottom: 3rem;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    .profile-avatar-large {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--primary), var(--secondary));
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3rem;
        font-weight: 800;
        color: white;
        margin-bottom: 1.5rem;
        box-shadow: var(--shadow-glow);
    }
    .subtitle { 
        margin-top: 0.5rem;
    }

    .profile-card {
        padding: 2.5rem;
        max-width: 600px;
        margin: 0 auto;
    }

    .info-group {
        margin-bottom: 1.5rem;
        border-bottom: 1px solid var(--border-light);
        padding-bottom: 1rem;
    }
    .info-group:last-child {
        border-bottom: none;
        margin-bottom: 0;
    }

    .info-group label {
        display: block;
        font-size: 0.85rem;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.05em;
        margin-bottom: 0.5rem;
    }
    
    .value {
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--text-main);
    }
    
    .roles-badges {
        display: flex;
        gap: 0.5rem;
    }
    .badge {
        background: rgba(99, 102, 241, 0.2);
        color: var(--primary);
        padding: 0.25rem 0.75rem;
        border-radius: 2rem;
        font-size: 0.85rem;
        font-weight: 600;
        border: 1px solid rgba(99, 102, 241, 0.3);
    }
    
    /* Light Mode Overrides */
    :host-context(.light-mode) .value {
        color: #1e293b;
    }
    :host-context(.light-mode) .profile-card {
        background: #ffffff;
        box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.1);
        border: 1px solid rgba(0,0,0,0.05);
    }
    :host-context(.light-mode) .info-group label {
        color: #64748b;
    }
  `]
})
export class ProfileComponent {
  authService = inject(AuthService);
  user$ = this.authService.user$;
}
