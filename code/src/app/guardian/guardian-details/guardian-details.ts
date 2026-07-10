import { Component, AfterViewInit, OnDestroy, ViewEncapsulation, Inject, PLATFORM_ID } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { isPlatformBrowser } from '@angular/common';

declare const DataTable: any;

@Component({
  selector: 'app-guardian-details',
  standalone: true,
  imports: [Breadcrumb],
  templateUrl: './guardian-details.html',
  styleUrl: './guardian-details.css',
  
  encapsulation: ViewEncapsulation.None
})
export class GuardianDetails implements AfterViewInit, OnDestroy {
  private handleSidebarToggleBound: (event: Event) => void;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.handleSidebarToggleBound = this.handleSidebarToggle.bind(this);
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initDataTables();
      this.initAttendanceColors();
      this.initAccordions();
      this.initSidebars();
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      document.removeEventListener('click', this.handleSidebarToggleBound);
    }
  }

  initSidebars() {
    if (isPlatformBrowser(this.platformId)) {
      document.addEventListener('click', this.handleSidebarToggleBound);
    }
  }

  handleSidebarToggle(event: Event) {
    if (!isPlatformBrowser(this.platformId)) return;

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

  initDataTables() {
    if (!isPlatformBrowser(this.platformId)) return;

    // Initialize standard DataTables
    const tableIds = [
      '#dataTable', '#dataTableTwo', '#dataTableThree',
      '#dataTableFour', '#firstSemesterTable', '#monthlyTestJun',
      '#weeklyTestJun', '#weeklyTestMay', '#monthlyTestMay',
      '#dataTableLibrary', '#loginDetailsTable'
    ];

    tableIds.forEach(id => {
      const element = document.querySelector(id);
      if (element && typeof DataTable !== 'undefined') {
        const table = new DataTable(element, {
          perPageSelect: [5, 10, 15, ["All", -1]],
          fixedColumns: true,
        });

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

    const genericTables = document.querySelectorAll('.data-table');
    genericTables.forEach((tableElement: any) => {
      if (!tableIds.includes('#' + tableElement.id) && typeof DataTable !== 'undefined') {
        new DataTable(tableElement, {
          perPageSelect: [5, 10, 15, ["All", -1]],
        });
      }
    });
  }

  initAttendanceColors() {
    if (!isPlatformBrowser(this.platformId)) return;

    const attendanceSpans = document.querySelectorAll('.attendance');
    attendanceSpans.forEach((span: any) => {
      const value = span.textContent?.trim().toUpperCase();
      if (value === 'P') {
        span.classList.add('text-success-600');
      } else if (value === 'A') {
        span.classList.add('text-danger-600');
      } else if (value === 'H') {
        span.classList.add('text-warning-600');
      } else if (value === 'F') {
        span.classList.add('text-purple-600');
      } else if (value === 'L') {
        span.classList.add('text-info-600');
      }
    });
  }

  initAccordions() {
    if (!isPlatformBrowser(this.platformId)) return;

    const accordionBtns = document.querySelectorAll('.custom-accordion-btn');

    if (accordionBtns.length > 0) {
      const firstBtn = accordionBtns[0] as HTMLElement;
      firstBtn.classList.add('active');
      const content = firstBtn.nextElementSibling as HTMLElement;
      if (content) content.style.display = 'block';
    }

    accordionBtns.forEach((btn) => {
      btn.addEventListener('click', function (this: HTMLElement) {
        accordionBtns.forEach((otherBtn) => {
          if (otherBtn !== this) {
            otherBtn.classList.remove('active');
            const otherContent = otherBtn.nextElementSibling as HTMLElement;
            if (otherContent) otherContent.style.display = 'none';
          }
        });

        this.classList.toggle('active');
        const content = this.nextElementSibling as HTMLElement;
        if (content) {
          content.style.display = content.style.display === 'block' ? 'none' : 'block';
        }
      });
    });
  }
}
