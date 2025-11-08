import { Component,OnInit,inject } from '@angular/core';
import{ Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service'; // Adjust the path as necessary

import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true ,
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
title = 'Login Page';
 email = '';
  password = '';
 userId!: string;
    errorMessage = '';
constructor(private route: ActivatedRoute, private authService: AuthService) {}
 
  public router = inject(Router);
 
  ngOnInit() {
    this.email = this.authService.userEmail() ?? '';
    console.log('Email from service:', this.email);
    this.userId = this.route.snapshot.paramMap.get('userId') || '';
    console.log('User ID from URL:', this.userId);
  }
// Email validation method
  validateEmail(email: string): string | null {
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Invalid email format.';
    return null;
  }
 
  // Password validation method
  validatePassword(password: string): string | null {
    if (password.length < 7) return 'Password must be at least 7 characters long.';
    if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter.';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return 'Password must contain at least one symbol.';
    let numbers = password.match(/\d/g);
    if (!numbers || numbers.length < 3) return 'Password must contain at least 3 numbers.';
    return null;
  }
 
  submit() {
     let emailError = this.validateEmail(this.email);
    if (emailError) {
      this.errorMessage = emailError;
      return;
    }
    let error = this.validatePassword(this.password);
    if (error) {
      this.errorMessage = error;
      return;
    }
 
    this.authService.login(this.email);
    alert('Login successful');
    this.router.navigate(['/main-component']);
  }
 
  navigate() {
    this.router.navigate(['/main-component']);
  }
}
 