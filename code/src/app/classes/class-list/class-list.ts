import { ClassRecord } from '../../core/models/classes.model';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { combineLatest, Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { AcademicService } from '../../core/services/academic.service';
import { LoggingService } from '../../core/services/logging.service';

@Component({
  selector: 'app-class-list',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './class-list.html',
  styleUrl: './class-list.css',
})
export class ClassList implements OnDestroy, OnInit {
  private loggingService = inject(LoggingService);
  private academicService = inject(AcademicService);
  private fb = inject(FormBuilder);
  
  classes$: Observable<ClassRecord[]> = this.academicService.getClasses();
  filteredClasses$!: Observable<ClassRecord[]>;
  searchText = '';
  showAddSidebar = false;
  showEditSidebar = false;
  showDeleteModal = false;
  selectedClass: ClassRecord | null = null;

  classForm!: FormGroup;
  searchControl!: FormGroup;

  classes: ClassRecord[] = [];

  constructor() {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.classForm = this.fb.group({
      name: ['', Validators.required],
      section: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  onSearchChange() {
    // Handled by PaginationTableComponent via change detection
  }

  ngOnInit() {
    this.filteredClasses$ = combineLatest([
      this.classes$,
      this.searchControl.get('searchText')!.valueChanges.pipe(startWith(''))
    ]).pipe(
      map(([classes, searchText]) => {
        this.classes = classes;
        if (!searchText.trim()) return classes;
        const search = searchText.toLowerCase();
        return classes.filter(item =>
          item.name.toLowerCase().includes(search) ||
          item.section.toLowerCase().includes(search) ||
          item.status.toLowerCase().includes(search)
        );
      })
    );
  }

  exportPDF() {
    this.loggingService.log('Export PDF');
  }

  exportExcel() {
    this.loggingService.log('Export Excel');
  }

  toggleAddSidebar(show: boolean) {
    this.showAddSidebar = show;
    if (show) {
      this.classForm.reset({
        name: '',
        section: '',
        status: ''
      });
    }
  }

  toggleEditSidebar(show: boolean, item: ClassRecord | null = null) {
    this.selectedClass = item;
    if (show && item) {
      this.classForm.patchValue({
        name: item.name,
        section: item.section,
        status: item.status
      });
    }
    this.showEditSidebar = show;
  }

  openDeleteModal(item: ClassRecord) {
    this.selectedClass = item;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedClass = null;
  }

  submitAddClass() {
    if (this.classForm.valid) {
      const formData = this.classForm.value;
      const newId = (this.classes.length + 1).toString().padStart(2, '0');
      const newRecord: ClassRecord = {
        id: newId,
        name: formData.name,
        section: formData.section,
        status: formData.status
      };
      this.academicService.addClass(newRecord);
      this.toggleAddSidebar(false);
    }
  }

  submitEditClass() {
    if (this.selectedClass && this.classForm.valid) {
      const formData = this.classForm.value;
      const updatedRecord: ClassRecord = {
        ...this.selectedClass,
        name: formData.name,
        section: formData.section,
        status: formData.status
      };
      this.academicService.updateClass(updatedRecord);
      this.toggleEditSidebar(false);
    }
  }

  confirmDelete() {
    if (this.selectedClass) {
      this.academicService.deleteClass(this.selectedClass.id);
      this.closeDeleteModal();
    }
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}