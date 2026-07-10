import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Breadcrumb } from '../../layouts';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared';
import { SubjectRecord } from '../../core';
import { AcademicService } from '../../core';
import { combineLatest, map, Observable, startWith } from 'rxjs';

@Component({
  selector: 'app-subjets',
  standalone: true,
  imports: [CommonModule, Breadcrumb, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './subjets.html',
  styleUrl: './subjets.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Subjets implements OnInit {
  private academicService = inject(AcademicService);
  private fb = inject(FormBuilder);

  isAddSidebarActive = false;
  isEditSidebarActive = false;
  showDeleteModal = false;

  subjects$: Observable<SubjectRecord[]> = this.academicService.getSubjects();
  filteredSubjects$!: Observable<SubjectRecord[]>;
  
  selectedSubject: SubjectRecord | null = null;

  subjectForm!: FormGroup;
  searchControl!: FormGroup;

  constructor() {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.subjectForm = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    const searchTextControl = this.searchControl.get('searchText');
    if (!searchTextControl) return;

    this.filteredSubjects$ = combineLatest([
      this.subjects$,
      searchTextControl.valueChanges.pipe(startWith(''))
    ]).pipe(
      map(([subjects, searchText]) => {
        if (!searchText) return subjects;
        const search = searchText.toLowerCase();
        return subjects.filter(s =>
          s.name.toLowerCase().includes(search) ||
          s.code.toLowerCase().includes(search) ||
          s.status.toLowerCase().includes(search)
        );
      })
    );
  }

  openAddSidebar() {
    this.isAddSidebarActive = true;
    this.subjectForm.reset({
      name: '',
      code: '',
      status: ''
    });
  }

  closeAddSidebar() {
    this.isAddSidebarActive = false;
  }

  openEditSidebar(subject: SubjectRecord) {
    this.selectedSubject = subject;
    this.subjectForm.patchValue({
      name: subject.name,
      code: subject.code,
      status: subject.status
    });
    this.isEditSidebarActive = true;
  }

  closeEditSidebar() {
    this.isEditSidebarActive = false;
    this.selectedSubject = null;
  }

  submitAddSubject(currentSubjects: SubjectRecord[]) {
    if (this.subjectForm.valid) {
      const formData = this.subjectForm.value;
      const newId = currentSubjects.length > 0 ? Math.max(...currentSubjects.map(s => s.id)) + 1 : 1;
      const newRecord: SubjectRecord = {
        id: newId,
        sl: (currentSubjects.length + 1).toString().padStart(2, '0'),
        name: formData.name,
        code: formData.code,
        status: formData.status
      };
      this.academicService.addSubject(newRecord);
      this.closeAddSidebar();
    }
  }

  submitEditSubject() {
    if (this.selectedSubject && this.subjectForm.valid) {
      const formData = this.subjectForm.value;
      const updatedRecord: SubjectRecord = {
        ...this.selectedSubject,
        name: formData.name,
        code: formData.code,
        status: formData.status
      };
      this.academicService.updateSubject(updatedRecord);
      this.closeEditSidebar();
    }
  }

  openDeleteModal(subject: SubjectRecord) {
    this.selectedSubject = subject;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedSubject = null;
  }

  confirmDelete() {
    if (this.selectedSubject) {
      this.academicService.deleteSubject(this.selectedSubject.id);
      this.closeDeleteModal();
    }
  }
}