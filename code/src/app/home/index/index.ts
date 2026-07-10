import { DashboardCard, AttendanceStat, DashboardNotice, LeaveRequestSummary, UpcomingEvent, StudentScore } from '../../core/models/dashboard.model';
import { Component, NO_ERRORS_SCHEMA, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbMain } from '../../layouts';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
  ChartComponent,
  ApexNonAxisChartSeries,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexPlotOptions,
  ApexDataLabels,
  ApexStroke,
  ApexLegend,
} from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  plotOptions: ApexPlotOptions;
  dataLabels: ApexDataLabels;
  stroke: ApexStroke;
  legend: ApexLegend;
  colors: string[];
};

@Component({
  selector: 'app-index',
  standalone: true,
  imports: [CommonModule, BreadcrumbMain, NgApexchartsModule],
  templateUrl: './index.html',
  styleUrl: './index.css',
  schemas: [NO_ERRORS_SCHEMA],
})
export class Index implements OnInit {
  @ViewChild('chart') chart!: ChartComponent;
  public chartOptions!: ChartOptions;

  pageTitle = 'Dashboard';
  pageDesc = 'School → Manage your school, track attendance, expense, and net worth.';

  card: DashboardCard[] = [
    {
      title: 'Total Student',
      value: '20,000',
      percent: '10%',
      change: '+5 This Month',
      icon: 'assets/images/icons/dashboard-icon1.png',
      bg: 'bg-warning-600',
      gradient: 'gradient-bg-end-1',
    },
    {
      title: 'Total Student',
      value: '20,000',
      percent: '10%',
      change: '+5 This Month',
      icon: 'assets/images/icons/dashboard-icon2.png',
      bg: 'bg-blue-600',
      gradient: 'gradient-bg-end-2',
    },
    {
      title: 'Total Student',
      value: '20,000',
      percent: '10%',
      change: '+5 This Month',
      icon: 'assets/images/icons/dashboard-icon3.png',
      bg: 'bg-purple-600',
      gradient: 'gradient-bg-end-3',
    },
    {
      title: 'Total Student',
      value: '20,000',
      percent: '10%',
      change: '+5 This Month',
      icon: 'assets/images/icons/dashboard-icon4.png',
      bg: 'bg-primary-600',
      gradient: 'gradient-bg-end-4',
    },
    {
      title: 'Total Student',
      value: '20,000',
      percent: '10%',
      change: '+5 This Month',
      icon: 'assets/images/icons/dashboard-icon5.png',
      bg: 'bg-success-600',
      gradient: 'gradient-bg-end-5',
    },
    {
      title: 'Total Student',
      value: '20,000',
      percent: '10%',
      change: '+5 This Month',
      icon: 'assets/images/icons/dashboard-icon6.png',
      bg: 'bg-cyan-600',
      gradient: 'gradient-bg-end-6',
    },
  ];

  attendanceBars = [
    { color: 'bg-primary-600', width: 87 },
    { color: 'bg-warning-600', width: 40 },
    { color: 'bg-purple-600', width: 20 },
    { color: 'bg-success-600', width: 20 },
  ];

  attendanceList: AttendanceStat[] = [
    { label: 'Present', percent: 87, color: 'bg-primary-600' },
    { label: 'Absent', percent: 40, color: 'bg-warning-600' },
    { label: 'Late', percent: 20, color: 'bg-purple-600' },
    { label: 'Half day', percent: 20, color: 'bg-success-600' },
  ];

  // Revenue
  revenue = {
    totalFee: 500,
    collectedFee: 300,
  };

  // Notice Board
  notices: DashboardNotice[] = [
    {
      name: 'Admin',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetti',
      date: '25 Jan 2024',
      img: 'assets/images/thumbs/notice-board-img1.png',
    },
    {
      name: 'Kathryn Murphy',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      date: '25 Jan 2024',
      img: 'assets/images/thumbs/notice-board-img2.png',
    },
    {
      name: 'Admin',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetti',
      date: '25 Jan 2024',
      img: 'assets/images/thumbs/notice-board-img3.png',
    },
  ];

  // Leave Requests
  leaveRequests: LeaveRequestSummary[] = [
    {
      name: 'Darlene Robertson',
      role: 'English Teacher',
      days: '3 Days',
      date: '10 April',
      img: 'assets/images/thumbs/leave-request-img1.png',
    },
    {
      name: 'Esther Howard',
      role: 'English Teacher',
      days: '3 Days',
      date: '10 April',
      img: 'assets/images/thumbs/leave-request-img2.png',
    },
    {
      name: 'Kristin Watson',
      role: 'English Teacher',
      days: '3 Days',
      date: '10 April',
      img: 'assets/images/thumbs/leave-request-img3.png',
    },
  ];

