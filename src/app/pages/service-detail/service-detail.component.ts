import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceService } from '../../services/service.service';
import { BookingService } from '../../services/booking.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { ServiceModel } from '../../models/service.model';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryPipe } from '../../pipes/category.pipe';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CategoryPipe],
  template: `
    <div class="service-wrapper fade-in" *ngIf="service">
        <!-- Hero Banner -->
        <div class="service-hero">
            <div class="hero-bg" [style.background-image]="'url(' + service.imageUrl + ')'"></div>
            <div class="hero-overlay"></div>
            <!-- Optional: Use generate_image to create a parallax effect if requested, keeping it simple for now -->
        </div>

        <div class="container main-layout">
            <!-- Left Info Column -->
            <div class="info-col">
                <div class="breadcrumb">
                    <span class="text-muted">Services</span>
                    <span class="separator">/</span>
                    <span class="active">{{ service.name }}</span>
                </div>

                <div class="title-section">
                    <div class="badge-pill">{{ service.category | category }}</div>
                    <h1>{{ service.name }}</h1>
                    
                    <div class="quick-stats">
                        <div class="stat">
                            <span class="label">Duration</span>
                            <span class="value">{{ service.duration }} Mins</span>
                        </div>
                        <div class="divider"></div>
                        <div class="stat">
                            <span class="label">Starting Price</span>
                            <span class="price-lg">\${{ service.price }}</span>
                        </div>
                    </div>
                </div>

                <div class="glass content-card">
                    <h3>About This Service</h3>
                    <p class="description">{{ service.description }}</p>

                    <h3>What's Included</h3>
                    <ul class="feature-list">
                        <li>Verified Professionals</li>
                        <li>Service Guarantee</li>
                        <li>Transparent Pricing</li>
                        <li>24/7 Customer Support</li>
                    </ul>
                </div>
            </div>

            <!-- Right Booking Column (Sticky) -->
            <div class="booking-col">
                <div class="glass booking-card sticky">
                    <div class="card-header">
                        <h2>Book Appointment</h2>
                        <p class="text-muted">Complete the form to schedule</p>
                    </div>

                    <div *ngIf="!authService.isLoggedIn()" class="auth-prompt">
                        <p>Sign in to proceed with booking.</p>
                        <button (click)="router.navigate(['/login'])" class="btn-primary">Sign In</button>
                    </div>
                    
                    <form *ngIf="authService.isLoggedIn()" [formGroup]="bookingForm" (ngSubmit)="onBook()">
                        <div class="form-group">
                            <label>Date & Time</label>
                            
                            <!-- Custom DateTime Picker -->
                            <div class="datetime-grid">
                                <div class="input-wrapper">
                                    <span class="input-icon">📅</span>
                                    <input type="date" formControlName="date" class="custom-input">
                                </div>
                                <div class="input-wrapper">
                                    <span class="input-icon">⏰</span>
                                    <input type="time" formControlName="time" class="custom-input">
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label>Special Requests (Optional)</label>
                            <textarea formControlName="notes" rows="3" placeholder="Any specific instructions?"></textarea>
                        </div>

                        <div class="summary-preview">
                            <div class="row">
                                <span>Service Total</span>
                                <span>\${{ service.price }}</span>
                            </div>
                            <div class="row total">
                                <span>Total to Pay</span>
                                <span>\${{ service.price }}</span>
                            </div>
                        </div>

                        <button type="submit" class="btn-primary" [disabled]="bookingForm.invalid || isBooking">
                            {{ isBooking ? 'Confirming...' : 'Confirm Booking' }}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  `,
  styles: [`
    .service-wrapper {
        min-height: 100vh;
        margin-top: -5rem; /* Pull up behind navbar if transparent, but here we just want it full width */
        margin-top: -3rem; 
    }
    .service-hero {
        position: relative;
        height: 400px;
        width: 100%;
        overflow: hidden;
    }
    .hero-bg {
        width: 100%;
        height: 100%;
        background-size: cover;
        background-position: center;
        filter: blur(4px);
        transform: scale(1.1);
    }
    .hero-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(to bottom, transparent 0%, var(--bg-main) 100%);
    }

    .main-layout {
        display: grid;
        grid-template-columns: 1fr;
        gap: 2rem;
        position: relative;
        margin-top: -100px; /* Overlap properly */
        z-index: 10;
    }
    
    @media (min-width: 900px) {
        .main-layout {
            grid-template-columns: 1.5fr 1fr;
            gap: 4rem;
        }
    }

    /* Left Col */
    .breadcrumb {
        margin-bottom: 2rem;
        font-size: 0.9rem;
    }
    .separator { margin: 0 0.5rem; color: var(--text-muted); }
    .active { color: white; }

    .badge-pill {
        background: rgba(99, 102, 241, 0.2);
        color: #818cf8;
        padding: 0.5rem 1rem;
        border-radius: 2rem;
        font-weight: 600;
        font-size: 0.8rem;
        display: inline-block;
        margin-bottom: 1rem;
    }

    h1 {
        font-size: 3rem;
        margin-bottom: 2rem;
        line-height: 1.1;
    }

    .quick-stats {
        display: flex;
        align-items: center;
        gap: 2rem;
        margin-bottom: 3rem;
    }
    .stat { display: flex; flex-direction: column; gap: 0.25rem; }
    .divider { width: 1px; height: 40px; background: var(--border-light); }
    .price-lg { font-size: 1.75rem; font-weight: 700; color: var(--primary); }

    .content-card {
        padding: 2.5rem;
    }
    .description {
        font-size: 1.05rem;
        line-height: 1.8;
        margin-bottom: 2.5rem;
        color: var(--text-secondary);
    }
    
    .feature-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }
    .feature-list li {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--text-main);
    }
    .feature-list li::before {
        content: "✓";
        color: var(--secondary);
        font-weight: bold;
    }

    /* Right Col - Sticky Card */
    .booking-col {
        position: relative;
    }
    .sticky {
        position: sticky;
        top: 6rem;
    }
    .booking-card {
        padding: 2rem;
        border: 1px solid var(--border-light);
        box-shadow: var(--shadow-xl);
    }
    .card-header {
        margin-bottom: 2rem;
        border-bottom: 1px solid var(--border-light);
        padding-bottom: 1rem;
    }
    .card-header h2 { font-size: 1.5rem; margin-bottom: 0.5rem; }
    
    .input-hint {
        font-size: 0.75rem;
        color: var(--text-muted);
        margin-top: 0.25rem;
    }
    
    .summary-preview {
        background: rgba(15, 23, 42, 0.5);
        border-radius: 0.5rem;
        padding: 1rem;
        margin: 1.5rem 0;
    }
    .row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.5rem;
        color: var(--text-secondary);
        font-size: 0.9rem;
    }
    .row.total {
        margin-top: 0.5rem;
        padding-top: 0.5rem;
        border-top: 1px solid var(--border-light);
        color: white;
        font-weight: 700;
        font-size: 1rem;
        margin-bottom: 0;
    }
    
    .auth-prompt {
        text-align: center;
        padding: 2rem 0;
    }
    
    .datetime-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }
    
    .input-wrapper {
        position: relative;
    }
    
    .input-icon {
        position: absolute;
        left: 1rem;
        top: 50%;
        transform: translateY(-50%);
        font-size: 1.1rem;
        pointer-events: none;
        z-index: 10;
        filter: grayscale(1);
    }
    
    .custom-input {
        padding-left: 3rem !important; /* Space for icon */
        cursor: pointer;
    }
    .custom-input::-webkit-calendar-picker-indicator {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        padding: 0;
        opacity: 0;
        cursor: pointer;
    }
  `]
})
export class ServiceDetailComponent implements OnInit {
  route = inject(ActivatedRoute);
  router = inject(Router);
  serviceService = inject(ServiceService);
  bookingService = inject(BookingService);
  authService = inject(AuthService);
  toastService = inject(ToastService);
  fb = inject(FormBuilder);

