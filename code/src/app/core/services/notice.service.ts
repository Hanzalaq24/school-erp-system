import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface NoticeRecord {
  id: string;
  date: string;
  title: string;
  description: string;
  selected?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NoticeService {
  private notices$ = new BehaviorSubject<NoticeRecord[]>([
    { id: '01', date: '01 Feb 2025', title: 'General Notice', description: 'School-wide updates, reminders, and holiday schedules.' },
    { id: '02', date: '12 Mar 2025', title: 'Annual Sports Day', description: 'Details regarding sports competitions and event schedule.' },
    { id: '03', date: '05 Jun 2025', title: 'Environment Day', description: 'Tree plantation and awareness program details.' },
    { id: '04', date: '18 Nov 2025', title: 'PTM Meeting', description: 'Invitation for all parents to discuss student progress.' },
    { id: '05', date: '22 Jan 2026', title: 'Exam Schedule', description: 'Timetable for the upcoming mid-term examinations.' },
    { id: '06', date: '09 Jul 2026', title: 'Summer Camp', description: 'Information about summer camp activities and registration.' },
    { id: '07', date: '25 Oct 2026', title: 'Library Week', description: 'Encouraging students to participate in reading challenges.' },
    { id: '08', date: '14 Feb 2027', title: 'Science Fair', description: 'Details about the annual science exhibition projects.' },
    { id: '09', date: '10 Aug 2027', title: 'Covid-19 Guidelines', description: 'Health and safety measures for reopening the campus.' },
    { id: '10', date: '30 May 2028', title: 'Result Announcement', description: 'Publication of the final examination results.' },
    { id: '11', date: '15 Aug 2028', title: 'Independence Day', description: 'Celebration layout and flag hoisting timing.' }
  ]);

  getNotices(): Observable<NoticeRecord[]> {
    return this.notices$.asObservable();
  }

  addNotice(notice: NoticeRecord) {
    this.notices$.next([...this.notices$.value, notice]);
  }

  updateNotice(notice: NoticeRecord) {
    const current = this.notices$.value;
    const index = current.findIndex(n => n.id === notice.id);
    if (index !== -1) {
      current[index] = notice;
      this.notices$.next([...current]);
    }
  }

  deleteNotice(id: string) {
    this.notices$.next(this.notices$.value.filter(n => n.id !== id));
  }
}
