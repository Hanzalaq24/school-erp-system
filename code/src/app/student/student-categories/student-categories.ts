import { StudentService, Category } from '../../core/services/student.service';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';

@Component({
  selector: 'app-student-categories',
  standalone: true,
  imports: [CommonModule, RouterModule, Breadcrumb, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './student-categories.html',
  styleUrl: './student-categories.css',
  
})
export class StudentCategories implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  categoryForm!: FormGroup;
  searchControl!: FormGroup;
  categories: Category[] = [];
  isSidebarOpen = false;
  searchText = '';

  constructor(private studentService: StudentService, private fb: FormBuilder) {
    this.initForms();
  }

  initForms() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
      status: ['Active', Validators.required]
    });
  }

  ngOnInit() {
    this.studentService.getCategories()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.categories = data;
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
      });
  }

  onSearch() {
    // Handled by PaginationTableComponent
  }

  exportPDF() {
    console.log('Export PDF clicked');
  }

  exportExcel() {
    console.log('Export Excel clicked');
  }

  edit(item: Category) {
    console.log('Edit:', item);
  }

  delete(category: Category) {
    this.studentService.deleteCategory(category.id);
  }

  submitAddCategory() {
    if (this.categoryForm.valid) {
      console.log('Add Category:', this.categoryForm.value);
      this.closeSidebar();
    }
  }

  get filteredCategories() {
    if (!this.searchText.trim()) {
      return this.categories;
    }
    const search = this.searchText.toLowerCase();
    return this.categories.filter(c =>
      c.name.toLowerCase().includes(search) ||
      c.status.toLowerCase().includes(search)
    );
  }

  openSidebar() {
    this.isSidebarOpen = true;
  }

  closeSidebar() {
    this.isSidebarOpen = false;
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}