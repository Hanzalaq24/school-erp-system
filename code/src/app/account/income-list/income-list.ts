import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { IncomeRecord } from '../../core/models/accounts.model';
import { AccountService } from '../../core/services/account.service';

@Component({
  selector: 'app-income-list',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './income-list.html',
  styleUrl: './income-list.css',
  
})
export class IncomeList implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  // Income list data
  incomeListData: IncomeRecord[] = [];

  // Sidebar and modal state
  showAddSidebar = false;
  showEditSidebar = false;
  showDeleteModal = false;

  // Selected income for editing/deleting
  selectedIncome: IncomeRecord | null = null;
  incomeToDelete: IncomeRecord | null = null;

  incomeForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private accountService: AccountService, private fb: FormBuilder) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.incomeForm = this.fb.group({
      incomeName: ['', Validators.required],
      incomeHead: ['', Validators.required],
      amount: ['', Validators.required],
      date: ['', Validators.required],
      paymentType: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    this.accountService.getIncomeListData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.incomeListData = data;
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
      });
  }

  // Filtered data based on search
  get filteredIncomeData(): IncomeRecord[] {
    if (!this.searchText) {
      return this.incomeListData;
    }

    const term = this.searchText.toLowerCase();
    return this.incomeListData.filter(income =>
      income.invoice.toLowerCase().includes(term) ||
      income.name.toLowerCase().includes(term) ||
      income.description.toLowerCase().includes(term) ||
      income.incomeHead.toLowerCase().includes(term) ||
      income.paymentType.toLowerCase().includes(term) ||
      income.amount.toLowerCase().includes(term) ||
      income.date.toLowerCase().includes(term)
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
    this.incomeForm.reset({
      incomeName: '',
      incomeHead: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      paymentType: '',
      description: ''
    });
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
  }

  submitAddIncome() {
    if (this.incomeForm.valid) {
      const formData = this.incomeForm.value;
      const newId = this.incomeListData.length > 0 ? Math.max(...this.incomeListData.map(i => i.id)) + 1 : 1;
      const newInvoice = (1000 + newId).toString();
      const newIncome: IncomeRecord = {
        id: newId,
        invoice: newInvoice,
        name: formData.incomeName,
        description: formData.description || 'No description',
        incomeHead: formData.incomeHead,
        paymentType: formData.paymentType || 'Cash',
        amount: formData.amount.startsWith('$') ? formData.amount : `$${formData.amount}`,
        date: formData.date || new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })
      };
      this.accountService.addIncome(newIncome);
      this.closeAddSidebar();
    }
  }

  // Edit sidebar methods
  openEditSidebar(income: IncomeRecord) {
    this.selectedIncome = { ...income };
    this.incomeForm.patchValue({
      incomeName: income.name,
      incomeHead: income.incomeHead,
      amount: income.amount.replace('$', ''),
      date: income.date,
      paymentType: income.paymentType,
      description: income.description
    });
    this.showEditSidebar = true;
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedIncome = null;
  }

  submitEditIncome() {
    const selectedIncome = this.selectedIncome;
    if (selectedIncome && this.incomeForm.valid) {
      const formData = this.incomeForm.value;
      const updatedIncome: IncomeRecord = {
        ...selectedIncome,
        name: formData.incomeName,
        description: formData.description || selectedIncome.description,
        incomeHead: formData.incomeHead,
        paymentType: formData.paymentType,
        amount: formData.amount.startsWith('$') ? formData.amount : `$${formData.amount}`,
        date: formData.date
      };
      this.accountService.updateIncome(updatedIncome);
      this.closeEditSidebar();
    }
  }

  // Delete modal methods
  openDeleteModal(income: IncomeRecord) {
    this.incomeToDelete = income;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.incomeToDelete = null;
  }

  confirmDelete() {
    const incomeToDelete = this.incomeToDelete;
    if (incomeToDelete) {
      this.accountService.deleteIncome(incomeToDelete.id);
      this.closeDeleteModal();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}