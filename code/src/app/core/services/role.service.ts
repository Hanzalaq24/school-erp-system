import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface AssignedRole {
  id: number;
  date: string;
  roleName: string;
  features: string;
}

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private roles$ = new BehaviorSubject<AssignedRole[]>([
    { id: 1, date: '05 Jan 2018', roleName: 'Administrator', features: 'User Management, System Settings, Notifications' },
    { id: 2, date: '12 Mar 2019', roleName: 'Accountant', features: 'Payroll, Ledger Management, Expense Tracking' },
    { id: 3, date: '22 Jul 2020', roleName: 'Teacher', features: 'Class Management, Attendance, Student Reports' },
    { id: 4, date: '09 Sep 2017', roleName: 'Librarian', features: 'Book Records, Issue/Return, Fine Collection' },
    { id: 5, date: '15 Nov 2021', roleName: 'Receptionist', features: 'Visitor Entry, Call Handling, Appointment Scheduling' },
    { id: 6, date: '10 Dec 2016', roleName: 'HR Manager', features: 'Staff Management, Recruitment, Attendance Control' },
    { id: 7, date: '03 Apr 2022', roleName: 'IT Support', features: 'Technical Support, Software Maintenance, Network Issues' },
    { id: 8, date: '18 Jun 2020', roleName: 'Parent', features: 'Student Monitoring, Fee Checking, Communication' },
    { id: 9, date: '25 Aug 2019', roleName: 'Student', features: 'Online Classes, Exam Portal, Assignments' },
    { id: 10, date: '14 Oct 2018', roleName: 'Exam Coordinator', features: 'Exam Schedule, Question Papers, Result Publishing' },
  ]);

  getRoles(): Observable<AssignedRole[]> {
    return this.roles$.asObservable();
  }

  addRole(role: AssignedRole) {
    this.roles$.next([...this.roles$.value, role]);
  }

  updateRole(role: AssignedRole) {
    const current = this.roles$.value;
    const index = current.findIndex(r => r.id === role.id);
    if (index !== -1) {
      current[index] = role;
      this.roles$.next([...current]);
    }
  }

  deleteRole(id: number) {
    this.roles$.next(this.roles$.value.filter(r => r.id !== id));
  }
}