  // Upcoming Events
  events: UpcomingEvent[] = [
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
  ];

  constructor() {
    this.chartOptions = {
      series: [
        {
          name: 'Total Fee',
          data: [25, 35, 50, 60, 26, 20, 40, 20, 50, 16, 10, 40],
        },
        {
          name: 'Collected Fee',
          data: [15, 16, 24, 30, 20, 15, 20, 10, 25, 10, 6, 20],
        },
      ],
      chart: {
        type: 'bar',
        height: 350,
        stacked: true,
        toolbar: { show: false },
      },
      colors: ['#25a194', '#ff7a2c'],
      plotOptions: {
        bar: {
          borderRadius: 4,
          columnWidth: '57%',
        },
      },
      dataLabels: {
        enabled: true,
      },
      stroke: {
        width: 0,
        colors: ['#fff'],
      },
      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'June',
          'July',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
        ],
      },
      legend: {
        show: false,
      },
    };
  }

  noticesone = [
    {
      name: 'Admin',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetti',
      date: '25 Jan 2024',
      img: 'assets/images/thumbs/notice-board-img1.png',
    },
    {
      name: 'Kathryn Murphy',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      date: '25 Jan 2024',
      img: 'assets/images/thumbs/notice-board-img2.png',
    },
    {
      name: 'Admin',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetti',
      date: '25 Jan 2024',
      img: 'assets/images/thumbs/notice-board-img3.png',
    },
    {
      name: 'John Doe',
      text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum voluptas corporis qui dolore est odit officia fuga?',
      date: '25 Jan 2024',
      img: 'assets/images/thumbs/notice-board-img2.png',
    },
  ];

  leaveRequestsone = [
    {
      name: 'Darlene Robertson',
      role: 'English Teacher',
      days: '3 Days',
      date: '10 April',
      img: 'assets/images/thumbs/leave-request-img1.png',
    },
    {
      name: 'Esther Howard',
      role: 'English Teacher',
      days: '3 Days',
      date: '10 April',
      img: 'assets/images/thumbs/leave-request-img2.png',
    },
    {
      name: 'Kristin Watson',
      role: 'English Teacher',
      days: '3 Days',
      date: '10 April',
      img: 'assets/images/thumbs/leave-request-img3.png',
    },
    {
      name: 'Leslie Alexander',
      role: 'English Teacher',
      days: '3 Days',
      date: '10 April',
      img: 'assets/images/thumbs/leave-request-img4.png',
    },
    {
      name: 'Dianne Russell',
      role: 'English Teacher',
      days: '3 Days',
      date: '10 April',
      img: 'assets/images/thumbs/leave-request-img5.png',
    },
    {
      name: 'Kristin Watson',
      role: 'English Teacher',
      days: '3 Days',
      date: '10 April',
      img: 'assets/images/thumbs/leave-request-img3.png',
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

  eventsone = [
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
    {
      time: '11:15 - 12:00',
      ampm: 'AM',
      title: 'Product Design Brainstorm',
      lead: 'Leslie Alexander',
      color: 'border-warning-600',
    },
  ];

  // ===== USER OVERVIEW DATA =====

  userRings = [
    {
      percent: 60,
      size: 170,
      bg: 'assets/images/icons/radial-bg1.png',
      positionClass: 'top-0 start-0',
    },
    {
      percent: 30,
      size: 144,
      bg: 'assets/images/icons/radial-bg2.png',
      positionClass: 'top-0 end-0 mt--36',
    },
    {
      percent: 10,
      size: 110,
      bg: 'assets/images/icons/radial-bg3.png',
      positionClass: 'bottom-0 start-50 translate-middle-x ms-48',
    },
  ];

  userStats = [
    {
      label: 'Student',
      value: 750,
      color: 'bg-success-600',
    },
    {
      label: 'Teacher',
      value: 56,
      color: 'bg-warning-600',
    },
    {
      label: 'Staffs',
      value: 15,
      color: 'bg-blue-600',
    },
  ];

  // ===== INCOME VS EXPENSE CHART =====

  incomeTotal = 500;
  expenseTotal = 300;

  public incomeExpenseOptions: any;

  ngOnInit() {
    this.initIncomeExpenseChart();
    this.initAdmissionChart();
  }

  initIncomeExpenseChart() {
    this.incomeExpenseOptions = {
      series: [
        {
          name: 'Income',
          data: [45, 35, 55, 32, 48, 30, 14, 51, 50],
        },
        {
          name: 'Expense',
          data: [11, 19, 14, 25, 21, 60, 39, 31, 25],
        },
      ],
      chart: {
        type: 'area',
        height: 240,
        toolbar: { show: false },
      },
      colors: ['#16a34a', '#f97316'], // 🟢 Green, 🟠 Orange

      dataLabels: {
        enabled: false,
      },

      stroke: {
        curve: 'stepline', // ⭐ IMPORTANT
        width: 2,
      },

      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 0.1,
          opacityFrom: 0.1,
          opacityTo: 0.01,
          stops: [0, 90, 100],
        },
      },

      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
      },

      yaxis: {
        min: 0,
        max: 70,
        tickAmount: 7,
        labels: {
          formatter: (val: number) => {
            return '$' + val + 'k';
          },
        },
      },

      tooltip: {
        shared: true,
        y: {
          formatter: (val: number) => {
            return '$' + val + 'k';
          },
        },
      },

      legend: {
        show: false, // because you already show custom legend on top
      },
    };
  }

  initAdmissionChart() {
    this.admissionChartOptions = {
      series: this.admissionStatsone.map((x) => x.value),
      chart: {
        type: 'donut',
        height: 260,
      },
      labels: this.admissionStatsone.map((x) => x.label),
      colors: ['#0a51ce', '#25a194', '#ff7a2c', '#009f5e'],
      plotOptions: {
        pie: {
          donut: {
            size: '63%',
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        show: false,
      },
    };
  }

  admissionStatsone = [
    { label: 'Health', value: 40 },
    { label: 'Business', value: 87 },
    { label: 'Lifestyle', value: 87 },
    { label: 'Entertainment', value: 30 },
  ];

  public admissionChartOptions!: {
    series: ApexNonAxisChartSeries;
    chart: ApexChart;
    labels: string[];
    colors: string[];
    plotOptions: ApexPlotOptions;
    dataLabels: ApexDataLabels;
    legend: ApexLegend;
  };

  // ===== TOP TEACHERS =====

  topTeachers = [
    {
      name: 'Theresa Webb',
      email: 'example@gmail.com',
      subject: 'Mathematics',
      img: 'assets/images/thumbs/top-teacher-img1.png',
    },
    {
      name: 'Darrell Steward',
      email: 'example@gmail.com',
      subject: 'Physics',
      img: 'assets/images/thumbs/top-teacher-img2.png',
    },
    {
      name: 'Jane Cooper',
      email: 'example@gmail.com',
      subject: 'Biology',
      img: 'assets/images/thumbs/top-teacher-img3.png',
    },
    {
      name: 'Savannah Nguyen',
      email: 'example@gmail.com',
      subject: 'English',
      img: 'assets/images/thumbs/top-teacher-img4.png',
    },
    {
      name: 'Eleanor Pena',
      email: 'example@gmail.com',
      subject: 'Math',
      img: 'assets/images/thumbs/top-teacher-img5.png',
    },
  ];

  // ===== NEW ADMISSIONS =====

  totalAdmissions = 50;

  admissionStats = [
    {
      label: 'English',
      value: 15,
      color: 'bg-success-600',
    },
    {
      label: 'Math',
      value: 15,
      color: 'bg-blue-600',
    },
    {
      label: 'Biology',
      value: 5,
      color: 'bg-warning-600',
    },
    {
      label: 'Physics',
      value: 10,
      color: 'bg-primary-600',
    },
  ];

  openDropdown: string | null = null;

  toggleDropdown(name: string) {
    if (this.openDropdown === name) {
      this.openDropdown = null; // close
    } else {
      this.openDropdown = name; // open new, auto close old
    }
  }

  getColorClass(marks: number): string {
    if (marks < 30) {
      return 'stroke-blue'; // 0 - 29
    } else if (marks < 40) {
      return 'stroke-red'; // 30 - 39
    } else if (marks < 60) {
      return 'stroke-warning'; // 40 - 59
    } else {
      return 'stroke-green'; // 60+
    }
  }

  students: StudentScore[] = [
    {
      name: 'Brooklyn Simmons',
      class: 'Six',
      image: 'assets/images/thumbs/avatar-img1.png',
      marks: 20,
      // color: 'stroke-blue'
    },
    {
      name: 'Floyd Miles',
      class: 'Seven',
      image: 'assets/images/thumbs/avatar-img2.png',
      marks: 35,
      // color: 'stroke-red'
    },
    {
      name: 'Courtney Henry',
      class: 'Eight',
      image: 'assets/images/thumbs/avatar-img2.png',
      marks: 45,
      // color: 'stroke-warning'
    },
    {
      name: 'Kathryn Murphy',
      class: 'Nine',
      image: 'assets/images/thumbs/avatar-img4.png',
      marks: 65,
      // color: 'stroke-green'
    },
    {
      name: 'Annette Black',
      class: 'Ten',
      image: 'assets/images/thumbs/avatar-img5.png',
      marks: 65,
      // color: 'stroke-blue'
    },
  ];


}