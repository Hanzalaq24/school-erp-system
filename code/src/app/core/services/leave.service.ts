import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { LeaveType } from '../models/leave.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private leaveTypes$ = new BehaviorSubject<LeaveType[]>([
    { id: 1, leaveType: 'Medical Leave', status: 'Active' },
    { id: 2, leaveType: 'Special Leave', status: 'Inactive' },
    { id: 3, leaveType: 'Casual Leave', status: 'Active' },
    { id: 4, leaveType: 'Sick Leave', status: 'Inactive' },
    { id: 5, leaveType: 'Maternity Leave', status: 'Active' },
    { id: 6, leaveType: 'Paternity Leave', status: 'Active' },
    { id: 7, leaveType: 'Annual Leave', status: 'Inactive' },
    { id: 8, leaveType: 'Emergency Leave', status: 'Active' },
    { id: 9, leaveType: 'Study Leave', status: 'Active' },
    { id: 10, leaveType: 'Unpaid Leave', status: 'Inactive' },
    { id: 11, leaveType: 'Compensatory Leave', status: 'Active' },
    { id: 12, leaveType: 'Bereavement Leave', status: 'Inactive' },
  ]);

  getLeaveTypes(): Observable<LeaveType[]> {
    return this.leaveTypes$.asObservable();
  }

  addLeaveType(data: LeaveType) {
    this.leaveTypes$.next([...this.leaveTypes$.value, data]);
  }

  updateLeaveType(data: LeaveType) {
    const current = this.leaveTypes$.value;
    const index = current.findIndex(t => t.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.leaveTypes$.next([...current]);
    }
  }

  deleteLeaveType(id: number) {
    this.leaveTypes$.next(this.leaveTypes$.value.filter(t => t.id !== id));
  }
}
