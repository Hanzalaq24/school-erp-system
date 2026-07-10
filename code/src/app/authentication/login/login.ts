import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { LoggingService } from '../../core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  })
export class Login implements OnInit {
  private loggingService = inject(LoggingService);
  loginForm!: FormGroup;
  showPassword: boolean = false;

  constructor(private router: Router, private fb: FormBuilder) { }

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      rememberMe: [false]
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit(event: Event) {
    event.preventDefault();

    if (this.loginForm.invalid) {
      this.loggingService.alert('Please fill in all required fields correctly');
      return;
    }

    const { email, password, rememberMe } = this.loginForm.value;
    // Simulate login
    this.loggingService.log('Login attempt:', { email, password, rememberMe });

    // Navigate to dashboard
    this.router.navigate(['/']);
  }

  loginAs(role: string) {
    this.loggingService.log('Login as:', role);
    this.router.navigate(['/']);
  }
}