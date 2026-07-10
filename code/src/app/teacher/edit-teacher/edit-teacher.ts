import { Component, OnDestroy, OnInit } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-teacher',
  standalone: true,
  imports: [Breadcrumb, ReactiveFormsModule, CommonModule],
  templateUrl: './edit-teacher.html',
  styleUrl: './edit-teacher.css',
})
export class EditTeacher implements OnInit, OnDestroy {
  teacherForm: FormGroup;
  passwordVisible = false;
  imagePreview: string | ArrayBuffer | null = null;
  isDragging = false;

  constructor(private fb: FormBuilder) {
    this.teacherForm = this.fb.group({
      personalInfo: this.fb.group({
        teacherId: ['', Validators.required],
        fullName: ['', Validators.required],
        subject: ['Select a Subject'],
        class: ['Select a Class'],
        gender: ['Select Gender'],
        dateOfBirth: ['', Validators.required],
        fathersName: [''],
        mothersName: [''],
        maritalStatus: ['Select a Merital Status'],
        contractType: ['Select a Contract Type'],
        shift: ['Select a shift'],
        workLocation: [''],
        joinDate: [''],
        phoneNumber: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        experience: ['', Validators.required],
        qualification: ['', Validators.required],
        photo: [null, Validators.required]
      }),
      medicalDetails: this.fb.group({
        bloodGroup: ['Select blood group'],
        height: [''],
        weight: ['']
      }),
      bankDetails: this.fb.group({
        bankAccountNumber: [''],
        bankName: [''],
        ifscCode: [''],
        nationalId: ['']
      }),
      documents: this.fb.group({
        docName: [''],
        file: [null]
      }),
      previousSchool: this.fb.group({
        schoolName: [''],
        address: ['']
      }),
      address: this.fb.group({
        currentAddress: [''],
        permanentAddress: ['']
      }),
      teacherDetails: this.fb.group({
        details: ['']
      }),
      socialLinks: this.fb.group({
        facebook: [''],
        linkedin: [''],
        instagram: [''],
        youtube: ['']
      }),
      loginDetails: this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required]
      })
    });
  }

  ngOnInit() {
    // TODO: Fetch teacher data from API using route parameter and patch the form
    // const id = this.route.snapshot.paramMap.get('id');
    // this.teacherService.getTeacher(id).subscribe(data => this.teacherForm.patchValue(data));
  }

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  // File Upload Handlers
  onFileChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.handleFile(file);
    }
  }

  onDocumentChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.teacherForm.get('documents.file')?.setValue(file);
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      const file = event.dataTransfer.files[0];
      if (file) {
        this.handleFile(file);
      }
    }
  }

  handleFile(file: File) {
    this.teacherForm.get('personalInfo.photo')?.setValue(file);

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.teacherForm.valid) {
      console.log('Form Data:', this.teacherForm.value);
      // Here you would typically call a service to save the data
    } else {
      console.log('Form is invalid');
      this.teacherForm.markAllAsTouched();
    }
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}