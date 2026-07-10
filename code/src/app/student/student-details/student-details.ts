import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [CommonModule, RouterLink, Breadcrumb, IconifyIconComponent],
  
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails implements OnDestroy {
  activeTab: string = 'attendance';

  // Attendance Data
  attendanceStats = [
    { label: 'Total Present', value: '220', icon: 'ri-check-double-line', color: 'bg-success-600' },
    { label: 'Total Absent', value: '10', icon: 'ri-close-line', color: 'bg-danger-600' },
    { label: 'Half Day', value: '05', icon: 'ri-time-line', color: 'bg-warning-600' },
    { label: 'Total Late', value: '12', icon: 'ri-timer-flash-line', color: 'bg-info-600' },
    { label: 'Total Holiday', value: '20', icon: 'ri-plane-line', color: 'bg-secondary-600' }
  ];

  attendanceMonthDays = Array.from({ length: 31 }, (_, i) => i + 1);

  attendanceRecords = [
    { month: 'Jan', status: this.generateAttendanceStatus() },
    { month: 'Feb', status: this.generateAttendanceStatus() },
    { month: 'Mar', status: this.generateAttendanceStatus() },
    { month: 'Apr', status: this.generateAttendanceStatus() },
    { month: 'May', status: this.generateAttendanceStatus() },
    { month: 'Jun', status: this.generateAttendanceStatus() },
    { month: 'Jul', status: this.generateAttendanceStatus() },
    { month: 'Aug', status: this.generateAttendanceStatus() },
    { month: 'Sep', status: this.generateAttendanceStatus() },
    { month: 'Oct', status: this.generateAttendanceStatus() },
    { month: 'Nov', status: this.generateAttendanceStatus() },
    { month: 'Dec', status: this.generateAttendanceStatus() }
  ];

  // Fee Data
  feeStats = [
    { label: 'Total Fees', value: '$12,000', icon: 'ri-money-dollar-circle-line', bg: 'bg-primary-600' },
    { label: 'Collected Fees', value: '$8,000', icon: 'ri-hand-coin-line', bg: 'bg-success-600' },
    { label: 'Due Fees', value: '$4,000', icon: 'ri-file-warning-line', bg: 'bg-danger-600' },
    { label: 'Fine', value: '$100', icon: 'ri-money-dollar-box-line', bg: 'bg-warning-600' }
  ];

  feesList = [
    { id: '01', type: 'Admission Fees', date: '25 Jan 2025', amount: '$500.00', fine: '$0.00', paid: '$500.00', due: '$0.00', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
    { id: '02', type: 'Tuition Fees (Jan)', date: '05 Feb 2025', amount: '$200.00', fine: '$0.00', paid: '$200.00', due: '$0.00', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
    { id: '03', type: 'Tuition Fees (Feb)', date: '05 Mar 2025', amount: '$200.00', fine: '$10.00', paid: '$210.00', due: '$0.00', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
    { id: '04', type: 'Exam Fees', date: '15 Mar 2025', amount: '$150.00', fine: '$0.00', paid: '$0.00', due: '$150.00', status: 'Pending', statusClass: 'bg-warning-100 text-warning-600' },
    { id: '05', type: 'Tuition Fees (Mar)', date: '05 Apr 2025', amount: '$200.00', fine: '$0.00', paid: '$0.00', due: '$200.00', status: 'Unpaid', statusClass: 'bg-danger-100 text-danger-600' }
  ];

  // Library Data
  libraryBooks = [
    { image: 'assets/images/book/book1.png', name: 'The Great Gatsby', category: 'Novel', bookNumber: 'B-1001', takenDate: '10 Jan 2025', returnDate: '20 Jan 2025', statusClass: 'bg-success-100 text-success-600', status: 'Returned' },
    { image: 'assets/images/book/book2.png', name: 'Angular Essentials', category: 'Technology', bookNumber: 'B-2054', takenDate: '15 Feb 2025', returnDate: '25 Feb 2025', statusClass: 'bg-warning-100 text-warning-600', status: 'Borrowed' },
    { image: 'assets/images/book/book3.png', name: 'Clean Code', category: 'Technology', bookNumber: 'B-3102', takenDate: '01 Mar 2025', returnDate: '15 Mar 2025', statusClass: 'bg-danger-100 text-danger-600', status: 'Overdue' }
  ];

  // Leave Data
  leaves = [
    { id: '01', name: 'Medical Leave', type: 'Sick', date: '12 Jan 2025', days: '2 Days', status: 'Approved', statusClass: 'bg-success-100 text-success-600' },
    { id: '02', name: 'Family Function', type: 'Casual', date: '20 Feb 2025', days: '3 Days', status: 'Rejected', statusClass: 'bg-danger-100 text-danger-600' },
    { id: '03', name: 'Going Hometown', type: 'Personal', date: '10 Mar 2025', days: '5 Days', status: 'Pending', statusClass: 'bg-warning-100 text-warning-600' }
  ];

  generateAttendanceStatus(): string[] {
    const statuses = ['P', 'A', 'H', 'L'];
    return Array.from({ length: 31 }, () => statuses[Math.floor(Math.random() * statuses.length)]!);
  }

  // Exam Data
  examResults = [
    { subject: 'Bangla', maxMarks: '100.00', minMarks: '35.00', marksObtained: '80', grade: 'A+', result: 'Pass', resultClass: 'bg-success-100 text-success-600' },
    { subject: 'English', maxMarks: '100.00', minMarks: '35.00', marksObtained: '60', grade: 'B+', result: 'Pass', resultClass: 'bg-success-100 text-success-600' },
    { subject: 'ICT', maxMarks: '100.00', minMarks: '35.00', marksObtained: '70', grade: 'A+', result: 'Pass', resultClass: 'bg-success-100 text-success-600' },
    { subject: 'Physics', maxMarks: '100.00', minMarks: '35.00', marksObtained: '60', grade: 'B', result: 'Pass', resultClass: 'bg-success-100 text-success-600' },
    { subject: 'Chemistry', maxMarks: '100.00', minMarks: '35.00', marksObtained: '48', grade: 'B', result: 'Pass', resultClass: 'bg-success-100 text-success-600' },
    { subject: 'Mathematics', maxMarks: '100.00', minMarks: '35.00', marksObtained: '80', grade: 'A+', result: 'Pass', resultClass: 'bg-success-100 text-success-600' }
  ];

  exportData(format: string) {
    console.log(`Exporting data as ${format}`);
    // Implement actual export logic here
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}