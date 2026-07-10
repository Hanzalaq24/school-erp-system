import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BreadcrumbMain } from '../../layouts/breadcrumb-main/breadcrumb-main';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexStroke,
  ApexFill,
  ApexPlotOptions,
  ApexDataLabels,
  ApexXAxis,
  ApexGrid,
  ApexTooltip,
  ApexNonAxisChartSeries,
  ApexResponsive,
} from 'ng-apexcharts';
import { FormsModule } from '@angular/forms';

export type MiniChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  stroke?: ApexStroke;
  fill?: ApexFill;
  plotOptions?: ApexPlotOptions;
  dataLabels?: ApexDataLabels;
  xaxis?: ApexXAxis;
};

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  colors: string[];
  responsive: ApexResponsive[];
  legend: any;
  plotOptions: ApexPlotOptions;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
};

@Component({
  selector: 'app-index-5',
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbMain, NgApexchartsModule, FormsModule, IconifyIconComponent],
  templateUrl: './index-5.html',
  styleUrl: './index-5.css',
  
})
export class Index5 implements AfterViewInit, OnDestroy {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.chartOptions = {
      series: [350, 320, 875, 340],
      chart: {
        type: 'donut',
        height: 220,
      },
      labels: ['Social Media', 'Google Search', 'Organic Search', 'Referrals'],
      colors: ['#487fff', '#8b5cf6', '#ffb703', '#28c76f'],
      legend: {
        show: false,
      },
      plotOptions: {
        pie: {
          donut: {
            size: '60%',
          },
        },
      },
      stroke: {
        show: false, // slices vachche no space remove
      },
      dataLabels: {
        enabled: false, // aa karta badha percentage text gayab thai jase
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: { width: 200 },
          },
        },
      ],
    };
  }

  pageTitle = 'Dashboard';
  pageDesc =
    'LMS -> Manage courses, students, assignments and performance metrics in one centralized LMS Dashboard..';

  filter = 'Yearly';

  activities = [
    { label: 'Organic Search', value: 875, colorClass: 'bg-primary-600' },
    { label: 'Referrals', value: 350, colorClass: 'bg-warning-600' },
    { label: 'Social Media', value: 320, colorClass: 'bg-success' },
    { label: 'Google Search', value: 340, colorClass: 'bg-purple' },
  ];

  public chartOptions!: ChartOptions;

  students = [
    {
      name: 'Brooklyn Simmons',
      class: 'Six',
      marks: 20,
      image: 'assets/images/thumbs/avatar-img1.png',
      colorClass: 'stroke-blue',
    },
    {
      name: 'Floyd Miles',
      class: 'Seven',
      marks: 35,
      image: 'assets/images/thumbs/avatar-img2.png',
      colorClass: 'stroke-red',
    },
    {
      name: 'Courtney Henry',
      class: 'Eight',
      marks: 45,
      image: 'assets/images/thumbs/avatar-img2.png',
      colorClass: 'stroke-warning',
    },
    {
      name: 'Kathryn Murphy',
      class: 'Nine',
      marks: 65,
      image: 'assets/images/thumbs/avatar-img4.png',
      colorClass: 'stroke-green',
    },
    {
      name: 'Annette Black',
      class: 'Ten',
      marks: 65,
      image: 'assets/images/thumbs/avatar-img5.png',
      colorClass: 'stroke-blue',
    },
  ];

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initRadialProgress();
    }
  }

  initRadialProgress() {
    const circles = document.querySelectorAll('.radial-progress');

    circles.forEach((svg: any) => {
      const percent = svg.getAttribute('data-percentage');
      const radius = 35;
      const circumference = 2 * Math.PI * radius;
      const offset = circumference - (percent / 100) * circumference;

      const circle = svg.querySelector('.complete');
      if (circle) {
        circle.style.strokeDasharray = `${circumference}`;
        circle.style.strokeDashoffset = `${offset}`;
      }
    });
  }

  // ================= ENROLLED COURSES (LINE) =================
  enrolledChart: {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    stroke: ApexStroke;
    fill: ApexFill;
    colors: string[];
  } = {
      series: [{ data: [10, 15, 12, 18, 14, 20, 16, 19, 17, 22] }],
      chart: {
        type: 'area',
        height: 80,
        sparkline: { enabled: true },
      },
      stroke: {
        curve: 'smooth',
        width: 2,
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 0.4,
          opacityFrom: 0.6,
          opacityTo: 0.05,
          stops: [0, 90, 100],
        },
      },
      colors: ['#175ad0'],
    };

  // ================= STUDENTS (BAR) =================
  studentsChart: {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    plotOptions: ApexPlotOptions;
    colors: string[];
  } = {
      series: [{ data: [30, 20, 40, 45, 25] }],
      chart: {
        type: 'bar',
        height: 80,
        sparkline: { enabled: true },
      },
      plotOptions: {
        bar: {
          columnWidth: '50%',
          borderRadius: 4,
        },
      },
      colors: ['#8247ff'],
    };

  // ================= COURSES (BAR) =================
  coursesChart: {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    plotOptions: ApexPlotOptions;
    colors: string[];
  } = {
      series: [{ data: [20, 15, 30, 28, 18] }],
      chart: {
        type: 'bar',
        height: 80,
        sparkline: { enabled: true },
      },
      plotOptions: {
        bar: {
          columnWidth: '50%',
          borderRadius: 4,
        },
      },
      colors: ['#feac3b'],
    };

  // ================= EARNINGS (LINE) =================
  earningsChart: {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    stroke: ApexStroke;
    fill: ApexFill;
    colors: string[];
  } = {
      series: [{ data: [40, 30, 45, 35, 50, 42, 55, 48] }],
      chart: {
        type: 'area',
        height: 80,
        sparkline: { enabled: true },
      },
      stroke: {
        curve: 'smooth',
        width: 2,
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 0.4,
          opacityFrom: 0.6,
          opacityTo: 0.05,
          stops: [0, 90, 100],
        },
      },
      colors: ['#02b254'],
    };

  earningStatisticChart: {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    xaxis: ApexXAxis;
    dataLabels: ApexDataLabels;
    stroke: ApexStroke;
    fill: ApexFill;
    grid: ApexGrid;
    tooltip: ApexTooltip;
    colors: string[];
  } = {
      series: [
        {
          name: 'Earnings',
          data: [100, 450, 300, 500, 90, 300, 450, 150, 450, 100, 250, 150],
        },
      ],

      chart: {
        type: 'area',
        height: 300,
        toolbar: { show: false },
      },

      colors: ['#16a085'],

      dataLabels: {
        enabled: false,
      },

      stroke: {
        curve: 'stepline',
        width: 2,
      },

      fill: {
        type: 'solid',
        opacity: 0.1,
      },

      grid: {
        strokeDashArray: 4,
        padding: {
          left: 10,
          right: 10,
        },
      },

      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec',
        ],
      },

      tooltip: {
        y: {
          formatter: (val) => '$' + val,
        },
      },
    };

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

  sessions = [
    {
      name: 'Cameron Williamson',
      subject: 'English',
      date: '15 Jun 2025',
      time: '12:30 PM',
      image: 'assets/images/thumbs/session-img1.png',
    },
    {
      name: 'Kristin Watson',
      subject: 'English',
      date: '15 Jun 2025',
      time: '12:30 PM',
      image: 'assets/images/thumbs/session-img2.png',
    },
    {
      name: 'Kristin Watson',
      subject: 'English',
      date: '15 Jun 2025',
      time: '12:30 PM',
      image: 'assets/images/thumbs/session-img2.png',
    },
    {
      name: 'Cameron Williamson',
      subject: 'English',
      date: '15 Jun 2025',
      time: '12:30 PM',
      image: 'assets/images/thumbs/session-img1.png',
    },
  ];

  instructors = [
    {
      name: 'Dianne Russell',
      agentId: '36254',
      image: 'assets/images/users/user1.png',
      reviews: 25,
      rating: 5,
    },
    {
      name: 'Wade Warren',
      agentId: '36254',
      image: 'assets/images/users/user2.png',
      reviews: 25,
      rating: 5,
    },
    {
      name: 'Albert Flores',
      agentId: '36254',
      image: 'assets/images/users/user3.png',
      reviews: 25,
      rating: 5,
    },
    {
      name: 'Bessie Cooper',
      agentId: '36254',
      image: 'assets/images/users/user4.png',
      reviews: 25,
      rating: 5,
    },
    {
      name: 'Arlene McCoy',
      agentId: '36254',
      image: 'assets/images/users/user5.png',
      reviews: 25,
      rating: 5,
    },
  ];

  courses = [
    {
      invoice: '#829776',
      student: 'John Doe',
      course: 'Scorm drawing course',
      amount: '$29.00',
      payment: 'PayPal',
      date: '04 Feb, 2025',
    },
    {
      invoice: '#829777',
      student: 'Emily Carter',
      course: 'Advanced UI/UX Design',
      amount: '$49.00',
      payment: 'Stripe',
      date: '06 Feb, 2025',
    },
    {
      invoice: '#829778',
      student: 'Michael Smith',
      course: 'Full-Stack Development',
      amount: '$79.00',
      payment: 'MasterCard',
      date: '08 Feb, 2025',
    },
    {
      invoice: '#829779',
      student: 'Sarah Johnson',
      course: 'Digital Marketing Pro',
      amount: '$39.00',
      payment: 'Visa',
      date: '10 Feb, 2025',
    },
    {
      invoice: '#829780',
      student: 'David Wilson',
      course: 'Laravel API Development',
      amount: '$59.00',
      payment: 'PayPal',
      date: '12 Feb, 2025',
    },
  ];

  ngOnDestroy() {
    // Clean up if needed
  }
}