import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { StudentService } from '../../core/services/student.service';

export interface Student {
  admissionNo: string;
  name: string;
  rollNo: number;
  class: string;
  dob: string;
  gender: string;
  mobile: string;
  category: string;
  status: string;
  avatar: string;
}

@Component({
  selector: 'app-suspended-student',
  standalone: true,
  imports: [CommonModule, RouterModule, Breadcrumb, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './suspended-student.html',
  styleUrl: './suspended-student.css',
  
})
export class SuspendedStudent implements OnDestroy, OnInit {
  private destroy$ = new Subject<void>();
  searchText = '';

  filterForm!: FormGroup;
  searchControl!: FormGroup;
  filters = {
    class: '',
    section: '',
    gender: '',
    status: '',
  };

  students: Student[] = [];
  studentToDelete: Student | null = null;

  constructor(private studentService: StudentService, private fb: FormBuilder) {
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
  }

  ngOnInit(): void {
    this.studentService.getSuspendedStudents()
      .pipe(takeUntil(this.destroy$))
      .subscribe(students => {
        this.students = students;
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
      });
  }

  applyFilter() {
    this.filters = this.filterForm.value;
  }

  resetFilter() {
    this.filterForm.reset({
      class: '',
      section: '',
      gender: '',
      status: '',
    });
    this.searchControl.reset({
      searchText: ''
    });
    this.filters = this.filterForm.value;
    this.searchText = '';
  }

  onRowsChange() {
    // Handled by PaginationTableComponent
  }


  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  // 🔥 Filtered list (search applied)
  get filteredStudents() {
    if (!this.searchText.trim()) {
      return this.students;
    }

    const text = this.searchText.toLowerCase();

    return this.students.filter(
      (s) =>
        s.name.toLowerCase().includes(text) ||
        s.admissionNo.toLowerCase().includes(text) ||
        s.mobile.toLowerCase().includes(text) ||
        s.category.toLowerCase().includes(text) ||
        s.class.toLowerCase().includes(text)
    );
  }

  // 🔥 Search change handler
  onSearchChange() {
    // Handled by PaginationTableComponent
  }



  showDeleteModal = false;

  openDeleteModal(student: Student) {
    this.studentToDelete = student;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.studentToDelete = null;
  }

  confirmDelete() {
    if (this.studentToDelete) {
      this.studentService.deleteSuspendedStudent(this.studentToDelete.admissionNo)
        .pipe(takeUntil(this.destroy$))
        .subscribe(() => {
          this.students = this.students.filter((s) => s.admissionNo !== this.studentToDelete!.admissionNo);
          this.closeDeleteModal();
        });
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}