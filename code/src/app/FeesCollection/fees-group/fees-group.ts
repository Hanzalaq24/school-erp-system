import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { FeeGroup } from '../../core/models/fees.model';
import { FeesService } from '../../core/services/fees.service';

@Component({
  selector: 'app-fees-group',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './fees-group.html',
  styleUrl: './fees-group.css',
  
})
export class FeesGroup implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  feesGroupData: FeeGroup[] = [];

  // Available fees types for dropdown
  availableFeesTypes = [
    'May month fees',
    'Admission fees',
    'Exam fees',
    'April month fees',
    'March month fees',
    'February month fees',
  ];

  feesGroupForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private feesService: FeesService, private fb: FormBuilder) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.feesGroupForm = this.fb.group({
      groupName: ['', Validators.required],
      feesType: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.feesService.getFeesGroupData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.feesGroupData = data;
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
      });
  }

  // Filtered data based on search
  get filteredFeesGroupData(): FeeGroup[] {
    if (!this.searchText) {
      return this.feesGroupData;
    }
    const term = this.searchText.toLowerCase();
    return this.feesGroupData.filter(item =>
      item.groupName.toLowerCase().includes(term) ||
      item.feesType.toLowerCase().includes(term) ||
      item.status.toLowerCase().includes(term)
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

  // Add Sidebar Logic
  showAddSidebar = false;

  openAddSidebar() {
    this.showAddSidebar = true;
    this.feesGroupForm.reset({
      groupName: '',
      feesType: '',
      status: ''
    });
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
  }

  // Edit Sidebar Logic
  showEditSidebar = false;
  selectedFeesGroup: FeeGroup | null = null;

  openEditSidebar(feesGroup: FeeGroup) {
    this.selectedFeesGroup = { ...feesGroup };
    this.feesGroupForm.patchValue({
      groupName: feesGroup.groupName,
      feesType: feesGroup.feesType,
      status: feesGroup.status
    });
    this.showEditSidebar = true;
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedFeesGroup = null;
  }

  // Delete Modal Logic
  showDeleteModal = false;
  feesGroupToDelete: FeeGroup | null = null;

  openDeleteModal(feesGroup: FeeGroup) {
    this.feesGroupToDelete = feesGroup;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.feesGroupToDelete = null;
  }

  confirmDelete() {
    if (this.feesGroupToDelete) {
      this.feesService.deleteFeesGroup(this.feesGroupToDelete.id);
      this.closeDeleteModal();
    }
  }

  // Form submission handlers
  submitAddFeesGroup() {
    if (this.feesGroupForm.valid) {
      const formData = this.feesGroupForm.value;
      const newId = this.feesGroupData.length > 0 ? Math.max(...this.feesGroupData.map(f => f.id)) + 1 : 1;
      const newFeesGroup: FeeGroup = {
        id: newId,
        groupName: formData.groupName,
        feesType: formData.feesType,
        status: formData.status
      };
      this.feesService.addFeesGroup(newFeesGroup);
      this.closeAddSidebar();
    }
  }

  submitEditFeesGroup() {
    if (this.selectedFeesGroup && this.feesGroupForm.valid) {
      const formData = this.feesGroupForm.value;
      const updatedGroup: FeeGroup = {
        ...this.selectedFeesGroup,
        groupName: formData.groupName,
        feesType: formData.feesType,
        status: formData.status
      };
      this.feesService.updateFeesGroup(updatedGroup);
      this.closeEditSidebar();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}