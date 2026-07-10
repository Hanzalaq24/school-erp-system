import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, ViewEncapsulation, OnDestroy, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { DesignationData as DesignationRecord } from '../../core/models/hrm.model';
import { HrmService } from '../../core/services/hrm.service';

@Component({
  selector: 'app-designation',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './designation.html',
  styleUrl: './designation.css',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Designation implements OnDestroy, OnInit {
  private destroy$ = new Subject<void>();
  searchText: string = '';
  activeAddSidebar: boolean = false;
  activeEditSidebar: boolean = false;

  designations: DesignationRecord[] = [];
  selectedDesignation: DesignationRecord | null = null;

  designationForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private hrmService: HrmService, private fb: FormBuilder, private cdr: ChangeDetectorRef) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.designationForm = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    this.hrmService.getDesignations()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.designations = data;
        this.cdr.markForCheck();
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  get filteredDesignations() {
    if (!this.searchText) {
      return this.designations;
    }
    const term = this.searchText.toLowerCase();
    return this.designations.filter(d =>
      d.name.toLowerCase().includes(term) ||
      (d.description && d.description.toLowerCase().includes(term))
    );
  }

  // Sidebar Logic
  openAddSidebar() {
    this.activeAddSidebar = true;
    this.activeEditSidebar = false;
    this.designationForm.reset({
      name: '',
      description: ''
    });
    this.cdr.markForCheck();
  }

  openEditSidebar(designation: DesignationRecord) {
    this.selectedDesignation = designation;
    this.designationForm.patchValue({
      name: designation.name,
      description: designation.description
    });
    this.activeEditSidebar = true;
    this.activeAddSidebar = false;
    this.cdr.markForCheck();
  }

  closeSidebar() {
    this.activeAddSidebar = false;
    this.activeEditSidebar = false;
    this.selectedDesignation = null;
    this.cdr.markForCheck();
  }

  submitAddDesignation() {
    if (this.designationForm.valid) {
      const formData = this.designationForm.value;
      const newId = this.designations.length > 0 ? (Math.max(...this.designations.map(d => Number(d.id))) + 1).toString() : '1';
      const newRecord: DesignationRecord = {
        id: newId,
        sl: (this.designations.length + 1).toString().padStart(2, '0'),
        name: formData.name,
        description: formData.description || ''
      };
      this.hrmService.addDesignation(newRecord);
      this.closeSidebar();
    }
  }

  submitEditDesignation() {
    if (this.selectedDesignation && this.designationForm.valid) {
      const formData = this.designationForm.value;
      const updatedRecord: DesignationRecord = {
        ...this.selectedDesignation,
        name: formData.name,
        description: formData.description || ''
      };
      this.hrmService.updateDesignation(updatedRecord);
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