import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { CommonModule } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';

export interface Currency {
  id: number;
  name: string;
  symbol: string;
  isDefault?: boolean;
}

@Component({
  selector: 'app-currencies',
  standalone: true,
  imports: [CommonModule, FormsModule, Breadcrumb, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './currencies.html',
  styleUrl: './currencies.css',
  })
export class Currencies implements OnDestroy {
  public Math = Math;
  searchText = '';

  currencies: Currency[] = [
    { id: 1, name: 'Dollars', symbol: '$', isDefault: true },
    { id: 2, name: 'Taka', symbol: '৳' },
    { id: 3, name: 'Rupee', symbol: '₹' },
    { id: 4, name: 'Euro', symbol: '€' },
    { id: 5, name: 'Pound', symbol: '£' },
    { id: 6, name: 'Yen', symbol: '¥' },
    { id: 7, name: 'Won', symbol: '₩' },
    { id: 8, name: 'Ruble', symbol: '₽' },
    { id: 9, name: 'Rand', symbol: 'R' },
    { id: 10, name: 'Real', symbol: 'R$' },
  ];

  // Filtered list based on search
  get filteredCurrencies() {
    if (!this.searchText.trim()) {
      return this.currencies;
    }

    const text = this.searchText.toLowerCase();
    return this.currencies.filter(
      (c) =>
        c.name.toLowerCase().includes(text) ||
        c.symbol.toLowerCase().includes(text)
    );
  }

  // Add/Edit currency data
  newCurrency: Currency = { id: 0, name: '', symbol: '' };
  editingCurrency: Currency | null = null;
  showAddSidebar = false;
  showEditSidebar = false;

  openCollectSidebar() {
    this.openAddSidebar();
  }

  openAddSidebar() {
    this.newCurrency = { id: 0, name: '', symbol: '' };
    this.showAddSidebar = true;
    setTimeout(() => {
      const sidebar = document.querySelector('.my-sidebar');
      if (sidebar) {
        sidebar.classList.add('active');
      }
    }, 10);
  }

  closeAddSidebar() {
    const sidebar = document.querySelector('.my-sidebar');
    if (sidebar) {
      sidebar.classList.remove('active');
    }
    setTimeout(() => {
      this.showAddSidebar = false;
      this.newCurrency = { id: 0, name: '', symbol: '' };
    }, 300);
  }

  addCurrency() {
    if (!this.newCurrency.name || !this.newCurrency.symbol) {
      alert('Please fill in all required fields');
      return;
    }

    const newId = this.currencies.length > 0 ? Math.max(...this.currencies.map(c => c.id)) + 1 : 1;

    this.currencies.push({
      id: newId,
      name: this.newCurrency.name,
      symbol: this.newCurrency.symbol
    });

    this.closeAddSidebar();
  }

  openEditSidebar(currency: Currency) {
    this.editingCurrency = { ...currency };
    this.showEditSidebar = true;
    setTimeout(() => {
      const sidebar = document.querySelector('.edit-sidebar');
      if (sidebar) {
        sidebar.classList.add('active');
      }
    }, 10);
  }

  closeEditSidebar() {
    const sidebar = document.querySelector('.edit-sidebar');
    if (sidebar) {
      sidebar.classList.remove('active');
    }
    setTimeout(() => {
      this.showEditSidebar = false;
      this.editingCurrency = null;
    }, 300);
  }

  updateCurrency() {
    if (!this.editingCurrency || !this.editingCurrency.name || !this.editingCurrency.symbol) {
      alert('Please fill in all required fields');
      return;
    }

    const index = this.currencies.findIndex(c => c.id === this.editingCurrency!.id);
    if (index !== -1) {
      this.currencies[index] = { ...this.editingCurrency };
    }

    this.closeEditSidebar();
  }

  // Delete functionality
  showDeleteModal = false;
  selectedCurrency: Currency | null = null;

  openDeleteModal(currency: Currency) {
    this.selectedCurrency = currency;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedCurrency = null;
  }

  confirmDelete() {
    if (!this.selectedCurrency) return;

    this.currencies = this.currencies.filter(c => c.id !== this.selectedCurrency!.id);
    this.closeDeleteModal();
  }

  // Export functions
  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}