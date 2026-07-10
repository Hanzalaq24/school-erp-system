import { ExpenseRecord } from '../../core/models/accounts.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { AccountService } from '../../core/services/account.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
  
})
export class ExpenseList implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  // Expense list data
  expenseListData: ExpenseRecord[] = [];

  // Sidebar and modal state
  showAddSidebar = false;
  showEditSidebar = false;
  showDeleteModal = false;

  // Selected expense for editing/deleting
  selectedExpense: ExpenseRecord | null = null;
  expenseToDelete: ExpenseRecord | null = null;

  expenseForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private accountService: AccountService, private fb: FormBuilder) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.expenseForm = this.fb.group({
      expenseName: ['', Validators.required],
      expenseHead: ['', Validators.required],
      amount: ['', [Validators.required, Validators.pattern(/^\d+(\.\d+)?$/)]],
      date: ['', Validators.required],
      paymentType: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    this.accountService.getExpenseListData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.expenseListData = data;
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
      });
  }

  // Filtered data based on search
  get filteredExpenseData(): ExpenseRecord[] {
    if (!this.searchText) {
      return this.expenseListData;
    }

    const term = this.searchText.toLowerCase();
    return this.expenseListData.filter(expense =>
      expense.invoice.toLowerCase().includes(term) ||
      expense.name.toLowerCase().includes(term) ||
      expense.description.toLowerCase().includes(term) ||
      expense.expenseHead.toLowerCase().includes(term) ||
      expense.paymentType.toLowerCase().includes(term) ||
      expense.amount.toString().includes(term) ||
      expense.date.toLowerCase().includes(term)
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
    this.expenseForm.reset({
      expenseName: '',
      expenseHead: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      paymentType: '',
      description: ''
    });
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
  }

  submitAddExpense() {
    if (this.expenseForm.valid) {
      const formData = this.expenseForm.value;
      const newId = this.expenseListData.length > 0 ? Math.max(...this.expenseListData.map(e => e.id)) + 1 : 1;
      const newInvoice = (2000 + newId).toString();
      const newExpense: ExpenseRecord = {
        id: newId,
        invoice: newInvoice,
        name: formData.expenseName,
        description: formData.description || 'No description',
        expenseHead: formData.expenseHead,
        paymentType: formData.paymentType || 'Cash',
        amount: parseFloat(formData.amount) || 0,
        date: formData.date || new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })
      };
      this.accountService.addExpense(newExpense);
      this.closeAddSidebar();
    }
  }

  // Edit sidebar methods
  openEditSidebar(expense: ExpenseRecord) {
    this.selectedExpense = { ...expense };
    this.expenseForm.patchValue({
      expenseName: expense.name,
      expenseHead: expense.expenseHead,
      amount: expense.amount.toString(),
      date: expense.date,
      paymentType: expense.paymentType,
      description: expense.description
    });
    this.showEditSidebar = true;
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedExpense = null;
  }

  submitEditExpense() {
    const selectedExpense = this.selectedExpense;
    if (selectedExpense && this.expenseForm.valid) {
      const formData = this.expenseForm.value;
      const updatedExpense: ExpenseRecord = {
        ...selectedExpense,
        name: formData.expenseName,
        description: formData.description || selectedExpense.description,
        expenseHead: formData.expenseHead,
        paymentType: formData.paymentType,
        amount: parseFloat(formData.amount) || selectedExpense.amount,
        date: formData.date
      };
      this.accountService.updateExpense(updatedExpense);
      this.closeEditSidebar();
    }
  }

  // Delete modal methods
  openDeleteModal(expense: ExpenseRecord) {
    this.expenseToDelete = expense;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.expenseToDelete = null;
  }

  confirmDelete() {
    const expenseToDelete = this.expenseToDelete;
    if (expenseToDelete) {
      this.accountService.deleteExpense(expenseToDelete.id);
      this.closeDeleteModal();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}