import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { CertificateService } from '../../core/services/certificate.service';
import { CertificateRecord } from '../../core/models/student.model';

@Component({
  selector: 'app-certificate',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './certificate.html',
  styleUrl: './certificate.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Certificate implements OnInit, OnDestroy {
  searchText = '';

  certificateData: CertificateRecord[] = [];
  certificateForm!: FormGroup;
  searchForm!: FormGroup;

  showAddSidebar = false;
  showEditSidebar = false;
  showViewModal = false;
  showDeleteModal = false;

  selectedCertificate: CertificateRecord | null = null;
  certificateToDelete: CertificateRecord | null = null;

  constructor(
    private certificateService: CertificateService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.initForms();
  }

  initForms() {
    this.searchForm = this.fb.group({
      searchText: ['']
    });

    this.certificateForm = this.fb.group({
      certificateName: ['', Validators.required],
      class: ['', Validators.required],
      section: ['', Validators.required],
      student: [''],
      date: [''],
      footerLeftText: [''],
      footerRightText: ['']
    });
  }

  ngOnInit() {
    this.certificateService.getCertificates()
      .subscribe(data => {
        this.certificateData = data;
        this.cdr.markForCheck();
      });

    this.searchForm.get('searchText')?.valueChanges
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  get filteredCertificateData(): CertificateRecord[] {
    if (!this.searchText) {
      return this.certificateData;
    }

    const term = this.searchText.toLowerCase();
    return this.certificateData.filter(cert =>
      cert.name.toLowerCase().includes(term) ||
      cert.class.toLowerCase().includes(term) ||
      cert.certificateName.toLowerCase().includes(term) ||
      cert.rollNo.toString().includes(term)
    );
  }

  onSearchChange() {}

  exportPDF() { console.log('Export PDF'); }
  exportExcel() { console.log('Export Excel'); }

  openCollectSidebar() {
    this.showAddSidebar = true;
    this.certificateForm.reset();
    this.cdr.markForCheck();
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
    this.cdr.markForCheck();
  }

  submitAddCertificate() {
    if (this.certificateForm.valid) {
      const formData = this.certificateForm.value;
      const newId = this.certificateData.length > 0 ? Math.max(...this.certificateData.map(c => c.id)) + 1 : 1;
      const newCert: CertificateRecord = {
        id: newId,
        name: formData.student || 'New Student',
        rollNo: Math.floor(Math.random() * 100),
        avatar: 'assets/images/thumbs/avatar-img1.png',
        class: `Class ${formData.class} (${formData.section})`,
        certificateName: formData.certificateName,
        backgroundImage: 'assets/images/thumbs/background-img.png'
      };
      this.certificateService.addCertificate(newCert);
      this.closeAddSidebar();
    }
  }

  openEditSidebar(certificate: CertificateRecord) {
    this.selectedCertificate = { ...certificate };
    const classMatch = certificate.class.match(/Class (.*) \((.*)\)/);
    this.certificateForm.patchValue({
      certificateName: certificate.certificateName,
      class: classMatch ? classMatch[1] : '',
      section: classMatch ? classMatch[2] : '',
      student: certificate.name
    });
    this.showEditSidebar = true;
    this.cdr.markForCheck();
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedCertificate = null;
    this.cdr.markForCheck();
  }

  submitEditCertificate() {
    if (this.selectedCertificate && this.certificateForm.valid) {
      const formData = this.certificateForm.value;
      const updatedCert: CertificateRecord = {
        ...this.selectedCertificate,
        certificateName: formData.certificateName,
        class: `Class ${formData.class} (${formData.section})`,
        name: formData.student || this.selectedCertificate.name
      };
      this.certificateService.updateCertificate(updatedCert);
      this.closeEditSidebar();
    }
  }

  openViewModal(certificate: CertificateRecord) {
    this.selectedCertificate = certificate;
    this.showViewModal = true;
    this.cdr.markForCheck();
  }

  closeViewModal() {
    this.showViewModal = false;
    this.selectedCertificate = null;
    this.cdr.markForCheck();
  }

  printCertificate(certificate: CertificateRecord) {
    console.log('Print certificate:', certificate);
    window.print();
  }

  openDeleteModal(certificate: CertificateRecord) {
    this.certificateToDelete = certificate;
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.certificateToDelete = null;
    this.cdr.markForCheck();
  }

  confirmDelete() {
    if (this.certificateToDelete) {
      this.certificateService.deleteCertificate(this.certificateToDelete.id);
      this.closeDeleteModal();
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file) {
        console.log('File selected:', file.name);
      }
    }
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}