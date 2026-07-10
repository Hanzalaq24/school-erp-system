import { LeaveType } from '../../core/models/leave.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { LeaveService } from '../../core/services/leave.service';

@Component({
  selector: 'app-type',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './type.html',
  styleUrl: './type.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Type implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  // Leave type data
  leaveTypeData: LeaveType[] = [];

  // Sidebar and modal state
  showAddSidebar = false;
  showEditSidebar = false;
  showDeleteModal = false;

  // Selected leave type for editing/deleting
  selectedLeaveType: LeaveType | null = null;
  leaveTypeToDelete: LeaveType | null = null;

  leaveForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private leaveService: LeaveService, private fb: FormBuilder, private cdr: ChangeDetectorRef) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.leaveForm = this.fb.group({
      leaveType: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.leaveService.getLeaveTypes()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.leaveTypeData = data;
        this.cdr.markForCheck();
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  // Filtered data based on search
  get filteredLeaveTypeData(): LeaveType[] {
    if (!this.searchText) {
      return this.leaveTypeData;
    }

    const term = this.searchText.toLowerCase();
    return this.leaveTypeData.filter(type =>
      type.leaveType.toLowerCase().includes(term) ||
      type.status.toLowerCase().includes(term)
    );
  }

  // Search handler
  onSearchChange() {
    // Filtering is handled by the getter
  }

  // Export functions
  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  // Add sidebar methods
  openAddSidebar() {
    this.showAddSidebar = true;
    this.leaveForm.reset({
      leaveType: '',
      status: ''
    });
    this.cdr.markForCheck();
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
    this.cdr.markForCheck();
  }

  submitAddLeaveType() {
    if (this.leaveForm.valid) {
      const formData = this.leaveForm.value;
      const newId = this.leaveTypeData.length > 0 ? Math.max(...this.leaveTypeData.map(t => t.id)) + 1 : 1;
      const newType: LeaveType = {
        id: newId,
        leaveType: formData.leaveType,
        status: formData.status
      };
      this.leaveService.addLeaveType(newType);
      this.closeAddSidebar();
    }
  }

  // Edit sidebar methods
  openEditSidebar(leaveType: LeaveType) {
    this.selectedLeaveType = leaveType;
    this.leaveForm.patchValue({
      leaveType: leaveType.leaveType,
      status: leaveType.status
    });
    this.showEditSidebar = true;
    this.cdr.markForCheck();
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedLeaveType = null;
    this.cdr.markForCheck();
  }

  submitEditLeaveType() {
    if (this.selectedLeaveType && this.leaveForm.valid) {
      const formData = this.leaveForm.value;
      const updatedType: LeaveType = {
        id: this.selectedLeaveType.id,
        leaveType: formData.leaveType,
        status: formData.status
      };
      this.leaveService.updateLeaveType(updatedType);
      this.closeEditSidebar();
    }
  }

  // Delete modal methods
  openDeleteModal(leaveType: LeaveType) {
    this.leaveTypeToDelete = leaveType;
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.leaveTypeToDelete = null;
    this.cdr.markForCheck();
  }

  confirmDelete() {
    const leaveTypeToDelete = this.leaveTypeToDelete;
    if (leaveTypeToDelete) {
      this.leaveService.deleteLeaveType(leaveTypeToDelete.id);
      this.closeDeleteModal();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}