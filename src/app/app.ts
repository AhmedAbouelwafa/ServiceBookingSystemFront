import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { ToastComponent } from './components/toast/toast.component';
import { CursorComponent } from './components/cursor/cursor.component';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, ToastComponent, CursorComponent],
  template: `
    <app-cursor></app-cursor>
    <app-toast></app-toast>
    <app-navbar></app-navbar>
    <div class="main-content">
      <router-outlet></router-outlet>
    </div>
    <app-footer></app-footer>
  `,
  styles: [`
    .main-content { min-height: 80vh; padding-top: 2rem; padding-bottom: 2rem; }
  `]
})
export class App {
  themeService = inject(ThemeService); 
  protected title = 'TargetServiceBooking';
}
