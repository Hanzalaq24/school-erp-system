import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { FeeDiscount } from '../../core/models/fees.model';
import { FeesService } from '../../core/services/fees.service';

@Component({
  selector: 'app-fees-discount',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './fees-discount.html',
  styleUrl: './fees-discount.css',
  
})
export class FeesDiscount implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  feesDiscountData: FeeDiscount[] = [];

  // Available discount types
  discountTypes: ('Percentage' | 'Fixed')[] = ['Percentage', 'Fixed'];

  discountForm!: FormGroup;
  searchControl!: FormGroup;

  constructor(private feesService: FeesService, private fb: FormBuilder) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.discountForm = this.fb.group({
      groupName: ['', Validators.required],
      discountType: ['', Validators.required],
      discountValue: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.feesService.getFeesDiscountData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.feesDiscountData = data;
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
      });
  }

  // Filtered data based on search
  get filteredFeesDiscountData(): FeeDiscount[] {
    if (!this.searchText) {
      return this.feesDiscountData;
    }
    const term = this.searchText.toLowerCase();
    return this.feesDiscountData.filter(item =>
      item.groupName.toLowerCase().includes(term) ||
      item.discountType.toLowerCase().includes(term) ||
      item.discountValue.toLowerCase().includes(term) ||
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

  // Export functions
  exportExcel() {
    console.log('Export Excel');
  }

  // Add Sidebar Logic
  showAddSidebar = false;

  openAddSidebar() {
    this.showAddSidebar = true;
    this.discountForm.reset({
      groupName: '',
      discountType: '',
      discountValue: '',
      status: ''
    });
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
  }

  // Edit Sidebar Logic
  showEditSidebar = false;
  selectedDiscount: FeeDiscount | null = null;

  openEditSidebar(discount: FeeDiscount) {
    this.selectedDiscount = { ...discount };
    this.discountForm.patchValue({
      groupName: discount.groupName,
      discountType: discount.discountType,
      discountValue: discount.discountValue,
      status: discount.status
    });
    this.showEditSidebar = true;
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedDiscount = null;
  }

  // Delete Modal Logic
  showDeleteModal = false;
  discountToDelete: FeeDiscount | null = null;

  openDeleteModal(discount: FeeDiscount) {
    this.discountToDelete = discount;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.discountToDelete = null;
  }

  confirmDelete() {
    if (this.discountToDelete) {
      this.feesService.deleteFeesDiscount(this.discountToDelete.id);
      this.closeDeleteModal();
    }
  }

  // Form submission handlers
  submitAddDiscount() {
    if (this.discountForm.valid) {
      const formData = this.discountForm.value;
      const newId = this.feesDiscountData.length > 0 ? Math.max(...this.feesDiscountData.map(d => d.id)) + 1 : 1;
      const newDiscount: FeeDiscount = {
        id: newId,
        groupName: formData.groupName,
        discountType: formData.discountType,
        discountValue: formData.discountValue,
        status: formData.status
      };
      this.feesService.addFeesDiscount(newDiscount);
      this.closeAddSidebar();
    }
  }

  submitEditDiscount() {
    if (this.selectedDiscount && this.discountForm.valid) {
      const formData = this.discountForm.value;
      const updatedDiscount: FeeDiscount = {
        ...this.selectedDiscount,
        groupName: formData.groupName,
        discountType: formData.discountType,
        discountValue: formData.discountValue,
        status: formData.status
      };
      this.feesService.updateFeesDiscount(updatedDiscount);
      this.closeEditSidebar();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}