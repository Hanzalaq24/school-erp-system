import { CommonModule } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';

export interface GeneralSettings {
  fullName: string;
  email: string;
  phoneNumber: string;
  website: string;
  country: string;
  city: string;
  state: string;
  zipCode: string;
  address: string;
  logo1: string;
  logo2: string;
}

@Component({
  selector: 'app-general',
  standalone: true,
  imports: [CommonModule, FormsModule, Breadcrumb],
  templateUrl: './general.html',
  styleUrl: './general.css',
  })
export class General implements OnDestroy {
  settings: GeneralSettings = {
    fullName: 'EduDash School',
    email: 'contact@edudash.com',
    phoneNumber: '+1 (555) 123-4567',
    website: 'https://www.edudash.com',
    country: 'USA',
    city: 'Washington',
    state: 'Washington',
    zipCode: '20001',
    address: '123 Education Street, Downtown',
    logo1: '',
    logo2: ''
  };

  countries = ['USA', 'Bangladesh', 'Pakistan', 'India', 'Canada', 'UK', 'Australia'];
  cities = ['Washington', 'Dhaka', 'Lahore', 'Punjab', 'New York', 'London'];
  states = ['Washington', 'California', 'Texas', 'Florida', 'New York'];

  logo1Preview: string | ArrayBuffer | null = null;
  logo2Preview: string | ArrayBuffer | null = null;

  onFileChange(event: Event, logoNumber: 1 | 2) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();

      reader.onload = (e) => {
        if (logoNumber === 1) {
          this.logo1Preview = e.target?.result || null;
          const previewDiv = document.getElementById('previewImage1');
          if (previewDiv) {
            previewDiv.style.backgroundImage = `url(${this.logo1Preview})`;
          }
        } else {
          this.logo2Preview = e.target?.result || null;
          const previewDiv = document.getElementById('previewImage2');
          if (previewDiv) {
            previewDiv.style.backgroundImage = `url(${this.logo2Preview})`;
          }
        }
      };

      reader.readAsDataURL(file);
    }
  }

  onSubmit(event: Event) {
    event.preventDefault();

    // Validation
    if (!this.settings.fullName || !this.settings.email || !this.settings.country ||
      !this.settings.city || !this.settings.state || !this.settings.zipCode || !this.settings.address) {
      alert('Please fill in all required fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.settings.email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Save settings
    console.log('Saving settings:', this.settings);
    alert('Settings saved successfully!');
  }

  onReset() {
    if (confirm('Are you sure you want to reset all settings?')) {
      this.settings = {
        fullName: '',
        email: '',
        phoneNumber: '',
        website: '',
        country: '',
        city: '',
        state: '',
        zipCode: '',
        address: '',
        logo1: '',
        logo2: ''
      };
      this.logo1Preview = null;
      this.logo2Preview = null;

      // Clear preview images
      const preview1 = document.getElementById('previewImage1');
      const preview2 = document.getElementById('previewImage2');
      if (preview1) preview1.style.backgroundImage = '';
      if (preview2) preview2.style.backgroundImage = '';
    }
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}