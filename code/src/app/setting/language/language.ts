import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { CommonModule } from '@angular/common';
import { Component, OnDestroy, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { LoggingService } from '../../core/services/logging.service';

export interface LanguageItem {
  id: number;
  name: string;
  code: string;
  isDefault?: boolean;
}

@Component({
  selector: 'app-language',
  standalone: true,
  imports: [CommonModule, FormsModule, Breadcrumb, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './language.html',
  styleUrl: './language.css',
  })
export class Language implements OnDestroy {
  private loggingService = inject(LoggingService);
  public Math = Math;
  searchText = '';

  languages: LanguageItem[] = [
    { id: 1, name: 'English', code: 'en', isDefault: true },
    { id: 2, name: 'Bangla', code: 'bn' },
    { id: 3, name: 'Spanish', code: 'es' },
    { id: 4, name: 'French', code: 'fr' },
    { id: 5, name: 'German', code: 'de' },
    { id: 6, name: 'Hindi', code: 'hi' },
    { id: 7, name: 'Arabic', code: 'ar' },
    { id: 8, name: 'Chinese', code: 'zh' },
    { id: 9, name: 'Japanese', code: 'ja' },
    { id: 10, name: 'Portuguese', code: 'pt' },
  ];

  // Filtered list based on search
  get filteredLanguages() {
    if (!this.searchText.trim()) {
      return this.languages;
    }

    const text = this.searchText.toLowerCase();
    return this.languages.filter(
      (l) =>
        l.name.toLowerCase().includes(text) ||
        l.code.toLowerCase().includes(text)
    );
  }

  // Add/Edit language data
  newLanguage: LanguageItem = { id: 0, name: '', code: '' };
  editingLanguage: LanguageItem | null = null;
  showAddSidebar = false;
  showEditSidebar = false;

  openCollectSidebar() {
    this.openAddSidebar();
  }

  openAddSidebar() {
    this.newLanguage = { id: 0, name: '', code: '' };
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
      this.newLanguage = { id: 0, name: '', code: '' };
    }, 300);
  }

  addLanguage() {
    if (!this.newLanguage.name || !this.newLanguage.code) {
      this.loggingService.alert('Please fill in all required fields');
      return;
    }

    const newId = this.languages.length > 0 ? Math.max(...this.languages.map(l => l.id)) + 1 : 1;

    this.languages.push({
      id: newId,
      name: this.newLanguage.name,
      code: this.newLanguage.code.toLowerCase()
    });

    this.closeAddSidebar();
  }

  openEditSidebar(language: LanguageItem) {
    this.editingLanguage = { ...language };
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
      this.editingLanguage = null;
    }, 300);
  }

  updateLanguage() {
    if (!this.editingLanguage || !this.editingLanguage.name || !this.editingLanguage.code) {
      this.loggingService.alert('Please fill in all required fields');
      return;
    }

    const index = this.languages.findIndex(l => l.id === this.editingLanguage!.id);
    if (index !== -1) {
      this.languages[index] = { ...this.editingLanguage };
    }

    this.closeEditSidebar();
  }

  // Delete functionality
  showDeleteModal = false;
  selectedLanguage: LanguageItem | null = null;

  openDeleteModal(language: LanguageItem) {
    this.selectedLanguage = language;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedLanguage = null;
  }

  confirmDelete() {
    if (!this.selectedLanguage) return;

    this.languages = this.languages.filter(l => l.id !== this.selectedLanguage!.id);
    this.closeDeleteModal();
  }

  // Export functions
  exportPDF() {
    this.loggingService.log('Export PDF');
  }

  exportExcel() {
    this.loggingService.log('Export Excel');
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}