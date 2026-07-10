import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { RouterLink, RouterModule, Router, NavigationEnd } from '@angular/router';
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterModule, CommonModule, IconifyIconComponent],
  standalone: true,
  templateUrl: './sidebar.html',
  
})
export class Sidebar implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router
  ) { }

  user = {
    name: 'Jone Copper',
    role: 'Admin',
    avatar: 'assets/images/thumbs/leave-request-img2.png',
  };

  menu = [
    {
      title: 'Dashboard',
      icon: 'ri-home-4-line',
      open: false,
      children: [
        { title: 'School', route: '/dashboard/school' },
        { title: 'Student', route: '/dashboard/student' },
        { title: 'Teacher', route: '/dashboard/teacher' },
        { title: 'Parent', route: '/dashboard/parent' },
        { title: 'LMS', route: '/dashboard/lms' },
      ],
    },
    {
      title: 'Students',
      icon: 'ri-graduation-cap-line',
      open: false,
      children: [
        { title: 'Add New Student', route: '/students/add' },
        { title: 'Student List', route: '/students/list' },
        { title: 'Suspend Student', route: '/students/suspended' },
        { title: 'Student Categories', route: '/students/categories' },
        { title: 'Edit Student', route: '/students/edit' },
        { title: 'Student Details', route: '/students/details' },
      ],
    },
    {
      title: 'Teachers',
      icon: 'ri-user-follow-line',
      open: false,
      children: [
        { title: 'Add New Teacher', route: '/teachers/add' },
        { title: 'Teacher List', route: '/teachers/list' },
        { title: 'Edit Teacher', route: '/teachers/edit' },
        { title: 'Teacher Details', route: '/teachers/details' },
        { title: 'Teacher Timetable', route: '/teachers/timetable' },
      ],
    },

    {
      title: 'Guardian',
      icon: 'ri-account-circle-line',
      open: false,
      children: [
        { title: 'Add New Guardians', route: '/guardian/add' },
        { title: 'Guardians List', route: '/guardian/list' },
        { title: 'Edit Guardian', route: '/guardian/edit' },
        { title: 'Guardian Details', route: '/guardian/details' },
      ],
    },

    {
      title: 'Classes',
      icon: 'ri-list-view',
      open: false,
      children: [
        { title: 'Section', route: '/classes/sections' },
        { title: 'Subjects', route: '/classes/subjects' },
        { title: 'Class List', route: '/classes/list' },
        { title: 'Class Room', route: '/classes/rooms' },
      ],
    },

    {
      title: 'Examinations',
      icon: 'ri-file-edit-line',
      open: false,
      children: [
        { title: 'Exam', route: '/exams' },
        { title: 'Exam Schedule', route: '/exams/schedule' },
        { title: 'Exam Result', route: '/exams/result' },
      ],
    },

    {
      title: 'Fees Collection',
      icon: 'ri-money-dollar-circle-line',
      open: false,
      children: [
        { title: 'Fees Collect', route: '/fees/collect' },
        { title: 'Fees Type', route: '/fees/type' },
        { title: 'Fees Group', route: '/fees/group' },
        { title: 'Fees Discount', route: '/fees/discount' },
      ],
    },

    {
      title: 'Attendance',
      icon: 'ri-calendar-check-line',
      open: false,
      children: [
        { title: 'Student Attendance', route: '/attendance/student' },
        { title: 'Teacher Attendance', route: '/attendance/teacher' },
        { title: 'Employee Attendance', route: '/attendance/employee' },
      ],
    },

    {
      title: 'Leaves',
      icon: 'ri-time-line',
      open: false,
      children: [
        { title: 'Leave Types', route: '/leaves/types' },
        { title: 'Leave Request', route: '/leaves/request' },
      ],
    },
    {
      title: 'Certificate',
      icon: 'ri-home-4-line',
      open: false,
      children: [{ title: 'Certificate', route: '/certificate' }],
    },

    // ================= LIBRARY =================
    {
      title: 'Library',
      icon: 'ri-book-2-line',
      open: false,
      children: [
        { title: 'Books List', route: '/library/books' },
        { title: 'Members List', route: '/library/members' },
        { title: 'Members Details', route: '/library/members/details' },
        { title: 'Issue Return', route: '/library/issue-return' },
      ],
    },

    // ================= ACCOUNTS =================
    {
      title: 'Accounts',
      icon: 'ri-money-dollar-circle-line',
      open: false,
      children: [
        { title: 'Income Head', route: '/accounts/income-head' },
        { title: 'Income List', route: '/accounts/income-list' },
        { title: 'Expense Head', route: '/accounts/expense-head' },
        { title: 'Expense List', route: '/accounts/expense-list' },
        { title: 'Transaction', route: '/accounts/transaction' },
      ],
    },

    // ================= HRM =================
    {
      title: 'HRM',
      icon: 'ri-user-settings-line',
      open: false,
      children: [
        { title: 'Employee List', route: '/hrm/employees' },
        { title: 'Employee Details', route: '/hrm/employees/details' },
        { title: 'Add New Employee', route: '/hrm/add' },
        { title: 'Payroll', route: '/hrm/payroll' },
        { title: 'Designation', route: '/hrm/designation' },
        { title: 'Department', route: '/hrm/department' },
      ],
    },

    // ================= DIRECT LINKS =================
    {
      title: 'Notice Board',
      icon: 'ri-booklet-line',
      route: '/notice-board',
    },
    {
      title: 'Event',
      icon: 'ri-calendar-event-line',
      route: '/event',
    },
    {
      title: 'Message',
      icon: 'ri-message-2-line',
      route: '/message',
    },
    {
      title: 'Subscription Plan',
      icon: 'ri-price-tag-3-line',
      route: '/subscription-plan',
    },
    {
      title: 'Role & Access',
      icon: 'ri-macbook-line',
      route: '/role-access',
    },
    {
      title: 'Assign Role',
      icon: 'ri-user-follow-line',
      route: '/assign-role',
    },
    {
      title: 'Authentication',
      icon: 'ri-shield-check-line',
      open: false,
      children: [
        { title: 'Login', route: '/login' },
        { title: 'Register', route: '/register' },
      ],
    },

    // ================= SETTINGS =================
    {
      title: 'Settings',
      icon: 'ri-user-settings-line',
      open: false,
      children: [
        { title: 'General', route: '/settings/general' },
        { title: 'Notification', route: '/settings/notification' },
        { title: 'Currencies', route: '/settings/currencies' },
        { title: 'Languages', route: '/settings/languages' },
      ],
    },
  ];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.checkActiveMenu();
      this.router.events.pipe(takeUntil(this.destroy$)).subscribe((event) => {
        if (event instanceof NavigationEnd) {
          this.checkActiveMenu();
        }
      });
    }
  }

  checkActiveMenu() {
    const currentUrl = this.router.url;
    this.menu.forEach((item) => {
      if (item.children && item.children.length > 0) {
        const isActive = item.children.some((child) =>
          currentUrl.includes(child.route)
        );
        if (isActive) {
          item.open = true;
        }
      }
    });
  }

  closeSidebar() {
    if (isPlatformBrowser(this.platformId)) {
      document.querySelector('.sidebar')?.classList.remove('sidebar-open');
      document.body.classList.remove('overlay-active');
    }
  }

  toggleSidebar() {
    if (isPlatformBrowser(this.platformId)) {
      document.querySelector('.sidebar')?.classList.toggle('active');
      document.querySelector('.dashboard-main')?.classList.toggle('active');
      document.querySelector('.sidebar-toggle')?.classList.toggle('active');
    }
  }

  toggleMenu(item: any) {
    const index = this.menu.indexOf(item);
    item.open = !item.open;
    this.menu.forEach((m, i) => {
      if (i !== index) m.open = false;
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}