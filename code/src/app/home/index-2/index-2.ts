import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { CommonModule } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BreadcrumbMain } from '../../layouts/breadcrumb-main/breadcrumb-main';
import { NgApexchartsModule } from 'ng-apexcharts';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-index-2',
  imports: [RouterModule, CommonModule, BreadcrumbMain, NgApexchartsModule, FormsModule, IconifyIconComponent],
  templateUrl: './index-2.html',
  styleUrl: './index-2.css',
  
})
export class Index2 implements OnDestroy {
  pageTitle = 'Dashboard';
  pageDesc =
    'Student -> Manage courses, students, and assignments efficiently from a centralized teacher.';

  student = {
    name: 'Devon Lane',
    class: '7',
    rollNo: '03',
    image: 'assets/images/thumbs/studnt-edit-profile-img.png',
  };

  stats = [
    {
      title: 'Events',
      value: 10,
      bg: 'bg-purple-100',
      border: 'border-purple-300 bg-purple-200',
      icon: 'assets/images/icons/teacher-widget-icon1.png',
    },
    {
      title: 'Notifications',
      value: 15,
      bg: 'bg-success-100',
      border: 'border-success-300 bg-success-200',
      icon: 'assets/images/icons/teacher-widget-icon2.png',
    },
    {
      title: 'Attendance',
      value: '90%',
      bg: 'bg-primary-100',
      border: 'border-primary-300 bg-primary-200',
      icon: 'assets/images/icons/teacher-widget-icon3.png',
    },
  ];

  chartSeries = [25, 25, 25, 25]; // equal parts OR any ratio you want

  chartLabels = ['Total Visitors', 'Registration', 'Total Page Views', 'Registration'];

  chartColors = ['#487fff', '#8B5CF6', '#F59E0B', '#45b369'];

  displayStats = [
    { label: 'Half Day', value: 200, color: '#487fff' }, // cyan
    { label: 'Late', value: 300, color: '#8B5CF6' }, // purple
    { label: 'Absent', value: 172, color: '#F59E0B' }, // yellow
    { label: 'Present', value: 500, color: '#45b369' }, // green
  ];

  attendanceChartOptions: any = {
    series: this.chartSeries, // 👈 GRAPH DATA
    chart: {
      type: 'donut',
      height: 280,
    },
    labels: this.chartLabels,
    colors: this.chartColors,
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    stroke: {
      width: 0,
    },
  };

  todayClasses = [
    {
      subject: 'English',
      time: '09:30 - 09:45 AM',
      status: 'Completed',
      statusBg: 'bg-success-100',
      statusText: 'text-success-600',
    },
    {
      subject: 'Physics',
      time: '09:50 - 10:35 AM',
      status: 'Inprogress',
      statusBg: 'bg-warning-100',
      statusText: 'text-warning-600',
    },
    {
      subject: 'Bangla',
      time: '09:30 - 09:45 AM',
      status: 'Inprogress',
      statusBg: 'bg-warning-100',
      statusText: 'text-warning-600',
    },
    {
      subject: 'Chemistry',
      time: '09:30 - 09:45 AM',
      status: 'Inprogress',
      statusBg: 'bg-warning-100',
      statusText: 'text-warning-600',
    },
    {
      subject: 'Accounting',
      time: '09:30 - 09:45 AM',
      status: 'Inprogress',
      statusBg: 'bg-warning-100',
      statusText: 'text-warning-600',
    },
    {
      subject: 'English',
      time: '09:30 - 09:45 AM',
      status: 'Completed',
      statusBg: 'bg-success-100',
      statusText: 'text-success-600',
    },
    {
      subject: 'English',
      time: '09:30 - 09:45 AM',
      status: 'Completed',
      statusBg: 'bg-success-100',
      statusText: 'text-success-600',
    },
  ];

  examResults = [
    {
      id: 'AD52365',
      exam: 'Class Test',
      subject: 'English',
      grade: 'A',
      marks: '95%',
      cgpa: '4.2',
      status: 'Pass',
    },
    {
      id: 'AD52365',
      exam: 'First Semester',
      subject: 'Chemistry',
      grade: 'A',
      marks: '80%',
      cgpa: '3.2',
      status: 'Pass',
    },
    {
      id: 'AD52365',
      exam: 'Class Test',
      subject: 'Bangla',
      grade: 'B',
      marks: '70%',
      cgpa: '4.5',
      status: 'Pass',
    },
    {
      id: 'AD52365',
      exam: 'Class Test',
      subject: 'Accounting',
      grade: 'C',
      marks: '60%',
      cgpa: '3.9',
      status: 'Pass',
    },
    {
      id: 'AD52365',
      exam: 'First Semester',
      subject: 'Chemistry',
      grade: 'A',
      marks: '80%',
      cgpa: '3.2',
      status: 'Pass',
    },
    {
      id: 'AD52365',
      exam: 'Class Test',
      subject: 'English',
      grade: 'F',
      marks: '30%',
      cgpa: '2.5',
      status: 'Fail',
    },
  ];

