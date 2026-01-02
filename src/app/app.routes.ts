import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { HomeComponent } from './pages/home/home.component';
import { ServiceDetailComponent } from './pages/service-detail/service-detail.component';
import { MyBookingsComponent } from './pages/my-bookings/my-bookings.component';
import { AdminComponent } from './pages/admin/admin.component';
import { ProfileComponent } from './pages/profile/profile.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'service/:id', component: ServiceDetailComponent },
  { path: 'my-bookings', component: MyBookingsComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'admin', component: AdminComponent },
  { path: '**', redirectTo: '' }
];
