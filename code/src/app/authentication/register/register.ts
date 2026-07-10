import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { LoggingService } from '../../core';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
  })
export class Register implements OnInit {
  private loggingService = inject(LoggingService);
  registerForm!: FormGroup;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  constructor(private router: Router, private fb: FormBuilder) { }

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.registerForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      role: ['', Validators.required],
      agreeToTerms: [false, Validators.requiredTrue]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSubmit(event: Event) {
    event.preventDefault();

    if (this.registerForm.invalid) {
      if (this.registerForm.hasError('passwordMismatch')) {
        this.loggingService.alert('Passwords do not match');
      } else {
        this.loggingService.alert('Please fill in all required fields correctly');
      }
      return;
    }

    const { fullName, email, role, agreeToTerms } = this.registerForm.value;
    // Simulate registration
    this.loggingService.log('Registration attempt:', {
      fullName,
      email,
      role,
      agreeToTerms
    });

    // Navigate to login
    this.loggingService.alert('Account created successfully! Please login.');
    this.router.navigate(['/login']);
  }
}