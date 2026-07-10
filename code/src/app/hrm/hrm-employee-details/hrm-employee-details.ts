import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, ViewEncapsulation, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';

@Component({
  selector: 'app-hrm-employee-details',
  standalone: true,
  imports: [CommonModule, Breadcrumb, IconifyIconComponent],
  templateUrl: './hrm-employee-details.html',
  styleUrl: './hrm-employee-details.css',
  
  encapsulation: ViewEncapsulation.None
})
export class HrmEmployeeDetails implements OnDestroy {
  // Attendance Data
  attendanceData = [
    { month: 'Jan', days: ['P', 'H', 'A', 'P', 'P', 'P', 'F', 'L', 'H', 'P', 'A', 'P', 'P', 'L', 'h', 'P', 'P', 'P', 'P', 'P', 'F', 'H', 'P', 'P', 'P', 'P', 'P', 'A', 'H', 'p', 'p'] },
    { month: 'Feb', days: ['P', 'A', 'P', 'H', 'P', 'F', 'P', 'L', 'A', 'H', 'P', 'F', 'P', 'L', 'H', 'A', 'P', 'P', 'H', 'P', 'F', 'P', 'L', 'A', 'H', 'P', 'F', 'P', 'L', 'A', 'H'] },
    { month: 'Mar', days: ['P', 'A', 'P', 'P', 'F', 'H', 'P', 'L', 'P', 'A', 'P', 'H', 'P', 'L', 'F', 'A', 'P', 'H', 'P', 'P', 'A', 'P', 'L', 'P', 'H', 'P', 'A', 'F', 'H', 'P', 'P'] },
    { month: 'Apr', days: ['P', 'A', 'P', 'H', 'P', 'F', 'L', 'P', 'H', 'A', 'P', 'P', 'L', 'P', 'F', 'H', 'P', 'A', 'P', 'P', 'H', 'P', 'F', 'L', 'P', 'A', 'P', 'H', 'P', 'H', 'P'] },
    { month: 'May', days: ['P', 'A', 'P', 'H', 'P', 'F', 'L', 'P', 'H', 'A', 'P', 'P', 'L', 'P', 'F', 'H', 'P', 'A', 'P', 'P', 'H', 'P', 'F', 'L', 'P', 'A', 'P', 'H', 'P', 'P', 'A'] },
    { month: 'Jun', days: Array(31).fill('') },
    { month: 'Jul', days: Array(31).fill('') },
    { month: 'Aug', days: Array(31).fill('') },
    { month: 'Sep', days: Array(31).fill('') },
    { month: 'Oct', days: Array(31).fill('') },
    { month: 'Nov', days: Array(31).fill('') },
    { month: 'Dec', days: Array(31).fill('') },
  ];

  // Leave Data
  leaveData = [
    { id: '01', type: 'Medical Leave', date: '07 May 2025 - 08 may 2025', duration: '1', applyDate: '07 May 2025', status: 'Approved', statusClass: 'bg-success-100 text-success-600' },
    { id: '02', type: 'Special Leave', date: '07 May 2025 - 08 may 2025', duration: '3', applyDate: '07 May 2025', status: 'Pending', statusClass: 'bg-warning-100 text-warning-600' },
    { id: '03', type: 'Medical Leave', date: '07 May 2025 - 08 may 2025', duration: '5', applyDate: '07 May 2025', status: 'Approved', statusClass: 'bg-success-100 text-success-600' },
    { id: '04', type: 'Casual Leave', date: '07 May 2025 - 08 may 2025', duration: '6', applyDate: '07 May 2025', status: 'Pending', statusClass: 'bg-warning-100 text-warning-600' },
    { id: '05', type: 'Medical Leave', date: '07 May 2025 - 08 may 2025', duration: '1', applyDate: '07 May 2025', status: 'Approved', statusClass: 'bg-success-100 text-success-600' },
    { id: '06', type: 'Special Leave', date: '07 May 2025 - 08 may 2025', duration: '2', applyDate: '07 May 2025', status: 'Rejected', statusClass: 'bg-danger-100 text-danger-600' },
    { id: '07', type: 'Medical Leave', date: '07 May 2025 - 08 may 2025', duration: '5', applyDate: '07 May 2025', status: 'Approved', statusClass: 'bg-success-100 text-success-600' },
    { id: '08', type: 'Casual Leave', date: '07 May 2025 - 08 may 2025', duration: '6', applyDate: '07 May 2025', status: 'Rejected', statusClass: 'bg-danger-100 text-danger-600' },
    { id: '09', type: 'Medical Leave', date: '07 May 2025 - 08 may 2025', duration: '1', applyDate: '07 May 2025', status: 'Approved', statusClass: 'bg-success-100 text-success-600' },
    { id: '10', type: 'Special Leave', date: '07 May 2025 - 08 may 2025', duration: '2', applyDate: '07 May 2025', status: 'Rejected', statusClass: 'bg-danger-100 text-danger-600' },
  ];

  // Payroll Data
  payrollData = [
    { id: '01', invoiceId: 'AD52365', salaryFor: 'Jan 2025', date: '07 Jan 2025', amount: '$5,000', method: 'Bank', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
    { id: '02', invoiceId: 'AD52366', salaryFor: 'Feb 2025', date: '08 Feb 2025', amount: '$4,800', method: 'Cash', status: 'Pending', statusClass: 'bg-warning-100 text-warning-600' },
    { id: '03', invoiceId: 'AD52367', salaryFor: 'Mar 2025', date: '09 Mar 2025', amount: '$5,100', method: 'Bank', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
    { id: '04', invoiceId: 'AD52368', salaryFor: 'Apr 2025', date: '06 Apr 2025', amount: '$4,950', method: 'Online', status: 'Failed', statusClass: 'bg-danger-100 text-danger-600' },
    { id: '05', invoiceId: 'AD52369', salaryFor: 'May 2025', date: '05 May 2025', amount: '$5,200', method: 'Bank', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
  ];

  // Logic to determine status class for attendance
  getAttendanceClass(status: string): string {
    const s = status.trim().toUpperCase();
    switch (s) {
      case 'P': return 'text-success-600';
      case 'A': return 'text-danger-600';
      case 'H': return 'text-warning-600';
      case 'F': return 'text-purple-600';
      case 'L': return 'text-info-600';
      default: return '';
    }
  }

  // Sidebar State
  activeSidebar: string | null = null;

  openSidebar(sidebarName: string) {
    this.activeSidebar = sidebarName;
  }

  closeSidebar() {
    this.activeSidebar = null;
  }

  // Sidebar Mock
  openCollectSidebar() {
    this.openSidebar('login');
  }

  // Delete Modal Logic
  openDeleteModal() {
    // Implement delete modal logic if needed
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}