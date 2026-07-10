import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface AttendanceRecord {
  id: number;
  admissionNo?: string;
  name: string;
  rollNo?: string;
  class?: string;
  avatar: string;
  attendance: string;
  note: string;
  staffId?: string;
  designation?: string;
  department: string;
}

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {
  private studentAttendance$ = new BehaviorSubject<AttendanceRecord[]>([
    { id: 1, admissionNo: 'AD52365', name: 'Marvin McKinney', rollNo: '12', class: 'Class 1 (A)', avatar: 'assets/images/thumbs/avatar-img1.png', attendance: 'Present', note: '', department: 'Mathematics' },
    { id: 2, admissionNo: 'AD52366', name: 'Cody Fisher', rollNo: '8', class: 'Class 2 (B)', avatar: 'assets/images/thumbs/avatar-img2.png', attendance: 'Present', note: '', department: 'English' },
    { id: 3, admissionNo: 'AD52367', name: 'Jenny Wilson', rollNo: '9', class: 'Class 3 (C)', avatar: 'assets/images/thumbs/avatar-img3.png', attendance: 'Late', note: '', department: 'Physics' },
    { id: 4, admissionNo: 'AD52368', name: 'Guy Hawkins', rollNo: '5', class: 'Class 2 (A)', avatar: 'assets/images/thumbs/avatar-img4.png', attendance: 'Absent', note: 'Sick leave', department: 'Chemistry' },
    { id: 5, admissionNo: 'AD52369', name: 'Esther Howard', rollNo: '15', class: 'Class 3 (B)', avatar: 'assets/images/thumbs/avatar-img5.png', attendance: 'Present', note: '', department: 'Biology' },
    { id: 6, admissionNo: 'AD52370', name: 'Jane Cooper', rollNo: '18', class: 'Class 4 (A)', avatar: 'assets/images/thumbs/avatar-img6.png', attendance: 'Halfday', note: 'Medical appointment', department: 'Mathematics' },
    { id: 7, admissionNo: 'AD52371', name: 'Robert Fox', rollNo: '7', class: 'Class 4 (B)', avatar: 'assets/images/thumbs/avatar-img7.png', attendance: 'Present', note: '', department: 'Physics' },
    { id: 8, admissionNo: 'AD52372', name: 'Theresa Webb', rollNo: '11', class: 'Class 5 (A)', avatar: 'assets/images/thumbs/avatar-img8.png', attendance: 'Late', note: 'Traffic delay', department: 'English' },
    { id: 9, admissionNo: 'AD52373', name: 'Courtney Henry', rollNo: '14', class: 'Class 5 (B)', avatar: 'assets/images/thumbs/avatar-img9.png', attendance: 'Present', note: '', department: 'Chemistry' },
    { id: 10, admissionNo: 'AD52374', name: 'Wade Warren', rollNo: '10', class: 'Class 6 (A)', avatar: 'assets/images/thumbs/avatar-img6.png', attendance: 'Present', note: '', department: 'Biology' },
  ]);

  private staffAttendance$ = new BehaviorSubject<AttendanceRecord[]>([
    { id: 1, staffId: 'ST1245', name: 'Marvin McKinney', designation: 'Mathematics Teacher', department: 'Mathematics', avatar: 'assets/images/thumbs/avatar-img1.png', attendance: 'Present', note: '' },
    { id: 2, staffId: 'ST1246', name: 'Cody Fisher', designation: 'English Teacher', department: 'English', avatar: 'assets/images/thumbs/avatar-img2.png', attendance: 'Present', note: '' },
    { id: 3, staffId: 'ST1247', name: 'Jenny Wilson', designation: 'Library Assistant', department: 'Library', avatar: 'assets/images/thumbs/avatar-img3.png', attendance: 'Late', note: '' },
    { id: 4, staffId: 'ST1248', name: 'Guy Hawkins', designation: 'Lab Assistant', department: 'Science', avatar: 'assets/images/thumbs/avatar-img4.png', attendance: 'Absent', note: 'Sick leave' },
    { id: 5, staffId: 'ST1249', name: 'Esther Howard', designation: 'Admin Staff', department: 'Software', avatar: 'assets/images/thumbs/avatar-img5.png', attendance: 'Present', note: '' }
  ]);

  private teacherAttendance$ = new BehaviorSubject<AttendanceRecord[]>([
    { id: 1, admissionNo: 'TE52365', name: 'Marvin McKinney', class: 'Mathematics', avatar: 'assets/images/thumbs/teacher-avatar-img1.png', attendance: 'Present', note: '', department: 'Mathematics' },
    { id: 2, admissionNo: 'TE52366', name: 'Cody Fisher', class: 'Physics', avatar: 'assets/images/thumbs/teacher-avatar-img2.png', attendance: 'Present', note: '', department: 'Physics' },
    { id: 3, admissionNo: 'TE52367', name: 'Jenny Wilson', class: 'Biology', avatar: 'assets/images/thumbs/teacher-avatar-img3.png', attendance: 'Late', note: 'Traffic delay', department: 'Biology' }
  ]);

  getStudentAttendance(): Observable<AttendanceRecord[]> {
    return this.studentAttendance$.asObservable();
  }

  getTeacherAttendance(): Observable<AttendanceRecord[]> {
    return this.teacherAttendance$.asObservable();
  }

  getStaffAttendance(): Observable<AttendanceRecord[]> {
    return this.staffAttendance$.asObservable();
  }

  updateStudentAttendance(id: number, attendance: string, note?: string) {
    const current = this.studentAttendance$.value;
    const index = current.findIndex(s => s.id === id);
    if (index !== -1) {
      const item = current[index];
      if (item) {
        if (attendance) current[index] = { ...item, attendance };
        if (note !== undefined) current[index] = { ...item, note };
        this.studentAttendance$.next([...current]);
      }
    }
  }

  updateTeacherAttendance(id: number, attendance: string, note?: string) {
    const current = this.teacherAttendance$.value;
    const index = current.findIndex(t => t.id === id);
    if (index !== -1) {
      const item = current[index];
      if (item) {
        if (attendance) current[index] = { ...item, attendance };
        if (note !== undefined) current[index] = { ...item, note };
        this.teacherAttendance$.next([...current]);
      }
    }
  }

  updateStaffAttendance(id: number, attendance: string, note?: string) {
    const current = this.staffAttendance$.value;
    const index = current.findIndex(s => s.id === id);
    if (index !== -1) {
      const item = current[index];
      if (item) {
        if (attendance) current[index] = { ...item, attendance };
        if (note !== undefined) current[index] = { ...item, note };
        this.staffAttendance$.next([...current]);
      }
    }
  }
}
