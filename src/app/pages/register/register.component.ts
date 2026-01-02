import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="register-container">
      <div class="glass register-box">
        <h2 class="text-center mb-4">Create Account</h2>
        <p class="text-center text-muted mb-6">Join us today!</p>
        
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
            <div class="grid-2">
                <div class="form-group">
                    <label>First Name</label>
                    <input type="text" formControlName="firstName" placeholder="Ahmed">
                    <div class="error-message" *ngIf="registerForm.get('firstName')?.invalid && registerForm.get('firstName')?.touched">
                        First Name is required.
                    </div>
                </div>
                <div class="form-group">
                    <label>Last Name</label>
                    <input type="text" formControlName="lastName" placeholder="Ali">
                    <div class="error-message" *ngIf="registerForm.get('lastName')?.invalid && registerForm.get('lastName')?.touched">
                        Last Name is required.
                    </div>
                </div>
            </div>

            <div class="form-group">
                <label>Username</label>
                <input type="text" formControlName="userName" placeholder="ahmed.ali">
                <div class="error-message" *ngIf="registerForm.get('userName')?.invalid && registerForm.get('userName')?.touched">
                    Username is required.
                </div>
            </div>

            <div class="form-group">
                <label>Email</label>
                <input type="email" formControlName="email" placeholder="ahmed@example.com">
                <div class="error-message" *ngIf="registerForm.get('email')?.invalid && registerForm.get('email')?.touched">
                    <span *ngIf="registerForm.get('email')?.errors?.['required']">Email is required.</span>
                    <span *ngIf="registerForm.get('email')?.errors?.['email']">Enter a valid email.</span>
                </div>
            </div>
          
            <div class="grid-2">
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" formControlName="password" placeholder="••••••••">
                    <div class="error-message" *ngIf="registerForm.get('password')?.invalid && registerForm.get('password')?.touched">
                        Password is required.
                    </div>
                </div>
                <div class="form-group">
                    <label>Confirm Password</label>
                    <input type="password" formControlName="confirmPassword" placeholder="••••••••">
                    <div class="error-message" *ngIf="registerForm.get('confirmPassword')?.invalid && registerForm.get('confirmPassword')?.touched">
                        Confirmation is required.
                    </div>
                </div>
            </div>
          
          <button type="submit" class="btn-primary" [disabled]="isLoading">
            {{ isLoading ? 'Creating Account...' : 'Register' }}
          </button>
          
          <p class="text-center mt-4 text-muted">
            Already have an account? <a routerLink="/login">Sign in</a>
          </p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .register-container {
      min-height: 90vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem 0;
    }
    .register-box {
      width: 100%;
      max-width: 500px;
      padding: 2.5rem;
    }
    .grid-2 {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }
    .text-center { text-align: center; }
    .text-muted { color: var(--text-muted); }
    .mb-4 { margin-bottom: 1rem; }
    .mb-6 { margin-bottom: 1.5rem; }
    .mt-4 { margin-top: 1rem; }
  `]
})
export class RegisterComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  
  registerForm: FormGroup = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    userName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    confirmPassword: ['', Validators.required]
  });
  
  isLoading = false;

  onSubmit() {
    if (this.registerForm.valid) {
        if(this.registerForm.value.password !== this.registerForm.value.confirmPassword) {
            alert("Passwords do not match");
            return;
        }
      this.isLoading = true;
      this.authService.register(this.registerForm.value).subscribe({
        next: (res) => {
          if (res.succeeded) {
            alert('Account created successfully! Please login.');
            this.router.navigate(['/login']);
          } else {
            alert(res.message);
          }
          this.isLoading = false;
        },
        error: (err) => {
          console.error(err);
          alert('Registration failed');
          this.isLoading = false;
        }
      });
    }
  }
}
