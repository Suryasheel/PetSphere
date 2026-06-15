import { Component } from '@angular/core';
// import { RouterLink } from '@angular/router'; // <-- RouterLink import karo
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  // Binding fields for raw template inputs
  loginData = {
    email: '',
    password: ''
  };

  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onLoginSubmit(): void {
    // Defensive check validation
    if (!this.loginData.email || !this.loginData.password) {
      this.errorMessage = 'Bhai, please enter both email and password!';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Fire verification handler execution stream
    this.authService.login(this.loginData.email, this.loginData.password).subscribe({
      next: (isAuthenticated) => {
        this.isLoading = false;
        if (isAuthenticated) {
          // Success routing redirect to global workspace cockpit
          this.router.navigate(['/dashboard']);
        } else {
          // Custom authentication verification matching error flag
          this.errorMessage = 'Invalid Credentials!';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Something went wrong. Please check again!';
      }
    });
  }

}
