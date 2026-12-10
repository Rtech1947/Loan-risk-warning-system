import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

@Component({
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {
  auth = inject(AuthService);
  sidebarOpen = signal(false);
  initials() {
    const name = this.auth.user()?.name || 'User';
    return name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();
  }
}
