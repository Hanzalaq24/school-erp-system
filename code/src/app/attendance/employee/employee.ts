import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { Breadcrumb } from '../../layouts';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { PaginationTableComponent } from '../../shared';
import { AttendanceService, AttendanceRecord, LoggingService } from '../../core';
import { combineLatest, map, Observable, startWith } from 'rxjs';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Employee implements OnInit {
  private attendanceService = inject(AttendanceService);
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);
  private logger = inject(LoggingService);

  attendanceOptions = ['Present', 'Late', 'Absent', 'Halfday', 'Holiday'];
  departments = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Math'];
  designations = ['Principal', 'Senior Teacher', 'Subject Teacher', 'Assistant Teacher', 'Pre-Primary Teacher', 'Librarian', 'Lab Assistant'];

  filterForm!: FormGroup;
  searchControl!: FormGroup;

  employeeAttendance$: Observable<AttendanceRecord[]> = this.attendanceService.getStaffAttendance();
  filteredEmployeeAttendance$!: Observable<AttendanceRecord[]>;

  constructor() {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.filterForm = this.fb.group({
      department: [''],
      designation: [''],
      date: ['']
    });
  }

  ngOnInit() {
    const searchVal = this.searchControl.get('searchText')!.valueChanges.pipe(startWith(''));
    const filterVal = this.filterForm.valueChanges.pipe(startWith(this.filterForm.value));

    this.filteredEmployeeAttendance$ = combineLatest([
      this.employeeAttendance$,
      searchVal,
      filterVal
    ]).pipe(
      map(([attendance, searchText, filters]: [AttendanceRecord[], string, any]) => {
        let filtered = attendance;
        const term = (searchText || '').toLowerCase();

        if (term) {
          filtered = filtered.filter(employee =>
            employee.name.toLowerCase().includes(term) ||
            (employee.staffId && employee.staffId.toLowerCase().includes(term)) ||
            (employee.designation && employee.designation.toLowerCase().includes(term))
          );
        }

        if (filters.designation) {
          filtered = filtered.filter(employee => employee.designation === filters.designation);
        }

        return filtered;
      })
    );
  }

  // Filter handlers
  applyFilter() {
    this.logger.log('Applying filters:', this.filterForm.value);
    this.cdr.markForCheck();
  }

  resetFilter() {
    this.filterForm.reset({
      department: '',
      designation: '',
      date: ''
    });
    this.searchControl.reset({
      searchText: ''
    });
    this.cdr.markForCheck();
  }

  // Export functions
  exportPDF() {
    this.logger.log('Export PDF');
  }

  exportExcel() {
    this.logger.log('Export Excel');
  }

  // Update attendance
  updateAttendance(employeeId: number, attendance: string) {
    this.attendanceService.updateStaffAttendance(employeeId, attendance);
  }

  // Update note
  updateNote(employeeId: number, note: string) {
    this.attendanceService.updateStaffAttendance(employeeId, '', note);
  }

  // Save all attendance
  saveAttendance() {
    this.logger.log('Saving employee attendance data');
    this.logger.alert('Employee attendance saved successfully!');
  }
}