import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { combineLatest, Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { Breadcrumb } from '../../layouts';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { PaginationTableComponent } from '../../shared';
import { AttendanceService, AttendanceRecord, LoggingService } from '../../core';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './student.html',
  styleUrl: './student.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Student implements OnInit {
  private loggingService = inject(LoggingService);
  private attendanceService = inject(AttendanceService);
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);
  
  attendance$: Observable<AttendanceRecord[]> = this.attendanceService.getStudentAttendance();
  filteredAttendance$!: Observable<AttendanceRecord[]>;

  studentAttendanceData: AttendanceRecord[] = [];
  attendanceOptions = ['Present', 'Late', 'Absent', 'Halfday', 'Holiday'];

  filterForm!: FormGroup;
  searchControl!: FormGroup;

  constructor() {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.filterForm = this.fb.group({
      class: [''],
      section: [''],
      date: ['']
    });
  }

  ngOnInit() {
    const searchTextControl = this.searchControl.get('searchText');
    if (!searchTextControl) return;

    this.filteredAttendance$ = combineLatest([
      this.attendance$,
      searchTextControl.valueChanges.pipe(startWith('')),
      this.filterForm.valueChanges.pipe(startWith(this.filterForm.value))
    ]).pipe(
      map(([data, searchText, filters]) => {
        this.studentAttendanceData = data;
        let filtered = data;

        if (searchText) {
          const term = searchText.toLowerCase();
          filtered = filtered.filter(student =>
            student.name.toLowerCase().includes(term) ||
            (student.admissionNo && student.admissionNo.toLowerCase().includes(term)) ||
            (student.class && student.class.toLowerCase().includes(term)) ||
            (student.rollNo && student.rollNo.toString().toLowerCase().includes(term))
          );
        }

        if (filters.class) {
          filtered = filtered.filter(student => student.class && student.class.includes(filters.class));
        }

        if (filters.section) {
          filtered = filtered.filter(student => student.class && student.class.includes(`(${filters.section})`));
        }

        return filtered;
      })
    );
  }

  onSearchChange() {
    // Handled by Reactive Form
  }

  // Filter handlers
  applyFilter() {
    this.loggingService.log('Applying filters:', this.filterForm.value);
    this.cdr.markForCheck();
  }

  resetFilter() {
    this.filterForm.reset({
      class: '',
      section: '',
      date: ''
    });
    this.searchControl.reset({
      searchText: ''
    });
    this.cdr.markForCheck();
  }

  // Export functions
  exportPDF() {
    this.loggingService.log('Export PDF');
  }

  exportExcel() {
    this.loggingService.log('Export Excel');
  }

  // Update attendance
  updateAttendance(studentId: number, attendance: string) {
    this.attendanceService.updateStudentAttendance(studentId, attendance);
  }

  // Update note
  updateNote(studentId: number, note: string) {
    this.attendanceService.updateStudentAttendance(studentId, '', note);
  }

  // Save all attendance
  saveAttendance() {
    this.loggingService.log('Saving attendance data:', this.studentAttendanceData);
    this.loggingService.alert('Attendance saved successfully!');
  }
}