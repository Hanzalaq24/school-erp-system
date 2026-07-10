import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Student } from '../models/student.model';

export interface Category {
  id: number;
  name: string;
  status: 'Active' | 'Inactive' | 'Suspend' | 'Transfer' | 'Leave' | 'Graduate' | 'Dropout' | 'Expelled' | 'Deceased' | 'Other';
}

export interface CertificateData {
  id: number;
  name: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students$ = new BehaviorSubject<Student[]>([
    { admissionNo: 'AD52365', name: 'Kathryn Murphy', rollNo: 12, class: 'Class 1 (A)', dob: '05 May 2012', gender: 'Male', mobile: '209.555.0104', category: 'General', status: 'Active', avatar: 'assets/images/thumbs/avatar-img1.png' },
    { admissionNo: 'AD52366', name: 'Floyd Miles', rollNo: 1, class: 'Class 2 (B)', dob: '05 May 2012', gender: 'Female', mobile: '209.555.0104', category: 'Special', status: 'Inactive', avatar: 'assets/images/thumbs/avatar-img2.png' },      
  ]);

  private suspendedStudents$ = new BehaviorSubject<Student[]>([
    { admissionNo: 'AD52367', name: 'Jenny Wilson', rollNo: 9, class: 'Class 7 (C)', dob: '19 Sep 2010', gender: 'Female', mobile: '206.211.4567', category: 'General', status: 'Suspend', avatar: 'assets/images/thumbs/avatar-img7.png' },
    { admissionNo: 'AD52368', name: 'Courtney Henry', rollNo: 5, class: 'Class 4 (C)', dob: '05 May 2012', gender: 'Female', mobile: '209.555.0104', category: 'Special', status: 'Inactive', avatar: 'assets/images/thumbs/avatar-img4.png' },
    { admissionNo: 'AD52369', name: 'Courtney Henry', rollNo: 5, class: 'Class 4 (C)', dob: '05 May 2012', gender: 'Female', mobile: '209.555.0104', category: 'Special', status: 'Inactive', avatar: 'assets/images/thumbs/avatar-img4.png' },

  ]);

  private categories$ = new BehaviorSubject<Category[]>([
    { id: 1, name: 'General', status: 'Active' },
    { id: 2, name: 'Special', status: 'Inactive' },
    { id: 3, name: 'Suspend', status: 'Suspend' },
    { id: 4, name: 'Transfer', status: 'Transfer' },
    { id: 5, name: 'Leave', status: 'Leave' },
    { id: 6, name: 'Graduate', status: 'Graduate' },
    { id: 7, name: 'Dropout', status: 'Dropout' },
    { id: 8, name: 'Expelled', status: 'Expelled' },
    { id: 9, name: 'Deceased', status: 'Deceased' },
    { id: 10, name: 'Other', status: 'Other' },
  ]);

  private certificateData$ = new BehaviorSubject<CertificateData[]>([
    { id: 1, name: 'Monthly staff salary', description: 'Utility bills, Internet, electricity' },
    { id: 2, name: 'Utility bills', description: 'Utility bills, Internet, electricity' },
  ]);

  getStudents(): Observable<Student[]> { return this.students$.asObservable(); }
  getSuspendedStudents(): Observable<Student[]> { return this.suspendedStudents$.asObservable(); }
  getCategories(): Observable<Category[]> { return this.categories$.asObservable(); }
  getCertificates(): Observable<CertificateData[]> { return this.certificateData$.asObservable(); }

  addStudent(student: Student) {
    this.students$.next([...this.students$.value, student]);
  }
  deleteStudent(admissionNo: string) {
    this.students$.next(this.students$.value.filter(s => s.admissionNo !== admissionNo));
  }

  deleteSuspendedStudent(admissionNo: string): Observable<void> {
    this.suspendedStudents$.next(this.suspendedStudents$.value.filter(s => s.admissionNo !== admissionNo));
    return of(undefined);
  }

  addCategory(category: Category) {
    this.categories$.next([...this.categories$.value, category]);
  }
  deleteCategory(id: number) {
    this.categories$.next(this.categories$.value.filter(c => c.id !== id));
  }

  addCertificate(cert: CertificateData) {
    this.certificateData$.next([...this.certificateData$.value, cert]);
  }
  updateCertificate(cert: CertificateData) {
    const current = this.certificateData$.value;
    const index = current.findIndex(c => c.id === cert.id);
    if (index !== -1) {
      current[index] = cert;
      this.certificateData$.next([...current]);
    }
  }
  deleteCertificate(id: number) {
    this.certificateData$.next(this.certificateData$.value.filter(c => c.id !== id));
  }
}
