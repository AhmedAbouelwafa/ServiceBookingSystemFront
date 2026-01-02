import { Component, inject, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking.service';
import { ServiceService } from '../../services/service.service';
import { Booking } from '../../models/booking.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { ToastService } from '../../services/toast.service';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  template: `
    <div class="container fade-in">
        <header class="page-header">
            <h1 class="text-gradient">{{ 'booking.title' | translate }}</h1>
            <p class="subtitle">{{ 'booking.subtitle' | translate }}</p>
        </header>

        <div class="booking-grid" *ngIf="bookings.length > 0; else noBookings">
            <div class="glass booking-card" *ngFor="let booking of bookings">
                <div class="card-status-strip" [ngClass]="booking.status?.toLowerCase()"></div>
                
                <div class="card-content">
                    <div class="card-header">
                        <div class="service-icon">
                            <span>🛠️</span>
                        </div>
                        <div class="header-text">
                            <h3>{{ getServiceName(booking) }}</h3>
                            <span class="booking-id">ID: #{{ booking.id }}</span>
                        </div>
                        <div class="status-badge" [ngClass]="booking.status?.toLowerCase()">
                            {{ 'booking.status.' + booking.status?.toLowerCase() | translate }}
                        </div>
                    </div>

                    <div class="card-details">
                        <div class="detail-item">
                            <span class="icon">📅</span>
                            <div class="info">
                                <span class="label">{{ 'booking.date' | translate }}</span>
                                <span class="value">{{ booking.bookingDate | date:'mediumDate' }}</span>
                            </div>
                        </div>
                        <div class="detail-item">
                            <span class="icon">⏰</span>
                            <div class="info">
                                <span class="label">{{ 'booking.time' | translate }}</span>
                                <span class="value">{{ booking.bookingDate | date:'shortTime' }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="notes-section" *ngIf="booking.notes">
                        <span class="label">{{ 'booking.notes' | translate }}</span>
                        <p>"{{ booking.notes }}"</p>
                    </div>

                    <div class="card-actions">
                         <button class="btn-outlined">{{ 'booking.contact' | translate }}</button>
                    </div>
                </div>
            </div>
        </div>

        <ng-template #noBookings>
            <div class="empty-state glass">
                <div class="empty-icon">📅</div>
                <h2>{{ 'booking.no_bookings' | translate }}</h2>
                <p>{{ 'booking.subtitle' | translate }}</p>
                <a routerLink="/" class="btn-primary">{{ 'booking.browse' | translate }}</a>
            </div>
        </ng-template>
    </div>
  `,
  styles: [`
    .page-header {
        margin-bottom: 3rem;
        text-align: center;
    }
    .subtitle {
        color: var(--text-secondary);
        font-size: 1.1rem;
    }

    .booking-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
        gap: 2rem;
    }

    .booking-card {
        background: rgba(30, 41, 59, 0.4);
        border: 1px solid var(--border-light);
        border-radius: 1rem;
        overflow: hidden;
        position: relative;
        transition: transform 0.3s ease, border-color 0.3s ease;
    }
    .booking-card:hover {
        transform: translateY(-5px);
        border-color: var(--primary);
    }

    .card-status-strip {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        background: var(--text-muted);
    }
    .card-status-strip.pending { background: #fbbf24; }
    .card-status-strip.confirmed { background: #34d399; }
    .card-status-strip.cancelled { background: #f87171; }

    .card-content {
        padding: 1.5rem;
        padding-left: 2rem; /* Account for strip */
    }

    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 1.5rem;
    }
    .service-icon {
        width: 40px;
        height: 40px;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        margin-right: 1rem;
    }
    .header-text {
        flex: 1;
    }
    .header-text h3 {
        font-size: 1.1rem;
        margin: 0;
        color: white;
        font-weight: 600;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .booking-id {
        font-size: 0.8rem;
        color: var(--text-muted);
    }

    .status-badge {
        padding: 0.25rem 0.75rem;
        border-radius: 2rem;
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        background: rgba(255,255,255,0.1);
        color: var(--text-muted);
    }
    .status-badge.pending { background: rgba(251, 191, 36, 0.15); color: #fbbf24; border: 1px solid rgba(251, 191, 36, 0.2); }
    .status-badge.confirmed { background: rgba(52, 211, 153, 0.15); color: #34d399; border: 1px solid rgba(52, 211, 153, 0.2); }
    .status-badge.cancelled { background: rgba(248, 113, 113, 0.15); color: #f87171; border: 1px solid rgba(248, 113, 113, 0.2); }

    .card-details {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
        margin-bottom: 1.5rem;
        padding-bottom: 1.5rem;
        border-bottom: 1px solid var(--border-light);
    }
    .detail-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    .icon { font-size: 1.2rem; filter: grayscale(1); }
    .info { display: flex; flex-direction: column; }
    .info .label { font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; }
    .info .value { font-size: 0.95rem; color: var(--text-main); font-weight: 500; }

    .notes-section {
        background: rgba(0,0,0,0.2);
        padding: 0.75rem;
        border-radius: 0.5rem;
        margin-bottom: 1.5rem;
    }
    .notes-section .label { font-size: 0.75rem; color: var(--text-muted); display: block; margin-bottom: 0.25rem; }
    .notes-section p { margin: 0; font-style: italic; font-size: 0.9rem; color: var(--text-secondary); }

    .card-actions {
        display: flex;
        justify-content: flex-end;
        gap: 0.5rem;
    }
    .btn-outlined {
        background: transparent;
        border: 1px solid var(--border-light);
        color: var(--text-secondary);
        padding: 0.5rem 1rem;
        border-radius: 0.5rem;
        cursor: pointer;
        transition: all 0.2s;
        font-size: 0.85rem;
    }
    .btn-outlined:hover {
        border-color: var(--text-muted);
        color: white;
    }
    .btn-outlined.warning:hover {
        border-color: #f87171;
        color: #f87171;
    }

    .empty-state {
        text-align: center;
        padding: 4rem 2rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
    }
    .empty-icon {
        font-size: 4rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }
    .empty-state h2 { margin: 0; }
    .empty-state p { color: var(--text-secondary); max-width: 400px; margin: 0; }
    .btn-primary { 
        text-decoration: none; 
        display: inline-block; 
        margin-top: 1rem; 
        background: var(--primary);
        color: white;
        padding: 0.75rem 1.5rem;
        border-radius: 0.5rem;
    }

    /* Light Mode Overrides */
    :host-context(.light-mode) .booking-card {
        background: #ffffff;
        box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
        border: 1px solid rgba(0,0,0,0.1);
    }
    :host-context(.light-mode) .header-text h3 {
        color: #1e293b;
    }
    :host-context(.light-mode) .notes-section {
        background: rgba(0,0,0,0.05);
    }
    :host-context(.light-mode) .btn-outlined {
        color: #64748b;
        border-color: #cbd5e1;
    }
    :host-context(.light-mode) .btn-outlined:hover {
        color: #1e293b;
        border-color: #94a3b8;
    }
    :host-context(.light-mode) .btn-outlined.warning:hover {
        color: #ef4444;
        border-color: #ef4444;
    }
  `]
})
export class MyBookingsComponent implements OnInit {
  bookingService = inject(BookingService);
  serviceService = inject(ServiceService);
  toast = inject(ToastService);
  translationService = inject(TranslationService);
  
  bookings: Booking[] = [];
  servicesMap = new Map<number, string>();

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    forkJoin({
      bookings: this.bookingService.getMyBookings(),
      services: this.serviceService.getAll()
    }).subscribe({
        next: ({ bookings, services }) => {
            if (services.succeeded) {
                services.data.forEach(s => this.servicesMap.set(s.id, s.name));
            }
            if (bookings.succeeded) {
                // Map to handle potential PascalCase response from API
                this.bookings = bookings.data.map((b: any) => ({
                    id: b.id || b.Id,
                    serviceId: b.serviceId || b.ServiceId,
                    serviceName: b.serviceName || b.ServiceName,
                    bookingDate: b.bookingDate || b.BookingDate,
                    status: b.status || b.Status || 'Pending',
                    notes: b.notes || b.Notes
                }));
                console.log('Mapped Bookings:', this.bookings);
            }
        },
        error: (err) => console.error(err)
    });
  }

  getServiceName(booking: Booking): string {
    if (booking.serviceName) return booking.serviceName;
    return this.servicesMap.get(booking.serviceId) || `Service #${booking.serviceId}`;
  }

  onCancel(id: number) {
    if (confirm(this.translationService.get('booking.cancel_confirm'))) {
        this.bookingService.cancel(id).subscribe({
            next: (res) => {
                if (res.succeeded) {
                    this.toast.show('Booking cancelled successfully', 'success');
                    this.loadData(); // Reload to refresh list
                } else {
                    this.toast.show(res.message, 'error');
                }
            },
            error: (err) => this.toast.show('Failed to cancel booking', 'error')
        });
    }
  }
}
