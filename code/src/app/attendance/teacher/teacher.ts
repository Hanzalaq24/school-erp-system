import { Component, OnInit, inject } from '@angular/core';
import { Breadcrumb } from '../../layouts';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { PaginationTableComponent } from '../../shared';
import { AttendanceService, AttendanceRecord, LoggingService } from '../../core';
import { combineLatest, map, Observable, startWith } from 'rxjs';

@Component({
  selector: 'app-teacher',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './teacher.html',
  styleUrl: './teacher.css',
})
export class Teacher implements OnInit {
  private attendanceService = inject(AttendanceService);
  private fb = inject(FormBuilder);
  private logger = inject(LoggingService);

  attendanceOptions = ['Present', 'Late', 'Absent', 'Halfday', 'Holiday'];
  subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Math'];

  filterForm!: FormGroup;
  searchControl!: FormGroup;

  teacherAttendance$: Observable<AttendanceRecord[]> = this.attendanceService.getTeacherAttendance();
  filteredTeacherAttendance$!: Observable<AttendanceRecord[]>;

  constructor() {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.filterForm = this.fb.group({
      subject: [''],
      date: ['']
    });
  }

  ngOnInit() {
    const searchTextControl = this.searchControl.get('searchText');
    if (!searchTextControl) return;

    this.filteredTeacherAttendance$ = combineLatest([
      this.teacherAttendance$,
      searchTextControl.valueChanges.pipe(startWith('')),
      this.filterForm.valueChanges.pipe(startWith(this.filterForm.value))
    ]).pipe(
      map(([attendance, searchText, filters]: [AttendanceRecord[], string, any]) => {
        let filtered = attendance;
        const term = (searchText || '').toLowerCase();

        if (term) {
          filtered = filtered.filter(teacher =>
            teacher.name.toLowerCase().includes(term) ||
            (teacher.admissionNo && teacher.admissionNo.toLowerCase().includes(term)) ||
            (teacher.class && teacher.class.toLowerCase().includes(term))
          );
        }

        if (filters.subject) {
          filtered = filtered.filter(teacher => teacher.class === filters.subject);
        }

        return filtered;
      })
    );
  }

  // Filter handlers
  applyFilter() {
    this.logger.log('Applying filters:', this.filterForm.value);
  }

  resetFilter() {
    this.filterForm.reset({
      subject: '',
      date: ''
    });
    this.searchControl.reset({
      searchText: ''
    });
  }

  // Export functions
  exportPDF() {
    this.logger.log('Export PDF');
  }

  exportExcel() {
    this.logger.log('Export Excel');
  }

  // Update attendance
  updateAttendance(teacherId: number, attendance: string) {
    this.attendanceService.updateTeacherAttendance(teacherId, attendance);
  }

  // Update note
  updateNote(teacherId: number, note: string) {
    this.attendanceService.updateTeacherAttendance(teacherId, '', note);
  }

  // Save all attendance
  saveAttendance() {
    this.logger.log('Saving teacher attendance data');
    this.logger.alert('Teacher attendance saved successfully!');
  }
}