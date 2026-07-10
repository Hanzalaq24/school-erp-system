import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, AfterViewInit, OnDestroy, ViewEncapsulation, Inject, PLATFORM_ID } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface ClassInfo {
  className: string;
  subject: string;
  room: string;
  time: string;
  color: string;
  isHoliday?: boolean;
}

interface TimetableDay {
  day: string;
  classes: ClassInfo[];
}

@Component({
  selector: 'app-teacher-time-table',
  standalone: true,
  imports: [Breadcrumb, CommonModule, IconifyIconComponent],
  
  templateUrl: './teacher-time-table.html',
  styleUrl: './teacher-time-table.css',
  encapsulation: ViewEncapsulation.None
})
export class TeacherTimeTable implements AfterViewInit, OnDestroy {

  timetable: TimetableDay[] = [
    {
      day: 'Monday',
      classes: [
        { className: 'Class: 1 (A)', subject: 'Math', room: '16', time: '09:00 AM - 09:45 AM', color: 'bg-warning-100 text-warning-600' },
        { className: 'Class: 2 (B)', subject: 'English', room: '10', time: '09:50 AM - 10:35 AM', color: 'bg-info-100 text-info-600' },
        { className: 'Class: 3 (A)', subject: 'Science', room: '22', time: '10:40 AM - 11:25 AM', color: 'bg-success-100 text-success-600' },
        { className: 'Class: 4 (C)', subject: 'History', room: '8', time: '11:30 AM - 12:15 PM', color: 'bg-danger-100 text-danger-600' },
        { className: 'Class: 5 (B)', subject: 'CSE', room: '25', time: '12:20 PM - 01:05 PM', color: 'bg-primary-100 text-primary-600' }
      ]
    },
    {
      day: 'Tuesday',
      classes: [
        { className: 'Class: 1 (A)', subject: 'Math', room: '16', time: '09:00 AM - 09:45 AM', color: 'bg-warning-100 text-warning-600' },
        { className: 'Class: 2 (B)', subject: 'English', room: '10', time: '09:50 AM - 10:35 AM', color: 'bg-info-100 text-info-600' },
        { className: 'Class: 3 (A)', subject: 'Science', room: '22', time: '10:40 AM - 11:25 AM', color: 'bg-success-100 text-success-600' },
        { className: 'Class: 4 (C)', subject: 'History', room: '8', time: '11:30 AM - 12:15 PM', color: 'bg-danger-100 text-danger-600' },
        { className: 'Class: 5 (B)', subject: 'CSE', room: '25', time: '12:20 PM - 01:05 PM', color: 'bg-primary-100 text-primary-600' }
      ]
    },
    {
      day: 'Wednesday',
      classes: [
        { className: 'Class: 1 (A)', subject: 'Math', room: '16', time: '09:00 AM - 09:45 AM', color: 'bg-warning-100 text-warning-600' },
        { className: 'Class: 2 (B)', subject: 'English', room: '10', time: '09:50 AM - 10:35 AM', color: 'bg-info-100 text-info-600' },
        { className: 'Class: 3 (A)', subject: 'Science', room: '22', time: '10:40 AM - 11:25 AM', color: 'bg-success-100 text-success-600' },
        { className: 'Class: 4 (C)', subject: 'History', room: '8', time: '11:30 AM - 12:15 PM', color: 'bg-danger-100 text-danger-600' },
        { className: 'Class: 5 (B)', subject: 'CSE', room: '25', time: '12:20 PM - 01:05 PM', color: 'bg-primary-100 text-primary-600' }
      ]
    },
    {
      day: 'Thursday',
      classes: [
        { className: 'Class: 1 (A)', subject: 'Math', room: '16', time: '09:00 AM - 09:45 AM', color: 'bg-warning-100 text-warning-600' },
        { className: 'Class: 2 (B)', subject: 'English', room: '10', time: '09:50 AM - 10:35 AM', color: 'bg-info-100 text-info-600' },
        { className: 'Class: 3 (A)', subject: 'Science', room: '22', time: '10:40 AM - 11:25 AM', color: 'bg-success-100 text-success-600' },
        { className: 'Class: 4 (C)', subject: 'History', room: '8', time: '11:30 AM - 12:15 PM', color: 'bg-danger-100 text-danger-600' },
        { className: 'Class: 5 (B)', subject: 'CSE', room: '25', time: '12:20 PM - 01:05 PM', color: 'bg-primary-100 text-primary-600' }
      ]
    },
    {
      day: 'Friday',
      classes: [
        { className: 'Class: 1 (A)', subject: 'Math', room: '16', time: '09:00 AM - 09:45 AM', color: 'bg-warning-100 text-warning-600' },
        { className: 'Class: 2 (B)', subject: 'English', room: '10', time: '09:50 AM - 10:35 AM', color: 'bg-info-100 text-info-600' },
        { className: 'Class: 3 (A)', subject: 'Science', room: '22', time: '10:40 AM - 11:25 AM', color: 'bg-success-100 text-success-600' }
      ]
    },
    {
      day: 'Saturday',
      classes: [
        { className: 'Class: 1 (A)', subject: 'Math', room: '16', time: '09:00 AM - 09:45 AM', color: 'bg-warning-100 text-warning-600' },
        { className: 'Class: 2 (B)', subject: 'English', room: '10', time: '09:50 AM - 10:35 AM', color: 'bg-info-100 text-info-600' },
        { className: 'Class: 3 (A)', subject: 'Science', room: '22', time: '10:40 AM - 11:25 AM', color: 'bg-success-100 text-success-600' }
      ]
    },
    {
      day: 'Sunday',
      classes: [
        { className: 'Holiday', subject: '', room: '', time: '', color: 'bg-warning-100 text-warning-600', isHoliday: true }
      ]
    }
  ];

