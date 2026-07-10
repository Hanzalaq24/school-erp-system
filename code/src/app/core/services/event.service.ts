import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface EventRecord {
  id: number;
  title: string;
  start: string;
  end: string;
  category: string;
  color?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private events$ = new BehaviorSubject<EventRecord[]>([
    { id: 1, title: 'Annual Sports Day', start: '2024-03-15', end: '2024-03-15', category: 'Sports', color: '#ffc107' },
    { id: 2, title: 'Science Fair', start: '2024-04-10', end: '2024-04-12', category: 'Academic', color: '#17a2b8' },
    { id: 3, title: 'Parent Teacher Meeting', start: '2024-05-05', end: '2024-05-05', category: 'General', color: '#28a745' },
    { id: 4, title: 'Cultural Program', start: '2024-06-20', end: '2024-06-20', category: 'Cultural', color: '#6610f2' },
  ]);

  getEvents(): Observable<EventRecord[]> {
    return this.events$.asObservable();
  }

  addEvent(event: EventRecord) {
    this.events$.next([...this.events$.value, event]);
  }

  updateEvent(event: EventRecord) {
    const current = this.events$.value;
    const index = current.findIndex(e => e.id === event.id);
    if (index !== -1) {
      current[index] = event;
      this.events$.next([...current]);
    }
  }

  deleteEvent(id: number) {
    this.events$.next(this.events$.value.filter(e => e.id !== id));
  }
}