  // ===== CALENDAR LOGIC =====
  currentDate = new Date();
  currentMonth = this.currentDate.getMonth();
  currentYear = this.currentDate.getFullYear();
  selectedDate: number | null = this.currentDate.getDate();

  monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  get calendarTitle() {
    return `${this.monthNames[this.currentMonth]} ${this.currentYear}`;
  }

  get daysInMonth(): number[] {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const totalDays = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();

    const days: number[] = [];

    // Empty slots before month start
    for (let i = 0; i < firstDay; i++) {
      days.push(0);
    }

    // Actual days
    for (let d = 1; d <= totalDays; d++) {
      days.push(d);
    }

    return days;
  }

  prevMonth() {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }

    this.resetSelectedDate();
  }

  nextMonth() {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }

    this.resetSelectedDate();
  }

  resetSelectedDate() {
    const today = new Date();

    // If current shown month = real current month → select today
    if (this.currentMonth === today.getMonth() && this.currentYear === today.getFullYear()) {
      this.selectedDate = today.getDate();
    } else {
      // Otherwise select nothing or 1st date
      this.selectedDate = null; // OR use: 1
    }
  }

  selectDate(day: number) {
    if (day === 0) return;
    this.selectedDate = day;
  }

  isToday(day: number): boolean {
    const today = new Date();
    return (
      day === today.getDate() &&
      this.currentMonth === today.getMonth() &&
      this.currentYear === today.getFullYear()
    );
  }

  filter = 'Yearly';

  leaveList = [
    { title: 'Emergency Leave', date: '10/10/24', status: 'Pending' },
    { title: 'Medical Leave', date: '10/10/24', status: 'Accepted' },
    { title: 'Now Well', date: '10/10/24', status: 'Pending' },
    { title: 'Medical Leave', date: '10/10/24', status: 'Accepted' },
    { title: 'Emergency Leave', date: '10/10/24', status: 'Accepted' },
    { title: 'Now Well', date: '10/10/24', status: 'Pending' },
    { title: 'Medical Leave', date: '10/10/24', status: 'Accepted' },
    { title: 'Emergency Leave', date: '10/10/24', status: 'Accepted' },
    { title: 'Emergency Leave', date: '10/10/24', status: 'Pending' },
    { title: 'Medical Leave', date: '10/10/24', status: 'Accepted' },
    { title: 'Now Well', date: '10/10/24', status: 'Pending' },
    { title: 'Medical Leave', date: '10/10/24', status: 'Accepted' },
    { title: 'Emergency Leave', date: '10/10/24', status: 'Accepted' },
    { title: 'Now Well', date: '10/10/24', status: 'Pending' },
  ];

  notices = [
    {
      name: 'Admin',
      message: 'Lorem Ipsum is simply dummy text of the printing and typesetti',
      date: '25 Jan 2024',
      image: 'assets/images/thumbs/notice-board-img1.png',
    },
    {
      name: 'Kathryn Murphy',
      message:
        'Lorem Ipsum is simply dummy text of the printing and typesett ing industry Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      date: '25 Jan 2024',
      image: 'assets/images/thumbs/notice-board-img2.png',
    },
    {
      name: 'Admin',
      message: 'Lorem Ipsum is simply dummy text of the printing and typesetti',
      date: '25 Jan 2024',
      image: 'assets/images/thumbs/notice-board-img3.png',
    },
    {
      name: 'John Doe',
      message:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum voluptas corporis qui dolore est odit officia fuga?',
      date: '25 Jan 2024',
      image: 'assets/images/thumbs/notice-board-img2.png',
    },
  ];

   events = [
    {
      time: '09:00 - 09:45',
      ampm: 'AM',
      title: 'Marketing Strategy Kickoff',
      lead: 'Robert Fox',
      color: 'border-purple-600'
    },
    {
      time: '11:15 - 12:00',
      ampm: 'AM',
      title: 'Product Design Brainstorm',
      lead: 'Leslie Alexander',
      color: 'border-warning-600'
    },
    {
      time: '02:00 - 03:00',
      ampm: 'PM',
      title: 'Client Feedback Review',
      lead: 'Courtney Henry',
      color: 'border-blue-600'
    },
    {
      time: '04:15 - 05:00',
      ampm: 'PM',
      title: 'Sprint Planning & Task Allocation',
      lead: 'Eleanor Pena',
      color: 'border-success-600'
    },
    {
      time: '01:15 - 02:00',
      ampm: 'PM',
      title: 'Client Feedback Review',
      lead: 'John',
      color: 'border-primary-600'
    }
  ];

  ngOnDestroy() {
    // Clean up if needed
  }
}