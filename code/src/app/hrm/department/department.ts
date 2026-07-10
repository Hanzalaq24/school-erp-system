import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, ViewEncapsulation, OnDestroy, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { DepartmentData as DepartmentRecord } from '../../core/models/hrm.model';
import { HrmService } from '../../core/services/hrm.service';

@Component({
  selector: 'app-department',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './department.html',
  styleUrl: './department.css',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Department implements OnDestroy, OnInit {
  private destroy$ = new Subject<void>();
  searchText: string = '';
  activeAddSidebar: boolean = false;
  activeEditSidebar: boolean = false;

  departments: DepartmentRecord[] = [];
  selectedDepartment: DepartmentRecord | null = null;

  departmentForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private hrmService: HrmService, private fb: FormBuilder, private cdr: ChangeDetectorRef) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.departmentForm = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    this.hrmService.getDepartments()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.departments = data;
        this.cdr.markForCheck();
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  get filteredDepartments() {
    if (!this.searchText) {
      return this.departments;
    }
    const term = this.searchText.toLowerCase();
    return this.departments.filter(d =>
      d.name.toLowerCase().includes(term) ||
      (d.description && d.description.toLowerCase().includes(term))
    );
  }

  // Sidebar Logic
  openAddSidebar() {
    this.activeAddSidebar = true;
    this.activeEditSidebar = false;
    this.departmentForm.reset({
      name: '',
      description: ''
    });
    this.cdr.markForCheck();
  }

  openEditSidebar(department: DepartmentRecord) {
    this.selectedDepartment = department;
    this.departmentForm.patchValue({
      name: department.name,
      description: department.description
    });
    this.activeEditSidebar = true;
    this.activeAddSidebar = false;
    this.cdr.markForCheck();
  }

  closeSidebar() {
    this.activeAddSidebar = false;
    this.activeEditSidebar = false;
    this.selectedDepartment = null;
    this.cdr.markForCheck();
  }

  submitAddDepartment() {
    if (this.departmentForm.valid) {
      const formData = this.departmentForm.value;
      const newId = this.departments.length > 0 ? (Math.max(...this.departments.map(d => Number(d.id))) + 1).toString() : '1';
      const newRecord: DepartmentRecord = {
        id: newId,
        sl: (this.departments.length + 1).toString().padStart(2, '0'),
        name: formData.name,
        description: formData.description || ''
      };
      this.hrmService.addDepartment(newRecord);
      this.closeSidebar();
    }
  }

  submitEditDepartment() {
    if (this.selectedDepartment && this.departmentForm.valid) {
      const formData = this.departmentForm.value;
      const updatedRecord: DepartmentRecord = {
        ...this.selectedDepartment,
        name: formData.name,
        description: formData.description || ''
      };
      this.hrmService.updateDepartment(updatedRecord);
      this.closeSidebar();
    }
  }

  toggleSelectAll(event: Event, paginatedData: any[]) {
    const target = event.target as HTMLInputElement;
    if (target) {
      const isChecked = target.checked;
      paginatedData.forEach(item => item.selected = isChecked);
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}