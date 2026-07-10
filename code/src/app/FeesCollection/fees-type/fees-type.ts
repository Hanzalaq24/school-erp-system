import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { combineLatest, Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { FeeType } from '../../core/models/fees.model';
import { FeesService } from '../../core/services/fees.service';
import { CommonModule } from '@angular/common';
import { LoggingService } from '../../core/services/logging.service';

@Component({
  selector: 'app-fees-type',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './fees-type.html',
  styleUrl: './fees-type.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeesType implements OnInit, OnDestroy {
  private loggingService = inject(LoggingService);
  private feesService = inject(FeesService);
  private fb = inject(FormBuilder);
  
  feesTypeData$: Observable<FeeType[]> = this.feesService.getFeesTypeData();
  filteredFeesTypeData$!: Observable<FeeType[]>;
  searchText = '';

  feesTypeData: FeeType[] = [];

  feesTypeForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private cdr: ChangeDetectorRef) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.feesTypeForm = this.fb.group({
      name: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.filteredFeesTypeData$ = combineLatest([
      this.feesTypeData$,
      this.searchControl.get('searchText')!.valueChanges.pipe(startWith(''))
    ]).pipe(
      map(([data, searchText]) => {
        this.feesTypeData = data;
        if (!searchText) return data;
        const term = searchText.toLowerCase();
        return data.filter(item =>
          item.name.toLowerCase().includes(term) ||
          item.status.toLowerCase().includes(term)
        );
      })
    );
  }

  // Search handler
  onSearchChange() {
    // Filtering is handled by the getter
  }

  // Export functions
  exportPDF() {
    this.loggingService.log('Export PDF');
  }

  exportExcel() {
    this.loggingService.log('Export Excel');
  }

  // Add Sidebar Logic
  showAddSidebar = false;

  openAddSidebar() {
    this.showAddSidebar = true;
    this.feesTypeForm.reset({
      name: '',
      status: ''
    });
    this.cdr.markForCheck();
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
    this.cdr.markForCheck();
  }

  // Edit Sidebar Logic
  showEditSidebar = false;
  selectedFeesType: FeeType | null = null;

  openEditSidebar(feesType: FeeType) {
    this.selectedFeesType = { ...feesType };
    this.feesTypeForm.patchValue({
      name: feesType.name,
      status: feesType.status
    });
    this.showEditSidebar = true;
    this.cdr.markForCheck();
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedFeesType = null;
    this.cdr.markForCheck();
  }

  // Delete Modal Logic
  showDeleteModal = false;
  feesTypeToDelete: FeeType | null = null;

  openDeleteModal(feesType: FeeType) {
    this.feesTypeToDelete = feesType;
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.feesTypeToDelete = null;
    this.cdr.markForCheck();
  }

  confirmDelete() {
    if (this.feesTypeToDelete) {
      this.feesService.deleteFeesType(this.feesTypeToDelete.id);
      this.closeDeleteModal();
    }
  }

  // Form submission handlers
  submitAddFeesType() {
    if (this.feesTypeForm.valid) {
      const formData = this.feesTypeForm.value;
      const newId = this.feesTypeData.length > 0 ? Math.max(...this.feesTypeData.map(f => f.id)) + 1 : 1;
      const newType: FeeType = {
        id: newId,
        name: formData.name,
        status: formData.status
      };
      this.feesService.addFeesType(newType);
      this.closeAddSidebar();
    }
  }

  submitEditFeesType() {
    if (this.selectedFeesType && this.feesTypeForm.valid) {
      const formData = this.feesTypeForm.value;
      const updatedType: FeeType = {
        ...this.selectedFeesType,
        name: formData.name,
        status: formData.status
      };
      this.feesService.updateFeesType(updatedType);
      this.closeEditSidebar();
    }
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}