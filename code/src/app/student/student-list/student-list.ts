import { Student } from '../../core/models/student.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { StudentService } from '../../core/services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterModule, Breadcrumb, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',

})
export class StudentList implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  public Math = Math;
  searchText = '';

  // rowsPerPage now handled by table component (or passed in)


  filterForm!: FormGroup;
  searchControl!: FormGroup;
  filters = {
    class: '',
    section: '',
    gender: '',
    status: '',
  };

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
    this.studentService.getStudents()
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
    // handled by table component locally or via two-way binding if needed
  }

  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  students: Student[] = [];

  // 🔥 Filtered list (search applied)
  get filteredStudents(): Student[] {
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

  // Search change handler
  onSearchChange() {
    // Handled by PaginationTableComponent
  }


  showDeleteModal = false;
  selectedStudent: Student | null = null;

  openDeleteModal(student: Student) {
    this.selectedStudent = student;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedStudent = null;
  }

  confirmDelete() {
    if (!this.selectedStudent) return;
    this.studentService.deleteStudent(this.selectedStudent.admissionNo);
    this.closeDeleteModal();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}