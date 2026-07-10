import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { GuardianService } from '../../core/services/guardian.service';
import { Guardian } from '../../core/models/guardian.model';

@Component({
  selector: 'app-guardian-list',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './guardian-list.html',
  styleUrl: './guardian-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GuardianList implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  guardians: Guardian[] = [];
  searchForm!: FormGroup;

  constructor(
    private guardianService: GuardianService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.searchForm = this.fb.group({
      searchText: ['']
    });
  }

  ngOnInit() {
    this.guardianService.getGuardians()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.guardians = data;
        this.cdr.markForCheck();
      });

    this.searchForm.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  get filteredGuardians(): Guardian[] {
    if (!this.searchText.trim()) {
      return this.guardians;
    }
    const search = this.searchText.toLowerCase();
    return this.guardians.filter(g =>
      g.name.toLowerCase().includes(search) ||
      g.child.toLowerCase().includes(search) ||
      g.email.toLowerCase().includes(search)
    );
  }

  onSearchChange() {}
  exportPDF() { console.log('Export PDF'); }
  exportExcel() { console.log('Export Excel'); }

  // Delete Modal Logic
  showDeleteModal = false;
  selectedGuardian: Guardian | null = null;

  openDeleteModal(guardian: Guardian) {
    this.selectedGuardian = guardian;
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedGuardian = null;
    this.cdr.markForCheck();
  }

  confirmDelete() {
    if (this.selectedGuardian) {
      this.guardianService.deleteGuardian(this.selectedGuardian.id);
      this.closeDeleteModal();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}