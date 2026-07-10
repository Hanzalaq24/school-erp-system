import { IncomeHeadData } from '../../core/models/accounts.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { AccountService } from '../../core/services/account.service';

@Component({
  selector: 'app-income-head',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './income-head.html',
  styleUrl: './income-head.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IncomeHead implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  // Income head data
  incomeHeadData: IncomeHeadData[] = [];

  // Sidebar and modal state
  showAddSidebar = false;
  showEditSidebar = false;
  showDeleteModal = false;

  // Selected income head for editing/deleting
  selectedIncomeHead: IncomeHeadData | null = null;
  incomeHeadToDelete: IncomeHeadData | null = null;

  incomeHeadForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private accountService: AccountService, private fb: FormBuilder, private cdr: ChangeDetectorRef) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.incomeHeadForm = this.fb.group({
      headName: ['', Validators.required],
      description: [''],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.accountService.getIncomeHeadData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.incomeHeadData = data;
        this.cdr.markForCheck();
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  // Filtered data based on search
  get filteredIncomeHeadData(): IncomeHeadData[] {
    if (!this.searchText) {
      return this.incomeHeadData;
    }

    const term = this.searchText.toLowerCase();
    return this.incomeHeadData.filter(head =>
      head.name.toLowerCase().includes(term) ||
      head.feesType.toLowerCase().includes(term) ||
      head.status.toLowerCase().includes(term)
    );
  }

  // Search handler
  onSearchChange() {
    // Filtering is handled by the getter
  }

  // Export functions
  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  // Add sidebar methods
  openAddSidebar() {
    this.showAddSidebar = true;
    this.incomeHeadForm.reset({
      headName: '',
      description: '',
      status: ''
    });
    this.cdr.markForCheck();
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
    this.cdr.markForCheck();
  }

  submitAddIncomeHead() {
    if (this.incomeHeadForm.valid) {
      const formData = this.incomeHeadForm.value;
      const newId = this.incomeHeadData.length > 0 ? Math.max(...this.incomeHeadData.map(h => h.id)) + 1 : 1;
      const newHead: IncomeHeadData = {
        id: newId,
        name: formData.headName,
        feesType: formData.description || 'May month fees, Admission fees, Exam fees',
        status: formData.status
      };
      this.accountService.addIncomeHead(newHead);
      this.closeAddSidebar();
    }
  }

  // Edit sidebar methods
  openEditSidebar(incomeHead: IncomeHeadData) {
    this.selectedIncomeHead = { ...incomeHead };
    this.incomeHeadForm.patchValue({
      headName: incomeHead.name,
      description: incomeHead.feesType,
      status: incomeHead.status
    });
    this.showEditSidebar = true;
    this.cdr.markForCheck();
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedIncomeHead = null;
    this.cdr.markForCheck();
  }

  submitEditIncomeHead() {
    const selectedIncomeHead = this.selectedIncomeHead;
    if (selectedIncomeHead && this.incomeHeadForm.valid) {
      const formData = this.incomeHeadForm.value;
      const updatedHead: IncomeHeadData = {
        ...selectedIncomeHead,
        name: formData.headName,
        feesType: formData.description || selectedIncomeHead.feesType,
        status: formData.status
      };
      this.accountService.updateIncomeHead(updatedHead);
      this.closeEditSidebar();
    }
  }

  // Delete modal methods
  openDeleteModal(incomeHead: IncomeHeadData) {
    this.incomeHeadToDelete = incomeHead;
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.incomeHeadToDelete = null;
    this.cdr.markForCheck();
  }

  confirmDelete() {
    const incomeHeadToDelete = this.incomeHeadToDelete;
    if (incomeHeadToDelete) {
      this.accountService.deleteIncomeHead(incomeHeadToDelete.id);
      this.closeDeleteModal();
    }
  }

  // Get status class for badges
  getStatusClass(status: string): string {
    switch (status) {
      case 'Active':
        return 'bg-success-100 text-success-600 px-24 py-4 radius-4 fw-medium text-sm';
      case 'Inactive':
        return 'bg-danger-100 text-danger-600 px-24 py-4 radius-4 fw-medium text-sm';
      default:
        return 'bg-neutral-100 text-neutral-600 px-24 py-4 radius-4 fw-medium text-sm';
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}