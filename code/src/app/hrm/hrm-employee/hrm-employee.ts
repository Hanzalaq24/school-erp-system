import { EmployeeData } from '../../core/models/hrm.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-hrm-employee',
  standalone: true,
  imports: [Breadcrumb, PaginationTableComponent, CommonModule, FormsModule, ReactiveFormsModule, IconifyIconComponent],
  templateUrl: './hrm-employee.html',
  styleUrl: './hrm-employee.css',
  changeDetection: ChangeDetectionStrategy.OnPush
  })
export class HrmEmployee implements OnDestroy, OnInit {
  private destroy$ = new Subject<void>();
  searchText: string = '';
  selectedStatus: string = 'Select Status';
  selectedSubject: string = 'Select Subject';

  searchControl!: FormGroup;
  filterForm!: FormGroup;

  // Sample data extracted from the HTML
  allEmployees: EmployeeData[] = [
    {
      id: 'AD52365', name: 'Marvin McKinney', image: 'assets/images/thumbs/teacher-avatar-img1.png',
      subject: 'Mathematics', class: '1 (A), 2(A), 3(A)', email: 'chinthaka@hotmail.com', phone: '209.555.0104',
      joinDate: '05 May 2012', status: 'Active', selected: false
    },
    {
      id: 'AD52366', name: 'Ralph Edwards', image: 'assets/images/thumbs/teacher-avatar-img2.png',
      subject: 'Physics', class: '9 (A), 10 (B)', email: 'mobileip@mac.com', phone: '209.555.0104',
      joinDate: '05 May 2012', status: 'Inactive', selected: false
    },
    {
      id: 'AD52367', name: 'Courtney Henry', image: 'assets/images/thumbs/teacher-avatar-img3.png',
      subject: 'Biology', class: '6 (A), 7 (B)', email: 'courtney@edu.com', phone: '209.555.0134',
      joinDate: '18 Jan 2014', status: 'Active', selected: false
    },
    {
      id: 'AD52368', name: 'Eleanor Pena', image: 'assets/images/thumbs/teacher-avatar-img4.png',
      subject: 'Chemistry', class: '8 (B), 9 (A)', email: 'eleanor.pena@school.org', phone: '209.555.0189',
      joinDate: '22 Aug 2016', status: 'Inactive', selected: false
    },
    {
      id: 'AD52369', name: 'Cody Fisher', image: 'assets/images/thumbs/teacher-avatar-img5.png',
      subject: 'English', class: '5 (A), 6 (A)', email: 'cody.fisher@school.com', phone: '209.555.0192',
      joinDate: '14 Mar 2015', status: 'Active', selected: false
    },
    {
      id: 'AD52370', name: 'Devon Lane', image: 'assets/images/thumbs/teacher-avatar-img6.png',
      subject: 'Geography', class: '7 (C), 8 (A)', email: 'devon@edu.org', phone: '209.555.0119',
      joinDate: '09 Jul 2018', status: 'Active', selected: false
    },
    {
      id: 'AD52371', name: 'Bessie Cooper', image: 'assets/images/thumbs/teacher-avatar-img7.png',
      subject: 'History', class: '9 (B), 10 (A)', email: 'bessie.cooper@school.org', phone: '209.555.0156',
      joinDate: '23 Feb 2013', status: 'Inactive', selected: false
    },
    {
      id: 'AD52372', name: 'Arlene McCoy', image: 'assets/images/thumbs/teacher-avatar-img8.png',
      subject: 'Economics', class: '11 (B), 12 (A)', email: 'arlene.mccoy@edu.org', phone: '209.555.0172',
      joinDate: '16 Oct 2019', status: 'Active', selected: false
    },
    {
      id: 'AD52373', name: 'Annette Black', image: 'assets/images/thumbs/teacher-avatar-img9.png',
      subject: 'ICT', class: '8 (A), 9 (B)', email: 'annette@school.edu', phone: '209.555.0195',
      joinDate: '05 May 2020', status: 'Active', selected: false
    },
    {
      id: 'AD52374', name: 'Guy Hawkins', image: 'assets/images/thumbs/teacher-avatar-img2.png',
      subject: 'Accounting', class: '10 (A), 11 (A)', email: 'guy.hawkins@edu.com', phone: '209.555.0184',
      joinDate: '11 Dec 2017', status: 'Inactive', selected: false
    },
    {
      id: 'AD52375', name: 'Theresa Webb', image: 'assets/images/thumbs/teacher-avatar-img9.png',
      subject: 'Computer Science', class: '11 (B), 12 (A)', email: 'theresa.webb@school.edu', phone: '209.555.0217',
      joinDate: '29 Mar 2019', status: 'Active', selected: false
    },
    {
      id: 'AD52376', name: 'Marvin McKinney', image: 'assets/images/thumbs/teacher-avatar-img1.png',
      subject: 'Mathematics', class: '1 (A), 2(A), 3(A)', email: 'chinthaka@hotmail.com', phone: '209.555.0104',
      joinDate: '05 May 2012', status: 'Active', selected: false
    },
    {
      id: 'AD52377', name: 'Ralph Edwards', image: 'assets/images/thumbs/teacher-avatar-img2.png',
      subject: 'Physics', class: '9 (A), 10 (B)', email: 'mobileip@mac.com', phone: '209.555.0104',
      joinDate: '05 May 2012', status: 'Inactive', selected: false
    },
    {
      id: 'AD52378', name: 'Courtney Henry', image: 'assets/images/thumbs/teacher-avatar-img3.png',
      subject: 'Biology', class: '6 (A), 7 (B)', email: 'courtney@edu.com', phone: '209.555.0134',
      joinDate: '18 Jan 2014', status: 'Active', selected: false
    },
    {
      id: 'AD52379', name: 'Eleanor Pena', image: 'assets/images/thumbs/teacher-avatar-img4.png',
      subject: 'Chemistry', class: '8 (B), 9 (A)', email: 'eleanor.pena@school.org', phone: '209.555.0189',
      joinDate: '22 Aug 2016', status: 'Inactive', selected: false
    },
  ];

