import { Component, inject, OnInit } from '@angular/core';
import { ServiceService } from '../../services/service.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ServiceModel } from '../../models/service.model';
import { CategoryPipe } from '../../pipes/category.pipe';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, CategoryPipe, TranslatePipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  serviceService = inject(ServiceService);
  services: ServiceModel[] = [];

  ngOnInit() {
    this.serviceService.getAll().subscribe({
        next: (res) => {
            if (res.succeeded) {
                this.services = res.data;
            }
        },
        error: (err) => console.error(err)
    });
  }
}
