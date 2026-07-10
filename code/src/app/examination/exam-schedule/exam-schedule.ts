import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';

@Component({
  selector: 'app-exam-schedule',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './exam-schedule.html',
  styleUrl: './exam-schedule.css',
  
})
export class ExamSchedule implements OnDestroy {
  searchText = '';
  showAddSidebar = false;
  showEditSidebar = false;

  examSchedules = [
    { id: 1, class: 'Class 1 (A)', subject: 'English', date: '05 Jun 2015', time: '10:00 AM - 01:00 PM', duration: '3 hrs', room: '101' },
    { id: 2, class: 'Class 1 (A)', subject: 'English', date: '05 Jun 2015', time: '10:00 AM - 01:00 PM', duration: '3 hrs', room: '101' },
    { id: 3, class: 'Class 2 (B)', subject: 'Mathematics', date: '12 Jul 2016', time: '09:30 AM - 12:30 PM', duration: '3 hrs', room: '102' },
    { id: 4, class: 'Class 3 (C)', subject: 'Science', date: '18 Sep 2017', time: '11:00 AM - 02:00 PM', duration: '3 hrs', room: '103' },
    { id: 5, class: 'Class 4 (A)', subject: 'History', date: '02 Jan 2018', time: '08:30 AM - 11:30 AM', duration: '3 hrs', room: '104' },
    { id: 6, class: 'Class 5 (B)', subject: 'Geography', date: '10 Mar 2019', time: '12:00 PM - 03:00 PM', duration: '3 hrs', room: '105' },
    { id: 7, class: 'Class 6 (A)', subject: 'Bangla', date: '20 Apr 2020', time: '09:00 AM - 12:00 PM', duration: '3 hrs', room: '106' },
    { id: 8, class: 'Class 7 (C)', subject: 'Computer', date: '15 Aug 2021', time: '01:00 PM - 04:00 PM', duration: '3 hrs', room: '107' },
    { id: 9, class: 'Class 8 (B)', subject: 'Physics', date: '09 Oct 2022', time: '10:30 AM - 01:30 PM', duration: '3 hrs', room: '108' },
    { id: 10, class: 'Class 9 (A)', subject: 'Chemistry', date: '25 Dec 2023', time: '09:45 AM - 12:45 PM', duration: '3 hrs', room: '109' },
    { id: 11, class: 'Class 10 (C)', subject: 'Biology', date: '03 Feb 2024', time: '02:00 PM - 05:00 PM', duration: '3 hrs', room: '110' },
  ];

  get filteredExamSchedules() {
    if (!this.searchText) {
      return this.examSchedules;
    }
    const search = this.searchText.toLowerCase();
    return this.examSchedules.filter(item =>
      item.class.toLowerCase().includes(search) ||
      item.subject.toLowerCase().includes(search) ||
      item.room.toLowerCase().includes(search)
    );
  }

  openAddSidebar() {
    this.showAddSidebar = true;
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
  }

  openEditSidebar() {
    this.showEditSidebar = true;
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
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
    // Clean up if needed
  }
}