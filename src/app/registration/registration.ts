import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';
 
@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './registration.html',
  styleUrls: ['./registration.css']
})
export class Registration {
  private router = inject(Router);
  constructor(private authService: AuthService) {}
 
  registrationForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$')]),
    password: new FormControl('', [Validators.required, this.passwordValidator]),
    confirmPassword: new FormControl('', [Validators.required]),
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    fullName: new FormControl('', [Validators.required, Validators.minLength(3)])
  }, { validators: this.passwordMatchValidator });
 
  // Custom password validator
  passwordValidator(control: AbstractControl): ValidationErrors | null {
    let password = control.value;
    if (!password) return null;
 
    let errors: any = {};
    if (password.length < 7) errors.minLength = true;
    if (!/[A-Z]/.test(password)) errors.uppercase = true;
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) errors.symbol = true;
    let numbers = password.match(/\d/g);
    if (!numbers || numbers.length < 3) errors.numbers = true;
 
    return Object.keys(errors).length ? errors : null;
  }
 
  // Validator for password confirmation
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    let password = control.get('password')?.value;
    let confirm = control.get('confirmPassword')?.value;
    if (password && confirm && password !== confirm) return { passwordMismatch: true };
    return null;
  }
 
  submit() {
    if (this.registrationForm.invalid) {
      alert('Please fix the errors in the form.');
      return;
    }
 
    this.authService.register(this.registrationForm.value.email!);
    alert('Registration successful!');
    this.router.navigate(['/auth-component']);
  }
}