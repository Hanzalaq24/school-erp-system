import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BreadcrumbMain } from '../../layouts/breadcrumb-main/breadcrumb-main';
import { Component, ViewChild, OnDestroy } from '@angular/core';
import { ApexNonAxisChartSeries, ApexChart, ApexResponsive, ApexPlotOptions, ApexLegend, ApexDataLabels, ApexStroke } from 'ng-apexcharts';
import { ChartComponent } from 'ng-apexcharts';
import { NgApexchartsModule } from 'ng-apexcharts';
import { FormsModule } from '@angular/forms';

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
  legend: ApexLegend;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  colors: string[];
  stroke: ApexStroke;
};

@Component({
  selector: 'app-index-3',
  imports: [CommonModule, RouterModule, BreadcrumbMain, NgApexchartsModule, FormsModule, IconifyIconComponent],
  templateUrl: './index-3.html',
  styleUrl: './index-3.css',
  
})
export class Index3 implements OnDestroy {
  pageTitle = 'Dashboard';
  pageDesc =
    'Teacher -> Manage courses, students, and assignments efficiently from a centralized teacher.';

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

  @ViewChild('chart') chart!: ChartComponent;

  public chartOptions!: ChartOptions;

  attendance = [
    { label: 'Registration', value: 200, color: '#3b82f6' },
    { label: 'Total Visitors', value: 300, color: '#a855f7' },
    { label: 'Total Page View', value: 500, color: '#f59e0b' },
    { label: 'Registration', value: 172, color: '#22c55e' },
  ];

  constructor() {
    this.chartOptions = {
      series: this.attendance.map((a) => a.value),
      chart: {
        type: 'donut',
        height: 360,
      },
      labels: this.attendance.map((a) => a.label),
      colors: this.attendance.map((a) => a.color),

      legend: {
        show: false, // RIGHT SIDE LIST HIDE
      },

      dataLabels: {
        enabled: false, // Values on chart hide
      },

      plotOptions: {
        pie: {
          donut: {
            size: '65%',
            labels: {
              show: false,
              name: { show: false },
              value: { show: false },
              total: { show: false },
            },
          },
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: { width: 200 },
            legend: { position: 'bottom' },
          },
        },
      ],
      stroke: {
        show: false,
      },
    };
  }

  teacher = {
    name: 'Courtney Henry',
    class: '1-A, V-B',
    subject: 'Physics',
    image: 'assets/images/thumbs/edit-profile-img.png',
    bg: 'assets/images/bg/edit-profile-bg.png',
  };

  widgets = [
    {
      title: 'Total Students',
      value: '3,500',
      bg: 'bg-purple-100',
      border: 'border-purple-300 bg-purple-200',
      icon: 'assets/images/icons/teacher-widget-icon1.png',
    },
    {
      title: 'Total Students',
      value: '3,500',
      bg: 'bg-success-100',
      border: 'border-success-300 bg-success-200',
      icon: 'assets/images/icons/teacher-widget-icon2.png',
    },
    {
      title: 'Total Students',
      value: '3,500',
      bg: 'bg-primary-100',
      border: 'border-primary-300 bg-primary-200',
      icon: 'assets/images/icons/teacher-widget-icon3.png',
    },
    {
      title: 'Total Students',
      value: '3,500',
      bg: 'bg-danger-100',
      border: 'border-danger-300 bg-danger-200',
      icon: 'assets/images/icons/teacher-widget-icon4.png',
    },
  ];

  events = [
    {
      time: '09:00 - 09:45',
      ampm: 'AM',
      title: 'Marketing Strategy Kickoff',
      lead: 'Robert Fox',
      color: 'border-purple-600',
    },
    {
      time: '11:15 - 12:00',
      ampm: 'AM',
      title: 'Product Design Brainstorm',
      lead: 'Leslie Alexander',
      color: 'border-warning-600',
    },
    {
      time: '02:00 - 03:00',
      ampm: 'PM',
      title: 'Client Feedback Review',
      lead: 'Courtney Henry',
      color: 'border-blue-600',
    },
    {
      time: '04:15 - 05:00',
      ampm: 'PM',
      title: 'Sprint Planning & Task Allocation',
      lead: 'Eleanor Pena',
      color: 'border-success-600',
    },
    {
      time: '01:15 - 02:00',
      ampm: 'PM',
      title: 'Client Feedback Review',
      lead: 'John',
      color: 'border-primary-600',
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

   students = [
    {
      admissionNo: 'AD45231',
      name: 'Wade Warren',
      roll: '08',
      class: 'Class 2 (B)',
      marks: '88%',
      cgpa: '3.9',
      status: 'Pass',
      image: 'assets/images/thumbs/avatar-img2.png'
    },
    {
      admissionNo: 'AD67452',
      name: 'Brooklyn Simmons',
      roll: '15',
      class: 'Class 3 (A)',
      marks: '72%',
      cgpa: '3.1',
      status: 'Pass',
      image: 'assets/images/thumbs/avatar-img3.png'
    },
    {
      admissionNo: 'AD98214',
      name: 'Darlene Robertson',
      roll: '20',
      class: 'Class 4 (C)',
      marks: '54%',
      cgpa: '2.4',
      status: 'Fail',
      image: 'assets/images/thumbs/avatar-img4.png'
    },
    {
      admissionNo: 'AD76133',
      name: 'Theresa Webb',
      roll: '11',
      class: 'Class 5 (A)',
      marks: '41%',
      cgpa: '1.9',
      status: 'Fail',
      image: 'assets/images/thumbs/avatar-img5.png'
    },
    {
      admissionNo: 'AD33578',
      name: 'Arlene McCoy',
      roll: '06',
      class: 'Class 1 (C)',
      marks: '91%',
      cgpa: '4.0',
      status: 'Pass',
      image: 'assets/images/thumbs/avatar-img6.png'
    }
  ];

  ngOnDestroy() {
    // Clean up if needed
  }
}