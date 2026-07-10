import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { ExamService, ExamRecord } from '../../core/services/exam.service';

@Component({
  selector: 'app-exam',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './exam.html',
  styleUrl: './exam.css',
  
})
export class Exam implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';
  showAddSidebar = false;
  showEditSidebar = false;

  examForm!: FormGroup;
  exams: ExamRecord[] = [];
  selectedExam: ExamRecord | null = null;

  constructor(private examService: ExamService, private fb: FormBuilder) {
    this.initForm();
  }

  initForm() {
    this.examForm = this.fb.group({
      name: ['', Validators.required],
      date: ['', Validators.required],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.examService.getExams()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.exams = data;
      });
  }

  get filteredExams() {
    if (!this.searchText) {
      return this.exams;
    }
    const search = this.searchText.toLowerCase();
    return this.exams.filter(exam =>
      exam.name.toLowerCase().includes(search) ||
      exam.status.toLowerCase().includes(search) ||
      exam.date.toLowerCase().includes(search)
    );
  }

  openAddSidebar() {
    this.showAddSidebar = true;
    this.examForm.reset({
      name: '',
      date: '',
      startTime: '',
      endTime: '',
      status: ''
    });
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
  }

  openEditSidebar(exam: ExamRecord) {
    this.selectedExam = exam;
    const times = exam.time.split(' - ');
    this.examForm.patchValue({
      name: exam.name,
      date: exam.date,
      startTime: times[0] || '',
      endTime: times[1] || '',
      status: exam.status
    });
    this.showEditSidebar = true;
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedExam = null;
  }

  submitAddExam() {
    if (this.examForm.valid) {
      const formData = this.examForm.value;
      const newId = this.exams.length > 0 ? Math.max(...this.exams.map(e => e.id)) + 1 : 1;
      const newRecord: ExamRecord = {
        id: newId,
        name: formData.name,
        date: formData.date,
        time: `${formData.startTime} - ${formData.endTime}`,
        status: formData.status
      };
      this.examService.addExam(newRecord);
      this.closeAddSidebar();
    }
  }

  submitEditExam() {
    if (this.selectedExam && this.examForm.valid) {
      const formData = this.examForm.value;
      const updatedRecord: ExamRecord = {
        ...this.selectedExam,
        name: formData.name,
        date: formData.date,
        time: `${formData.startTime} - ${formData.endTime}`,
        status: formData.status
      };
      this.examService.updateExam(updatedRecord);
      this.closeEditSidebar();
    }
  }

  deleteExam(id: number) {
    this.examService.deleteExam(id);
  }

  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  onSearchChange() {
    // Search is handled by the getter
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}