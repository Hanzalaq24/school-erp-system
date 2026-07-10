import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ClassRecord, SubjectRecord, ClassRoomRecord, SectionRecord } from '../models/classes.model';

@Injectable({
  providedIn: 'root'
})
export class AcademicService {
  private classes$ = new BehaviorSubject<ClassRecord[]>([
    { id: '01', name: 'Class 1', section: 'A, B, C, D', status: 'Active' },
    { id: '02', name: 'Class 2', section: 'A, B, C, D', status: 'Inactive' },
    { id: '03', name: 'Class 3', section: 'A, B, C, D', status: 'Active' },
    { id: '04', name: 'Class 4', section: 'A, B, C, D', status: 'Inactive' },
    { id: '05', name: 'Class 5', section: 'A, B, C, D', status: 'Active' },
    { id: '06', name: 'Class 6', section: 'A, B, C, D', status: 'Inactive' },
    { id: '07', name: 'Class 7', section: 'A, B, C, D', status: 'Active' },
    { id: '08', name: 'Class 8', section: 'A, B, C, D', status: 'Inactive' },
    { id: '09', name: 'Class 9', section: 'A, B, C, D', status: 'Active' },
    { id: '10', name: 'Class 10', section: 'A, B, C, D', status: 'Inactive' },
    { id: '11', name: 'Class 11', section: 'A, B, C, D', status: 'Active' },
    { id: '12', name: 'Class 12', section: 'A, B, C, D', status: 'Inactive' }
  ]);

  private sections$ = new BehaviorSubject<SectionRecord[]>([
    { id: 1, sl: '01', name: 'A', status: 'Active' },
    { id: 2, sl: '02', name: 'B', status: 'Inactive' },
    { id: 3, sl: '03', name: 'C', status: 'Active' },
    { id: 4, sl: '04', name: 'D', status: 'Inactive' },
    { id: 5, sl: '05', name: 'E', status: 'Active' },
    { id: 6, sl: '06', name: 'F', status: 'Inactive' },
    { id: 7, sl: '07', name: 'G', status: 'Active' },
    { id: 8, sl: '08', name: 'H', status: 'Inactive' },
    { id: 9, sl: '09', name: 'I', status: 'Active' },
    { id: 10, sl: '10', name: 'J', status: 'Inactive' },
  ]);

  private subjects$ = new BehaviorSubject<SubjectRecord[]>([
    { id: 1, sl: '01', name: 'English', subjectType: 'Theory', code: '101', status: 'Active' },
    { id: 2, sl: '02', name: 'Mathematics', subjectType: 'Theory', code: '102', status: 'Inactive' },
    { id: 3, sl: '03', name: 'Physics', subjectType: 'Practical', code: '103', status: 'Active' },
    { id: 4, sl: '04', name: 'Chemistry', subjectType: 'Practical', code: '104', status: 'Inactive' },
    { id: 5, sl: '05', name: 'Biology', subjectType: 'Practical', code: '105', status: 'Active' },
    { id: 6, sl: '06', name: 'History', subjectType: 'Theory', code: '106', status: 'Inactive' },
    { id: 7, sl: '07', name: 'Geography', subjectType: 'Theory', code: '107', status: 'Active' },
    { id: 8, sl: '08', name: 'ICT', subjectType: 'Practical', code: '108', status: 'Inactive' },
    { id: 9, sl: '09', name: 'Literature', subjectType: 'Theory', code: '109', status: 'Active' },
    { id: 10, sl: '10', name: 'Business', subjectType: 'Theory', code: '110', status: 'Inactive' },
  ]);

  private classRooms$ = new BehaviorSubject<ClassRoomRecord[]>([
    { id: 1, sl: '01', roomNo: '101', capacity: 40, status: 'Active' },
    { id: 2, sl: '02', roomNo: '102', capacity: 45, status: 'Inactive' },
    { id: 3, sl: '03', roomNo: '103', capacity: 35, status: 'Active' },
    { id: 4, sl: '04', roomNo: '104', capacity: 50, status: 'Inactive' },
    { id: 5, sl: '05', roomNo: '105', capacity: 40, status: 'Active' },
    { id: 6, sl: '06', roomNo: '106', capacity: 45, status: 'Inactive' },
    { id: 7, sl: '07', roomNo: '107', capacity: 35, status: 'Active' },
    { id: 8, sl: '08', roomNo: '108', capacity: 50, status: 'Inactive' },
    { id: 9, sl: '09', roomNo: '109', capacity: 40, status: 'Active' },
    { id: 10, sl: '10', roomNo: '110', capacity: 45, status: 'Inactive' },
  ]);

  getClasses(): Observable<ClassRecord[]> { return this.classes$.asObservable(); }
  getSections(): Observable<SectionRecord[]> { return this.sections$.asObservable(); }
  getSubjects(): Observable<SubjectRecord[]> { return this.subjects$.asObservable(); }
  getClassRooms(): Observable<ClassRoomRecord[]> { return this.classRooms$.asObservable(); }

  addClass(data: ClassRecord) { this.classes$.next([...this.classes$.value, data]); }
  updateClass(data: ClassRecord) {
    const current = this.classes$.value;
    const index = current.findIndex(c => c.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.classes$.next([...current]);
    }
  }
  deleteClass(id: string) { this.classes$.next(this.classes$.value.filter(c => c.id !== id)); }

  addSection(data: SectionRecord) { this.sections$.next([...this.sections$.value, data]); }
  updateSection(data: SectionRecord) {
    const current = this.sections$.value;
    const index = current.findIndex(s => s.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.sections$.next([...current]);
    }
  }
  deleteSection(id: number) { this.sections$.next(this.sections$.value.filter(s => s.id !== id)); }

  addSubject(data: SubjectRecord) { this.subjects$.next([...this.subjects$.value, data]); }
  updateSubject(data: SubjectRecord) {
    const current = this.subjects$.value;
    const index = current.findIndex(s => s.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.subjects$.next([...current]);
    }
  }
  deleteSubject(id: number) { this.subjects$.next(this.subjects$.value.filter(s => s.id !== id)); }

  addClassRoom(data: ClassRoomRecord) { this.classRooms$.next([...this.classRooms$.value, data]); }
  updateClassRoom(data: ClassRoomRecord) {
    const current = this.classRooms$.value;
    const index = current.findIndex(r => r.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.classRooms$.next([...current]);
    }
  }
  deleteClassRoom(id: number) { this.classRooms$.next(this.classRooms$.value.filter(r => r.id !== id)); }
}
