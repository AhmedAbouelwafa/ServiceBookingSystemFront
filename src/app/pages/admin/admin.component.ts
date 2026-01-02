import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ServiceService } from '../../services/service.service';
import { ServiceModel } from '../../models/service.model';
import { CategoryPipe } from '../../pipes/category.pipe';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CategoryPipe],
  template: `
    <div class="container fade-in">
        <h1>Service Management</h1>
        
        <div class="glass p-6 mb-6">
            <h3>{{ isEditing ? 'Edit Service' : 'Add New Service' }}</h3>
            <form [formGroup]="serviceForm" (ngSubmit)="onSubmit()">
                <div class="grid-2">
                    <div class="form-group">
                        <label>Name</label>
                        <input formControlName="name">
                    </div>
                    <div class="form-group">
                        <label>Category (1-5)</label>
                        <input type="number" formControlName="category">
                    </div>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea formControlName="description"></textarea>
                </div>
                <div class="grid-3">
                     <div class="form-group">
                        <label>Price</label>
                        <input type="number" formControlName="price">
                    </div>
                     <div class="form-group">
                        <label>Duration (min)</label>
                        <input type="number" formControlName="duration">
                    </div>
                     <div class="form-group">
                        <label>Image URL</label>
                        <input formControlName="imageUrl">
                    </div>
                </div>
                
                <div class="buttons">
                    <button type="submit" class="btn-primary" [disabled]="serviceForm.invalid">
                        {{ isEditing ? 'Update' : 'Create' }}
                    </button>
                    <button type="button" *ngIf="isEditing" (click)="cancelEdit()" class="btn-secondary">Cancel</button>
                </div>
            </form>
        </div>

        <div class="grid">
            <div class="card glass" *ngFor="let service of services">
                 <div class="card-content">
                    <h4>{{ service.name }}</h4>
                    <p class="text-sm">{{ service.category | category }}</p>
                    <div class="actions mt-4">
                        <button (click)="edit(service)" class="btn-text">Edit</button>
                        <button (click)="delete(service.id)" class="btn-text-danger">Delete</button>
                    </div>
                 </div>
            </div>
        </div>
    </div>
  `,
  styles: [`
    .p-6 { padding: 1.5rem; }
    .mb-6 { margin-bottom: 2rem; }
    .grid-2 { display: grid; gap: 1rem; grid-template-columns: 1fr 1fr; }
    .grid-3 { display: grid; gap: 1rem; grid-template-columns: 1fr 1fr 1fr; }
    .buttons { display: flex; gap: 1rem; margin-top: 1rem; }
    .btn-secondary { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 0.75rem; border-radius: 0.5rem; cursor: pointer; }
    .btn-text { background: none; border: none; color: var(--primary); font-weight: 600; cursor: pointer; margin-right: 1rem; }
    .btn-text-danger { background: none; border: none; color: #f87171; font-weight: 600; cursor: pointer; }
    h4 { margin: 0; }
    .text-sm { font-size: 0.875rem; color: var(--text-muted); }
  `]
})
export class AdminComponent implements OnInit {
  serviceService = inject(ServiceService);
  fb = inject(FormBuilder);
  
  services: ServiceModel[] = [];
  serviceForm: FormGroup = this.fb.group({
    id: [0],
    name: ['', Validators.required],
    description: ['', Validators.required],
    category: [1, Validators.required],
    price: [0, Validators.required],
    duration: [60, Validators.required],
    imageUrl: ['', Validators.required]
  });
  
  isEditing = false;

  ngOnInit() {
    this.loadServices();
  }

  loadServices() {
    this.serviceService.getAll().subscribe(res => {
        if(res.succeeded) this.services = res.data;
    });
  }

  onSubmit() {
    if(this.serviceForm.valid) {
        const formValue = this.serviceForm.value;
        const payload = {
            name: formValue.name,
            description: formValue.description,
            category: formValue.category,
            price: formValue.price,
            duration: formValue.duration,
            imageUrl: formValue.imageUrl
        };

        if (this.isEditing) {
            const id = formValue.id;
            this.serviceService.update(id, payload).subscribe({
                next: (res) => {
                    if(res.succeeded) {
                        this.loadServices();
                        this.cancelEdit();
                    } else alert(res.message);
                },
                error: (err) => alert('Error updating service')
            });
        } else {
            this.serviceService.create(payload).subscribe({
                next: (res) => {
                    if(res.succeeded) {
                        this.loadServices();
                        this.serviceForm.reset({category: 1, duration: 60});
                    } else alert(res.message);
                },
                error: (err) => alert('Error creating service')
            });
        }
    }
  }

  edit(service: ServiceModel) {
      this.isEditing = true;
      this.serviceForm.patchValue(service);
  }

  cancelEdit() {
      this.isEditing = false;
      this.serviceForm.reset({category: 1, duration: 60});
  }

  delete(id: number) {
      if(confirm('Are you sure?')) {
          this.serviceService.delete(id).subscribe(res => {
             if(res.succeeded) this.loadServices();
             else alert(res.message);
          });
      }
  }
}
