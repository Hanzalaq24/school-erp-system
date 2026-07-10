import { CommonModule } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-student',
  imports: [CommonModule, RouterModule, Breadcrumb, FormsModule],
  templateUrl: './edit-student.html',
  styleUrl: './edit-student.css',
})
export class EditStudent implements OnDestroy {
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
    console.log('Student:', this.student);
    console.log('Login:', this.login);
    alert('Form data printed in console');
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}