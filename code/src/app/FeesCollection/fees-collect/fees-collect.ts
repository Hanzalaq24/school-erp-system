import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { FeeCollectRecord } from '../../core/models/fees.model';
import { FeesService } from '../../core/services/fees.service';

@Component({
  selector: 'app-fees-collect',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './fees-collect.html',
  styleUrl: './fees-collect.css',
  
})
export class FeesCollect implements OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';
  filters = {
    class: '',
    section: '',
    gender: '',
    status: ''
  };

  feesData: FeeCollectRecord[] = [];
  collectForm!: FormGroup;
  filterForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private feesService: FeesService, private fb: FormBuilder) {
    this.initForms();
  }

  initForms() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.filterForm = this.fb.group({
      class: [''],
      section: [''],
      gender: [''],
      status: ['']
    });

    this.collectForm = this.fb.group({
      className: ['', Validators.required],
      section: ['', Validators.required],
      rollNo: ['', Validators.required],
      collectDate: ['', Validators.required],
      collectAmount: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      colDiscount: [''],
      paymentType: ['Cash'],
      noteType: ['']
    });
  }

  ngOnInit() {
    this.feesService.getFeesCollectData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.feesData = data;
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
      });
  }
  
  get filteredFeesData(): FeeCollectRecord[] {
    let filtered = this.feesData;

    // Text Search
    if (this.searchText.trim()) {
      const search = this.searchText.toLowerCase();
      filtered = filtered.filter(f =>
        f.name.toLowerCase().includes(search) ||
        f.admissionNo.toLowerCase().includes(search) ||
        f.class.toLowerCase().includes(search)
      );
    }

    // Class Filter
    if (this.filters.class) {
      filtered = filtered.filter(f => f.class.includes(this.filters.class));
    }

    // Status Filter
    if (this.filters.status) {
      filtered = filtered.filter(f => f.status === this.filters.status);
    }

    return filtered;
  }

  onSearchChange() {
    // Handled by PaginationTableComponent
  }

  applyFilter() {
    this.filters = this.filterForm.value;
  }

  resetFilter() {
    this.filterForm.reset({
      class: '',
      section: '',
      gender: '',
      status: ''
    });
    this.searchControl.reset({
      searchText: ''
    });
    this.filters = this.filterForm.value;
    this.searchText = '';
  }

  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  // Sidebar Logic
  showCollectSidebar = false;
  selectedFee: FeeCollectRecord | null = null;

  openCollectSidebar(fee?: FeeCollectRecord) {
    this.selectedFee = fee || null;
    this.collectForm.reset({
      className: fee ? fee.class : '',
      section: '',
      rollNo: fee ? fee.rollNo : '',
      collectDate: new Date().toISOString().split('T')[0],
      collectAmount: fee ? fee.due : '',
      colDiscount: '',
      paymentType: 'Cash',
      noteType: ''
    });
    this.showCollectSidebar = true;
  }

  closeCollectSidebar() {
    this.showCollectSidebar = false;
    this.selectedFee = null;
  }

  // Payslip Modal Logic
  showPayslipModal = false;
  selectedPayslip: FeeCollectRecord | null = null;

  openPayslipModal(fee: FeeCollectRecord) {
    this.selectedPayslip = fee;
    this.showPayslipModal = true;
  }

  closePayslipModal() {
    this.showPayslipModal = false;
    this.selectedPayslip = null;
  }

  // Form submission
  submitFeeCollection() {
    if (this.collectForm.valid) {
      console.log('Fee Collection Data:', this.collectForm.value);
      this.closeCollectSidebar();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}