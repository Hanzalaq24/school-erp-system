import { CommonModule } from '@angular/common';
import { Component, OnDestroy, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { FormsModule } from '@angular/forms';
import { LoggingService } from '../../core/services/logging.service';

@Component({
  selector: 'app-add-new-student',
  standalone: true,
  imports: [CommonModule, RouterModule, Breadcrumb, FormsModule],
  templateUrl: './add-new-student.html',
  styleUrl: './add-new-student.css',
})
export class AddNewStudent implements OnDestroy {
  private loggingService = inject(LoggingService);

  student = {
    academicYear: '',
    classSelection: '',
    section: '',
    rollNumber: '',
    admissionNo: '',
    fullName: '',
    category: '',
    gender: '',
    dob: '',
    phone: '',
    email: '',
    photo: null as File | null,

    father: {
      name: '',
      phone: '',
      occupation: '',
      photo: null as File | null,
    },
    mother: {
      name: '',
      phone: '',
      occupation: '',
      photo: null as File | null,
    },

    // Guardian Info
    guardianType: 'Father',
    guardian: {
      name: '',
      email: '',
      phone: '',
      occupation: '',
      address: '',
      photo: null as File | null,
    },
  };

  onFileChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.student.photo = file;
    }
  }

  bank = {
    accountNumber: '',
    bankName: '',
    ifscCode: '',
    nationalId: '',
  };

  previousSchool = {
    schoolName: '',
    address: '',
  };

  address = {
    current: '',
    permanent: '',
  };

  hostel = {
    name: '',
    roomNo: '',
  };

  documents = {
    docName: '',
    file: null as File | null,
  };

  students = {
    details: '',
  };

  login = {
    email: '',
    password: '',
  };

  medical = {
    bloodGroup: '',
    height: '',
    weight: '',
  };

  showPassword = false;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onReset() {
    this.students.details = '';
    this.login.email = '';
    this.login.password = '';
  }

  onSubmit() {
    this.loggingService.log('Student:', this.student);
    this.loggingService.log('Login:', this.login);
    this.loggingService.alert('Form data printed in console');
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}