  subjects: string[] = ['Mathematics', 'English', 'Bangla', 'Economics', 'Physics', 'Chemistry', 'Biology', 'Geography', 'History', 'ICT', 'Accounting', 'Computer Science'];

  constructor(private fb: FormBuilder, private cdr: ChangeDetectorRef) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.filterForm = this.fb.group({
      status: ['Select Status'],
      subject: ['Select Subject']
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

  get filteredData() {
    return this.allEmployees.filter(employee => {
      const matchesSearch =
        employee.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        employee.id.toLowerCase().includes(this.searchText.toLowerCase()) ||
        employee.email.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesStatus = this.selectedStatus === 'Select Status' || employee.status === this.selectedStatus;
      const matchesSubject = this.selectedSubject === 'Select Subject' || employee.subject === this.selectedSubject;

      return matchesSearch && matchesStatus && matchesSubject;
    });
  }

  applyFilter() {
    const filterValues = this.filterForm.value;
    this.selectedStatus = filterValues.status;
    this.selectedSubject = filterValues.subject;
    this.cdr.markForCheck();
  }

  resetFilter() {
    this.filterForm.patchValue({
      status: 'Select Status',
      subject: 'Select Subject'
    });
    this.selectedStatus = 'Select Status';
    this.selectedSubject = 'Select Subject';
    this.cdr.markForCheck();
  }

  // Selection logic
  toggleSelectAll(event: Event, paginatedData: EmployeeData[]) {
    const target = event.target as HTMLInputElement;
    if (target) {
      const isChecked = target.checked;
      paginatedData.forEach(item => item.selected = isChecked);
    }
  }

  // Modal logic
  showDeleteModal: boolean = false;

  openDeleteModal() {
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.cdr.markForCheck();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}