  // Store the bound function to be able to remove it later
  private handleSidebarToggleBound: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.handleSidebarToggleBound = this.handleSidebarToggle.bind(this);
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initSidebar();
      this.initSearch();
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      document.removeEventListener('click', this.handleSidebarToggleBound);
    }
  }

  handleSidebarToggle(event: Event) {
    const target = event.target as HTMLElement;

    // Handle Open
    const openButton = target.closest('.my-sidebar-btn');
    if (openButton) {
      event.preventDefault();
      const sidebar = document.querySelector('.my-sidebar');
      const overlay = document.querySelector('.overlay');
      if (sidebar && overlay) {
        sidebar.classList.add('active');
        overlay.classList.add('active');
      }
      return; // Stop processing if opened
    }

    // Handle Close (Overlay or Close Button)
    const sidebar = document.querySelector('.my-sidebar');
    const overlay = document.querySelector('.overlay');
    const closeButton = target.closest('.close-my-sidebar');
    const isOverlay = target.classList.contains('overlay');

    if (sidebar && overlay && (closeButton || isOverlay)) {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
    }
  }

  initSidebar() {
    // Add document listener (bound version)
    // We don't need to check for elements existence here because the handler does it dynamically
    // This is more robust against elements being added/removed
    document.addEventListener('click', this.handleSidebarToggleBound);
  }

  initSearch() {
    const searchInput = document.querySelector('.item-search-input') as HTMLInputElement;
    if (searchInput) {
      searchInput.addEventListener('input', (event: Event) => {
        const target = event.target as HTMLInputElement;
        const inputValue = target.value.trim().toLowerCase();

        const items = document.querySelectorAll('.attendance-card .card-title');
        items.forEach((item) => {
          const itemElement = item as HTMLElement;
          const itemText = itemElement.innerText.trim().toLowerCase();

          // Find the parent card to show/hide
          // Structure: .attendance-card > .card-title
          const card = itemElement.closest('.attendance-card') as HTMLElement;

          if (card) {
            const matched = itemText.includes(inputValue);
            if (matched) {
              card.classList.remove('d-none');
            } else {
              card.classList.add('d-none');
            }
          }
        });
      });
    }
  }
}
