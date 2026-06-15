import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: 'auth.component.html',
  styleUrl: 'auth.component.scss'
})
export class AuthComponent {
  private router = inject(Router);

  // Getter hook jo check karega ki hum active register route par hain ya nahi
  get isRegisterPage(): boolean {
    return this.router.url.includes('/register');
  }
  
  // Checks if active view is forgot password page
  get isForgotPage(): boolean {
    return this.router.url.includes('/forgot-password');
  }
}
