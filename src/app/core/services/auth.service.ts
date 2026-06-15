// src/app/core/services/auth.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Current logged in user ki state stream maintain karne ke liye
  private loggedIn$ = new BehaviorSubject<boolean>(this.hasToken());
  private currentUser$ = new BehaviorSubject<any>(this.getUserFromStorage());

  // 👥 DUMMY USERS CREDENTIALS DATABASE MATRIX
  private dummyUsers = [
    {
      email: 'rohan.kumar@email.com',
      password: 'Password123',
      name: 'Rohan Kumar',
      role: 'Pet Parent',
      avatar: 'assets/images/rohan-avatar.png'
    },
    {
      email: 'bhai@petsphere.com',
      password: 'BhaiPassword',
      name: 'Bhai Developer',
      role: 'Admin',
      avatar: 'assets/images/admin-avatar.png'
    }
  ];

  constructor(private router: Router) {}

  // Helper check to see if token exists in localStorage
  private hasToken(): boolean {
    return !!localStorage.getItem('petsphere_token');
  }

  // Helper to extract cached user metadata
  private getUserFromStorage(): any {
    const user = localStorage.getItem('petsphere_user');
    return user ? JSON.parse(user) : null;
  }

  // 🟢 Getters for Auth States streams
  isLoggedIn(): Observable<boolean> {
    return this.loggedIn$.asObservable();
  }

  getCurrentUser(): Observable<any> {
    return this.currentUser$.asObservable();
  }

  // 🚀 CORE LOGIN FUNCTIONALITY
  login(email: string, password: string): Observable<boolean> {
    // Check credentials against our array matrix
    const user = this.dummyUsers.find(u => u.email === email && u.password === password);

    if (user) {
      // Create session tokens & save details
      localStorage.setItem('petsphere_token', 'mock_jwt_token_xyz_123');
      localStorage.setItem('petsphere_user', JSON.stringify({
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar
      }));

      // Update global behavior stream states
      this.loggedIn$.next(true);
      this.currentUser$.next(user);
      
      return of(true);
    } else {
      // Ensure any stale session data is cleared on failed login
      localStorage.removeItem('petsphere_token');
      localStorage.removeItem('petsphere_user');
      this.loggedIn$.next(false);
      this.currentUser$.next(null);
      return of(false);
    }
  }

  // 🔴 LOGOUT WORKING ACTION
  logout(): void {
    localStorage.removeItem('petsphere_token');
    localStorage.removeItem('petsphere_user');
    
    this.loggedIn$.next(false);
    this.currentUser$.next(null);
    
    // Redirect context stream clear route directly back to login gate
    this.router.navigate(['/auth/login']);
  }
}