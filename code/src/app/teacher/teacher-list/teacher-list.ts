import { Teacher } from '../../core/models/teacher.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';

@Component({
  selector: 'app-teacher-list',
  standalone: true,
  imports: [Breadcrumb, RouterLink, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './teacher-list.html',
  styleUrls: ['./teacher-list.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeacherList implements OnInit, OnDestroy {
  filterForm!: FormGroup;
  searchControl!: FormGroup;
  private destroy$ = new Subject<void>();
  searchText = '';
  filters = {
    subject: '',
    status: '',
  };

  constructor(private fb: FormBuilder, private cdr: ChangeDetectorRef) {
    this.initForms();
  }

  initForms() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.filterForm = this.fb.group({
      subject: [''],
      status: ['']
    });
  }

  ngOnInit() {
    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  teachers: Teacher[] = [
    {
      id: 'AD52365',
      name: 'Marvin McKinney',
      image: 'assets/images/thumbs/teacher-avatar-img1.png',
      subject: 'Mathematics',
      class: '1 (A), 2(A), 3(A)',
      email: 'chinthaka@hotmail.com',
      phone: '209.555.0104',
      joinDate: '05 May 2012',
      status: 'Active'
    },
    {
      id: 'AD52366',
      name: 'Ralph Edwards',
      image: 'assets/images/thumbs/teacher-avatar-img2.png',
      subject: 'Physics',
      class: '9 (A), 10 (B)',
      email: 'mobileip@mac.com',
      phone: '209.555.0104',
      joinDate: '05 May 2012',
      status: 'Inactive'
    },
    {
      id: 'AD52367',
      name: 'Courtney Henry',
      image: 'assets/images/thumbs/teacher-avatar-img3.png',
      subject: 'Biology',
      class: '6 (A), 7 (B)',
      email: 'courtney@edu.com',
      phone: '209.555.0134',
      joinDate: '18 Jan 2014',
      status: 'Active'
    },
    {
      id: 'AD52368',
      name: 'Eleanor Pena',
      image: 'assets/images/thumbs/teacher-avatar-img4.png',
      subject: 'Chemistry',
      class: '8 (B), 9 (A)',
      email: 'eleanor.pena@school.org',
      phone: '209.555.0189',
      joinDate: '22 Aug 2016',
      status: 'Inactive'
    },
    {
      id: 'AD52369',
      name: 'Cody Fisher',
      image: 'assets/images/thumbs/teacher-avatar-img5.png',
      subject: 'English',
      class: '5 (A), 6 (A)',
      email: 'cody.fisher@school.com',
      phone: '209.555.0192',
      joinDate: '14 Mar 2015',
      status: 'Active'
    },
    {
      id: 'AD52370',
      name: 'Devon Lane',
      image: 'assets/images/thumbs/teacher-avatar-img6.png',
      subject: 'Geography',
      class: '7 (C), 8 (A)',
      email: 'devon@edu.org',
      phone: '209.555.0119',
      joinDate: '09 Jul 2018',
      status: 'Active'
    },
    {
      id: 'AD52371',
      name: 'Bessie Cooper',
      image: 'assets/images/thumbs/teacher-avatar-img7.png',
      subject: 'History',
      class: '9 (B), 10 (A)',
      email: 'bessie.cooper@school.org',
      phone: '209.555.0156',
      joinDate: '23 Feb 2013',
      status: 'Inactive'
    },
    {
      id: 'AD52372',
      name: 'Arlene McCoy',
      image: 'assets/images/thumbs/teacher-avatar-img8.png',
      subject: 'Economics',
      class: '11 (B), 12 (A)',
      email: 'arlene.mccoy@edu.org',
      phone: '209.555.0172',
      joinDate: '16 Oct 2019',
      status: 'Active'
    },
    {
      id: 'AD52373',
      name: 'Annette Black',
      image: 'assets/images/thumbs/teacher-avatar-img9.png',
      subject: 'ICT',
      class: '8 (A), 9 (B)',
      email: 'annette@school.edu',
      phone: '209.555.0195',
      joinDate: '05 May 2020',
      status: 'Active'
    },
    {
      id: 'AD52374',
      name: 'Guy Hawkins',
      image: 'assets/images/thumbs/teacher-avatar-img2.png',
      subject: 'Accounting',
      class: '10 (A), 11 (A)',
      email: 'guy.hawkins@edu.com',
      phone: '209.555.0184',
      joinDate: '11 Dec 2017',
      status: 'Inactive'
    },
    {
      id: 'AD52375',
      name: 'Theresa Webb',
      image: 'assets/images/thumbs/teacher-avatar-img9.png',
      subject: 'Computer Science',
      class: '11 (B), 12 (A)',
      email: 'theresa.webb@school.edu',
      phone: '209.555.0217',
      joinDate: '29 Mar 2019',
      status: 'Active'
    },
    {
      id: 'AD52376',
      name: 'Kathryn Murphy',
      image: 'assets/images/thumbs/teacher-avatar-img6.png',
      subject: 'Environmental Science',
      class: '9 (A), 10 (B)',
      email: 'kathryn.murphy@college.edu',
      phone: '209.555.0259',
      joinDate: '03 Feb 2020',
      status: 'Inactive'
    }
  ];

  get filteredTeachers(): Teacher[] {
    let filtered = this.teachers;

    // 1. Text Search
    if (this.searchText.trim()) {
      const search = this.searchText.toLowerCase();
      filtered = filtered.filter(t =>
        t.name.toLowerCase().includes(search) ||
        t.subject.toLowerCase().includes(search) ||
        t.email.toLowerCase().includes(search)
      );
    }

    // 2. Subject Filter
    if (this.filters.subject) {
      filtered = filtered.filter(t => t.subject === this.filters.subject);
    }

    // 3. Status Filter
    if (this.filters.status) {
      filtered = filtered.filter(t => t.status === this.filters.status);
    }

    return filtered;
  }

  onSearchChange() {
    // Handled by PaginationTableComponent
  }

  applyFilter() {
    this.filters = this.filterForm.value;
    this.cdr.markForCheck();
  }

  resetFilter() {
    this.filterForm.reset({
      subject: '',
      status: ''
    });
    this.searchControl.reset({
      searchText: ''
    });
    this.filters = this.filterForm.value;
    this.searchText = '';
    this.cdr.markForCheck();
  }

  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  // Delete Modal Logic
  showDeleteModal = false;
  selectedTeacher: Teacher | null = null;

  openDeleteModal(teacher: Teacher) {
    this.selectedTeacher = teacher;
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedTeacher = null;
    this.cdr.markForCheck();
  }

  confirmDelete() {
    if (this.selectedTeacher) {
      this.teachers = this.teachers.filter(t => t !== this.selectedTeacher);
      this.closeDeleteModal();
      this.cdr.markForCheck();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}