  service?: ServiceModel;
  bookingForm: FormGroup = this.fb.group({
    date: ['', Validators.required],
    time: ['', Validators.required],
    notes: ['']
  });
  isBooking = false;

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.serviceService.getById(id).subscribe(res => {
      if (res.succeeded) {
        this.service = res.data;
      }
    });
  }

  onBook() {
    if (this.bookingForm.valid && this.service) {
      this.isBooking = true;
      
      // Combine date and time
      const datePart = this.bookingForm.value.date;
      const timePart = this.bookingForm.value.time;
      const combinedDateTime = new Date(`${datePart}T${timePart}`);
      
      const req = {
        serviceId: this.service.id,
        bookingDate: combinedDateTime.toISOString(),
        notes: this.bookingForm.value.notes
      };
      
      this.bookingService.create(req).subscribe({
        next: (res) => {
          if (res.succeeded) {
            this.toastService.show('Booking confirmed successfully!', 'success');
            // Allow time for toast to be seen before navigating
            setTimeout(() => {
                this.router.navigate(['/my-bookings']);
            }, 1000);
          } else {
            this.toastService.show(res.message || 'Booking failed', 'error');
          }
          this.isBooking = false;
        },
        error: (err) => {
          console.error(err);
          this.toastService.show('Something went wrong. Please try again.', 'error');
          this.isBooking = false;
        }
      });
    }
  }
}
