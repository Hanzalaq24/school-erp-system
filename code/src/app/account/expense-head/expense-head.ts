import { ExpenseHeadData } from '../../core/models/accounts.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { AccountService } from '../../core/services/account.service';

@Component({
  selector: 'app-expense-head',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './expense-head.html',
  styleUrl: './expense-head.css',
  
})
export class ExpenseHead implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  // Expense head data
  expenseHeadData: ExpenseHeadData[] = [];

  // Sidebar and modal state
  showAddSidebar = false;
  showEditSidebar = false;
  showDeleteModal = false;

  // Selected expense head for editing/deleting
  selectedExpenseHead: ExpenseHeadData | null = null;
  expenseHeadToDelete: ExpenseHeadData | null = null;

  expenseHeadForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private accountService: AccountService, private fb: FormBuilder) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.expenseHeadForm = this.fb.group({
      headName: ['', Validators.required],
      description: [''],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.accountService.getExpenseHeadData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.expenseHeadData = data;
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
      });
  }

  // Filtered data based on search
  get filteredExpenseHeadData(): ExpenseHeadData[] {
    if (!this.searchText) {
      return this.expenseHeadData;
    }

    const term = this.searchText.toLowerCase();
    return this.expenseHeadData.filter(head =>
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
    this.expenseHeadForm.reset({
      headName: '',
      description: '',
      status: ''
    });
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
  }

  submitAddExpenseHead() {
    if (this.expenseHeadForm.valid) {
      const formData = this.expenseHeadForm.value;
      const newId = this.expenseHeadData.length > 0 ? Math.max(...this.expenseHeadData.map(h => h.id)) + 1 : 1;
      const newHead: ExpenseHeadData = {
        id: newId,
        name: formData.headName,
        feesType: formData.description || 'Monthly head description',
        status: formData.status
      };
      this.accountService.addExpenseHead(newHead);
      this.closeAddSidebar();
    }
  }

  // Edit sidebar methods
  openEditSidebar(expenseHead: ExpenseHeadData) {
    this.selectedExpenseHead = { ...expenseHead };
    this.expenseHeadForm.patchValue({
      headName: expenseHead.name,
      description: expenseHead.feesType,
      status: expenseHead.status
    });
    this.showEditSidebar = true;
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedExpenseHead = null;
  }

  submitEditExpenseHead() {
    const selectedExpenseHead = this.selectedExpenseHead;
    if (selectedExpenseHead && this.expenseHeadForm.valid) {
      const formData = this.expenseHeadForm.value;
      const updatedHead: ExpenseHeadData = {
        ...selectedExpenseHead,
        name: formData.headName,
        feesType: formData.description || selectedExpenseHead.feesType,
        status: formData.status
      };
      this.accountService.updateExpenseHead(updatedHead);
      this.closeEditSidebar();
    }
  }

  // Delete modal methods
  openDeleteModal(expenseHead: ExpenseHeadData) {
    this.expenseHeadToDelete = expenseHead;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.expenseHeadToDelete = null;
  }

  confirmDelete() {
    const expenseHeadToDelete = this.expenseHeadToDelete;
    if (expenseHeadToDelete) {
      this.accountService.deleteExpenseHead(expenseHeadToDelete.id);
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