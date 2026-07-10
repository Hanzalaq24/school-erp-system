import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BreadcrumbMain } from '../../layouts/breadcrumb-main/breadcrumb-main';
import { NgApexchartsModule } from 'ng-apexcharts';
import { Component, ViewChild, OnDestroy } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexStroke,
  ApexDataLabels,
  ApexFill,
  ApexTooltip,
  ApexLegend,
  ChartComponent,
} from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  fill: ApexFill;
  tooltip: ApexTooltip;
  legend: ApexLegend;
  colors: string[];
};

@Component({
  selector: 'app-index-4',
  imports: [CommonModule, RouterModule, BreadcrumbMain, NgApexchartsModule, IconifyIconComponent],
  templateUrl: './index-4.html',
  styleUrl: './index-4.css',
  
})
export class Index4 implements OnDestroy {
  pageTitle = 'Dashboard';
  pageDesc = 'Parent → Track student progress, attendance, and academic performance in one place.';

  @ViewChild('chart') chart!: ChartComponent;
  public chartOptions!: ChartOptions;

  avgAttendance = 200;
  avgExamScore = 500;

  constructor() {
    this.chartOptions = {
      series: [
        {
          name: 'Free Course',
          data: [45, 34, 54, 31, 47, 28, 54, 49, 56],
        },
        {
          name: 'Paid Course',
          data: [11, 19, 14, 25, 22, 59, 39, 47, 25],
        },
      ],

      chart: {
        type: 'area',
        height: 320,
        toolbar: { show: false },
      },

      colors: ['#3b82f6', '#f59e0b'],

      dataLabels: {
        enabled: false,
      },

      stroke: {
        curve: 'smooth',
        width: 3,
      },

      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.4,
          opacityTo: 0.1,
        },
      },

      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
      },

      legend: {
        show: false, // top custom legend already in UI
      },

      tooltip: {
        enabled: true,
      },
    };
  }

  kids = [
    {
      name: 'Seth Hallam',
      admissionNo: 'AD1256589',
      rollNo: '10',
      image: 'assets/images/thumbs/student-details-img.png',
      class: 'Class 6 (2025-26)',
      section: 'A',
      gender: 'Male',
      dob: '10 Nov 2006',
      academicYear: 'Jun 2025/2026',
    },
    {
      name: 'Seth Hallam',
      admissionNo: 'AD1256590',
      rollNo: '12',
      image: 'assets/images/thumbs/student-details-img.png',
      class: 'Class 5 (2025-26)',
      section: 'B',
      gender: 'Male',
      dob: '12 Oct 2007',
      academicYear: 'Jun 2025/2026',
    },
  ];

  
  classes = [
    {
      title: 'Emergency Leave',
      date: '10/10/24',
      status: 'Pending'
    },
    {
      title: 'Medical Leave',
      date: '10/10/24',
      status: 'Accepted'
    },
    {
      title: 'Now Well',
      date: '10/10/24',
      status: 'Pending'
    },
    {
      title: 'Medical Leave',
      date: '10/10/24',
      status: 'Accepted'
    },
    {
      title: 'Now Well',
      date: '10/10/24',
      status: 'Pending'
    },
    {
      title: 'Emergency Leave',
      date: '10/10/24',
      status: 'Pending'
    },
    {
      title: 'Medical Leave',
      date: '10/10/24',
      status: 'Accepted'
    },
    {
      title: 'Now Well',
      date: '10/10/24',
      status: 'Pending'
    }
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

   results = [
    {
      id: 'AD52365',
      examName: 'Class Test',
      subject: 'English',
      grade: 'A',
      marks: '95%',
      cgpa: '4.2',
      status: 'Pass'
    },
    {
      id: 'AD52365',
      examName: 'First Semester',
      subject: 'Chemistry',
      grade: 'A',
      marks: '80%',
      cgpa: '3.2',
      status: 'Pass'
    },
    {
      id: 'AD52365',
      examName: 'Class Test',
      subject: 'Accounting',
      grade: 'C',
      marks: '60%',
      cgpa: '3.9',
      status: 'Pass'
    },
    {
      id: 'AD52365',
      examName: 'First Semester',
      subject: 'Chemistry',
      grade: 'A',
      marks: '80%',
      cgpa: '3.2',
      status: 'Pass'
    },
    {
      id: 'AD52365',
      examName: 'Class Test',
      subject: 'English',
      grade: 'F',
      marks: '30%',
      cgpa: '2.5',
      status: 'Fail'
    }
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
     {
      name: 'Kathryn Murphy',
      message:
        'Lorem Ipsum is simply dummy text of the printing and typesett ing industry Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      date: '25 Jan 2024',
      image: 'assets/images/thumbs/notice-board-img2.png',
    },
  ];

  widgets = [
    {
      title: 'Due Fees',
      value: '$500',
      percent: '10%',
      changeText: '+5 This Month',
      icon: 'assets/images/icons/parent-widget-icon1.png',

      cardBg: 'gradient-bg-end-12',
      circleBg: 'bg-warning-600',
      trendColor: 'text-success-main',
      trendIcon: 'ri-arrow-up-s-fill',
    },
    {
      title: 'Due Fees',
      value: '$500',
      percent: '10%',
      changeText: '+5 This Month',
      icon: 'assets/images/icons/parent-widget-icon1.png',

      cardBg: 'gradient-bg-end-13',
      circleBg: 'bg-blue-600',
      trendColor: 'text-success-main',
      trendIcon: 'ri-arrow-up-s-fill',
    },
    {
      title: 'Due Fees',
      value: '$500',
      percent: '10%',
      changeText: '+5 This Month',
      icon: 'assets/images/icons/parent-widget-icon1.png',

      cardBg: 'gradient-bg-end-14',
      circleBg: 'bg-purple-600',
      trendColor: 'text-success-main',
      trendIcon: 'ri-arrow-up-s-fill',
    },
    {
      title: 'Due Fees',
      value: '$500',
      percent: '10%',
      changeText: '+5 This Month',
      icon: 'assets/images/icons/parent-widget-icon1.png',

      cardBg: 'gradient-bg-end-15',
      circleBg: 'bg-primary-600',
      trendColor: 'text-success-main',
      trendIcon: 'ri-arrow-up-s-fill',
    },
  ];

  ngOnDestroy() {
    // Clean up if needed
  }
}