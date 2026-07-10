export interface DashboardCard {
  title: string;
  value: string | number;
  percent: string;
  change: string;
  icon: string;
  bg: string;
  gradient: string;
}

export interface AttendanceStat {
  label: string;
  percent: number;
  color: string;
}

export interface DashboardNotice {
  name: string;
  text: string;
  date: string;
  img: string;
}

export interface LeaveRequestSummary {
  name: string;
  role: string;
  days: string;
  date: string;
  img: string;
}

export interface UpcomingEvent {
  time: string;
  ampm: string;
  title: string;
  lead: string;
  color: string;
}

export interface StudentScore {
  name: string;
  class: string;
  image: string;
  marks: number;
}
