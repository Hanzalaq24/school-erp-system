import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { ExamService, ExamResultRecord } from '../../core/services/exam.service';

@Component({
  selector: 'app-exam-result',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './exam-result.html',
  styleUrl: './exam-result.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExamResult implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  examResults: ExamResultRecord[] = [];
  searchForm!: FormGroup;

  constructor(
    private examService: ExamService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.searchForm = this.fb.group({
      searchText: ['']
    });
  }

  ngOnInit() {
    this.examService.getExamResults()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.examResults = data;
        this.cdr.markForCheck();
      });

    this.searchForm.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  get filteredExamResults() {
    if (!this.searchText) {
      return this.examResults;
    }
    const search = this.searchText.toLowerCase();
    return this.examResults.filter(item =>
      item.name.toLowerCase().includes(search) ||
      item.admissionNo.toLowerCase().includes(search) ||
      item.class.toLowerCase().includes(search) ||
      item.exam.toLowerCase().includes(search)
    );
  }

  exportPDF() { console.log('Export PDF'); }
  exportExcel() { console.log('Export Excel'); }
  onSearchChange() {}

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}