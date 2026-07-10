import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, AfterViewInit, OnDestroy, ViewEncapsulation, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';

declare const DataTable: any;

@Component({
  selector: 'app-teacher-details',
  standalone: true,
  imports: [Breadcrumb, RouterLink, IconifyIconComponent],
  templateUrl: './teacher-details.html',
  styleUrls: ['./teacher-details.css'],
  
  encapsulation: ViewEncapsulation.None
})
export class TeacherDetails implements AfterViewInit, OnDestroy {

  teacher = {
    name: 'Marvin McKinney',
    id: 'AD1256589',
    designation: 'Mathematics',
    image: 'assets/images/thumbs/teacher-details-img.png',
    personalInfo: {
      class: 'Class 6 (2025-26)',
      contractType: 'Permanent',
      shift: 'Morning',
      workLocation: '2nd Floor',
      dob: '10 Nov 2006',
      gender: 'Male',
      joinDate: '05 May 2012',
      phone: '789678456',
      email: 'set@example.com',
      martialStatus: 'Married',
      qualification: 'MBA',
      experience: '7 Years',
      fatherName: 'Ralph Edwards',
      motherName: 'Floyd Miles'
    }
  };

  private handleSidebarToggleBound: (event: Event) => void;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.handleSidebarToggleBound = this.handleSidebarToggle.bind(this);
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initDataTables();
      this.initAttendanceParams();
      this.initAccordions();
      this.initSidebars();
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      document.removeEventListener('click', this.handleSidebarToggleBound);
    }
  }

  handleSidebarToggle(event: Event) {
    const target = event.target as HTMLElement;

    // Trigger Selectors -> Target Sidebar Selector
    const openMap: { [key: string]: string } = {
      '.my-sidebar-btn': '.my-sidebar',
      '.apply-leave-btn': '.apply-leave',
      '.collect-payroll-btn': '.collect-payroll'
    };

    for (const [btnSelector, sidebarSelector] of Object.entries(openMap)) {
      if (target.closest(btnSelector)) {
        event.preventDefault();
        const sidebar = document.querySelector(sidebarSelector);
        const overlay = document.querySelector('.overlay');
        if (sidebar) sidebar.classList.add('active');
        if (overlay) overlay.classList.add('active');
        return;
      }
    }

    // Close Button Selectors -> Target Sidebar Selector
    const closeMap: { [key: string]: string } = {
      '.close-my-sidebar': '.my-sidebar',
      '.close-apply-leave': '.apply-leave',
      '.close-collect-payroll': '.collect-payroll'
    };

    for (const [btnSelector, sidebarSelector] of Object.entries(closeMap)) {
      if (target.closest(btnSelector)) {
        const sidebar = document.querySelector(sidebarSelector);
        const overlay = document.querySelector('.overlay');
        if (sidebar) sidebar.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        return;
      }
    }

    // Overlay Close
    if (target.classList.contains('overlay')) {
      // Close all known sidebars
      document.querySelectorAll('.my-sidebar, .apply-leave, .collect-payroll').forEach(el => el.classList.remove('active'));
      target.classList.remove('active');
    }
  }

  initSidebars() {
    // Add document listener (bound version)
    document.addEventListener('click', this.handleSidebarToggleBound);
  }

  initDataTables() {
    // List of IDs to initialize as DataTables
    const tableIds = [
      '#dataTable', '#dataTableTwo', '#dataTableThree', '#dataTableFour',
      '#firstSemesterTable', '#monthlyTestJun', '#weeklyTestJun',
      '#weeklyTestMay', '#monthlyTestMay', '#dataTableLibrary', '#loginDetailsTable'
    ];

    tableIds.forEach(id => {
      const element = document.querySelector(id);
      if (element && typeof DataTable !== 'undefined') {
        const table = new DataTable(element, {
          perPageSelect: [5, 10, 15, ["All", -1]],
          fixedColumns: true,
        });

        // Handle custom search inputs if they exist nearby
        const wrapper = element.closest('.dataTable-wrapper');
        if (wrapper) {
          const searchInput = wrapper.querySelector('.dt-search .dt-input') as HTMLInputElement;
          if (searchInput) {
            searchInput.addEventListener('keyup', (e: Event) => {
              const target = e.target as HTMLInputElement;
              table.search(target.value);
            });
          }

          const lengthSelect = wrapper.querySelector('.dt-length .dt-input') as HTMLSelectElement;
          if (lengthSelect) {
            lengthSelect.addEventListener('change', (e: Event) => {
              const target = e.target as HTMLSelectElement;
              table.page.len(parseInt(target.value));
            });
          }
        }
      }
    });

    // Fallback for any other table with class .data-table
    const genericTables = document.querySelectorAll('.data-table');
    genericTables.forEach(t => {
      // Check if it hasn't been initialized already (by checking ID or data attribute)
      if (!tableIds.includes(`#${t.id}`) && typeof DataTable !== 'undefined') {
        new DataTable(t as HTMLElement);
      }
    });
  }

  initAttendanceParams() {
    // Dynamic Class added to the (absent/present/late/holiday)
    const attendanceSpans = document.querySelectorAll('.attendance');
    attendanceSpans.forEach((span) => {
      const text = span.textContent?.trim().toUpperCase();
      if (text === 'P') span.classList.add('text-success-600');
      else if (text === 'A') span.classList.add('text-danger-600');
      else if (text === 'H') span.classList.add('text-warning-600');
      else if (text === 'F') span.classList.add('text-purple-600');
      else if (text === 'L') span.classList.add('text-info-600');
    });
  }

  initAccordions() {
    const accBtns = document.querySelectorAll('.custom-accordion-btn');
    if (accBtns.length > 0) {
      // Open first one
      const startBtn = accBtns[0] as HTMLElement;
      if (startBtn) {
        startBtn.classList.add('active');
        const firstPanel = startBtn.nextElementSibling as HTMLElement;
        if (firstPanel) firstPanel.style.display = 'block';
      }

      accBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          // Close others
          accBtns.forEach(other => {
            if (other !== btn) {
              other.classList.remove('active');
              const panel = other.nextElementSibling as HTMLElement;
              if (panel) panel.style.display = 'none';
            }
          });

          // Toggle current
          btn.classList.toggle('active');
          const panel = btn.nextElementSibling as HTMLElement;
          if (panel) {
            panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
          }
        });
      });
    }
  }
}
