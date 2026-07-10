import { TransactionRecord } from '../../core/models/accounts.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { AccountService } from '../../core/services/account.service';

@Component({
  selector: 'app-transaction',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, PaginationTableComponent],
  templateUrl: './transaction.html',
  styleUrl: './transaction.css',
  
})
export class Transaction implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  // Transaction data
  transactionData: TransactionRecord[] = [];

  // Sidebar and modal state
  showAddSidebar = false;
  showEditSidebar = false;
  showDeleteModal = false;

  // Selected transaction for editing/deleting
  selectedTransaction: TransactionRecord | null = null;
  transactionToDelete: TransactionRecord | null = null;

  // New transaction data
  newTransaction = {
    transactionType: '',
    paymentType: '',
    amount: '',
    date: ''
  };

  constructor(private accountService: AccountService) { }

  ngOnInit() {
    this.accountService.getTransactionData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.transactionData = data;
      });
  }

  // Filtered data based on search
  get filteredTransactionData(): TransactionRecord[] {
    if (!this.searchText) {
      return this.transactionData;
    }

    const term = this.searchText.toLowerCase();
    return this.transactionData.filter(transaction =>
      transaction.invoice.toLowerCase().includes(term) ||
      transaction.transactionType.toLowerCase().includes(term) ||
      transaction.paymentType.toLowerCase().includes(term) ||
      transaction.amount.toLowerCase().includes(term) ||
      transaction.date.toLowerCase().includes(term)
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
    this.newTransaction = {
      transactionType: '',
      paymentType: '',
      amount: '',
      date: ''
    };
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
  }

  submitAddTransaction(formData: any) {
    if (formData.transactionType && formData.amount) {
      const newId = this.transactionData.length > 0 ? Math.max(...this.transactionData.map(t => t.id)) + 1 : 1;
      const newInvoice = (1000 + newId).toString();
      const newTransaction: TransactionRecord = {
        id: newId,
        invoice: newInvoice,
        date: formData.transactionDate || new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }),
        transactionType: formData.transactionType,
        paymentType: formData.paymentMethod || 'Cash',
        amount: formData.amount.startsWith('$') ? formData.amount : `$${formData.amount}`
      };
      this.accountService.addTransaction(newTransaction);
      this.closeAddSidebar();
    }
  }

  // Edit sidebar methods
  openEditSidebar(transaction: TransactionRecord) {
    this.selectedTransaction = { ...transaction };
    this.showEditSidebar = true;
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedTransaction = null;
  }

  submitEditTransaction(formData: any) {
    const selectedTransaction = this.selectedTransaction;
    if (selectedTransaction && formData.transactionType) {
      const updatedTransaction: TransactionRecord = {
        ...selectedTransaction,
        date: formData.transactionDate || selectedTransaction.date,
        transactionType: formData.transactionType,
        paymentType: formData.paymentMethod || selectedTransaction.paymentType,
        amount: formData.amount.startsWith('$') ? formData.amount : `$${formData.amount}`
      };
      this.accountService.updateTransaction(updatedTransaction);
      this.closeEditSidebar();
    }
  }

  // Delete modal methods
  openDeleteModal(transaction: TransactionRecord) {
    this.transactionToDelete = transaction;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.transactionToDelete = null;
  }

  confirmDelete() {
    const transactionToDelete = this.transactionToDelete;
    if (transactionToDelete) {
      this.accountService.deleteTransaction(transactionToDelete.id);
      this.closeDeleteModal();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}