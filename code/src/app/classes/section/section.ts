import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { combineLatest, Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { SectionRecord } from '../../core/models/classes.model';
import { AcademicService } from '../../core/services/academic.service';
import { CommonModule } from '@angular/common';
import { LoggingService } from '../../core/services/logging.service';

@Component({
  selector: 'app-section',
  standalone: true,
  imports: [CommonModule, Breadcrumb, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './section.html',
  styleUrl: './section.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Section implements OnDestroy, OnInit {
  private loggingService = inject(LoggingService);
  private academicService = inject(AcademicService);
  private fb = inject(FormBuilder);
  public Math = Math;

  isAddSidebarActive = false;
  isEditSidebarActive = false;

  sections: SectionRecord[] = [];
  sections$: Observable<SectionRecord[]> = this.academicService.getSections();
  filteredSections$!: Observable<SectionRecord[]>;

  selectedSection: SectionRecord | null = null;

  sectionForm!: FormGroup;
  searchControl!: FormGroup;
  searchText: string = '';

  constructor(private cdr: ChangeDetectorRef) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.sectionForm = this.fb.group({
      name: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.filteredSections$ = combineLatest([
      this.sections$,
      this.searchControl.get('searchText')!.valueChanges.pipe(startWith(''))
    ]).pipe(
      map(([sections, searchText]) => {
        this.sections = sections; // Keep a local copy for ID generation if needed, though better handled in service
        if (!searchText) return sections;
        const search = searchText.toLowerCase();
        return sections.filter(s =>
          s.name.toLowerCase().includes(search) ||
          s.status.toLowerCase().includes(search)
        );
      })
    );
  }

  onSearchChange() {
    // Handled by PaginationTableComponent
  }

  exportPDF() {
    this.loggingService.log('Export PDF');
  }

  exportExcel() {
    this.loggingService.log('Export Excel');
  }

  openAddSidebar() {
    this.isAddSidebarActive = true;
    this.sectionForm.reset({
      name: '',
      status: ''
    });
    this.cdr.markForCheck();
  }

  closeAddSidebar() {
    this.isAddSidebarActive = false;
    this.cdr.markForCheck();
  }

  openEditSidebar(section: SectionRecord) {
    this.selectedSection = section;
    this.sectionForm.patchValue({
      name: section.name,
      status: section.status
    });
    this.isEditSidebarActive = true;
    this.cdr.markForCheck();
  }

  closeEditSidebar() {
    this.isEditSidebarActive = false;
    this.selectedSection = null;
    this.cdr.markForCheck();
  }

  submitAddSection() {
    if (this.sectionForm.valid) {
      const formData = this.sectionForm.value;
      const newId = this.sections.length > 0 ? Math.max(...this.sections.map(s => s.id)) + 1 : 1;
      const newRecord: SectionRecord = {
        id: newId,
        sl: (this.sections.length + 1).toString().padStart(2, '0'),
        name: formData.name,
        status: formData.status
      };
      this.academicService.addSection(newRecord);
      this.closeAddSidebar();
    }
  }

  submitEditSection() {
    if (this.selectedSection && this.sectionForm.valid) {
      const formData = this.sectionForm.value;
      const updatedRecord: SectionRecord = {
        ...this.selectedSection,
        name: formData.name,
        status: formData.status
      };
      this.academicService.updateSection(updatedRecord);
      this.closeEditSidebar();
    }
  }

  confirmDelete() {
    if (this.selectedSection) {
      this.academicService.deleteSection(this.selectedSection.id);
      this.closeDeleteModal();
    }
  }

  // Logic to handle modal closing
  showDeleteModal = false;
  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedSection = null;
    this.cdr.markForCheck();
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}