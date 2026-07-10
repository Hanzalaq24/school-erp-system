import { PayrollRecord } from '../../core/models/hrm.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { HrmService } from '../../core/services/hrm.service';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-payroll',
  standalone: true,
  imports: [CommonModule, Breadcrumb, PaginationTableComponent, FormsModule, ReactiveFormsModule, IconifyIconComponent],
  templateUrl: './payroll.html',
  styleUrl: './payroll.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Payroll implements OnDestroy, OnInit {
  private destroy$ = new Subject<void>();

  activeSidebar: boolean = false;
  searchText: string = '';

  employees: PayrollRecord[] = [];
  searchControl!: FormGroup;
  payrollForm!: FormGroup;

  constructor(private hrmService: HrmService, private fb: FormBuilder, private cdr: ChangeDetectorRef) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.payrollForm = this.fb.group({
      employeeName: ['', Validators.required],
      paymentAmount: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      month: ['', Validators.required],
      paymentType: ['', Validators.required],
      paymentDate: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    this.hrmService.getPayroll()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.employees = data;
        this.cdr.markForCheck();
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  get filteredEmployees() {
    if (!this.searchText) {
      return this.employees;
    }
    const term = this.searchText.toLowerCase();
    return this.employees.filter(employee =>
      employee.name.toLowerCase().includes(term) ||
      employee.department.toLowerCase().includes(term) ||
      employee.designation.toLowerCase().includes(term)
    );
  }

  openCollectSidebar() {
    this.activeSidebar = true;
    this.cdr.markForCheck();
  }

  closeSidebar() {
    this.activeSidebar = false;
    this.payrollForm.reset();
    this.cdr.markForCheck();
  }

  submitPayroll() {
    if (this.payrollForm.valid) {
      console.log('Payroll Submitted:', this.payrollForm.value);
      alert('Payroll processed successfully!');
      this.closeSidebar();
    }
  }

  toggleSelectAll(event: any, paginatedData: any[]) {
    const isChecked = event.target.checked;
    paginatedData.forEach(item => item.selected = isChecked);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}