import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ExamRecord {
  id: number;
  name: string;
  date: string;
  time: string;
  status: string;
}

export interface ExamResultRecord {
  id: number;
  admissionNo: string;
  name: string;
  image: string;
  rollNo: number;
  class: string;
  section: string;
  exam: string;
  grandTotal: number;
  percent: number;
  grade: string;
  result: string;
}

@Injectable({
  providedIn: 'root'
})
export class ExamService {
  private exams$ = new BehaviorSubject<ExamRecord[]>([
    { id: 1, name: 'Monthly Test', date: '05 Jun 2015', time: '10:00 AM - 01:00 PM', status: 'Active' },
    { id: 2, name: 'Weekly Assessment', date: '10 Jun 2015', time: '09:00 AM - 11:00 AM', status: 'Pending' },
    { id: 3, name: 'Mid Term Exam', date: '15 Jun 2015', time: '12:00 PM - 03:00 PM', status: 'Scheduled' },
    { id: 4, name: 'Final Term Exam', date: '22 Jun 2015', time: '10:00 AM - 01:30 PM', status: 'Closed' },
    { id: 5, name: 'Mock Test', date: '28 Jun 2015', time: '11:00 AM - 01:00 PM', status: 'Active' },
    { id: 6, name: 'Quiz Exam', date: '03 Jul 2015', time: '02:00 PM - 02:30 PM', status: 'Pending' },
    { id: 7, name: 'Group Discussion', date: '08 Jul 2015', time: '03:30 PM - 05:00 PM', status: 'Scheduled' },
    { id: 8, name: 'Presentation', date: '12 Jul 2015', time: '09:30 AM - 10:30 AM', status: 'Active' },
    { id: 9, name: 'Lab Performance', date: '15 Jul 2015', time: '01:00 PM - 03:00 PM', status: 'Closed' },
    { id: 10, name: 'Project Demo', date: '20 Jul 2015', time: '02:00 PM - 04:00 PM', status: 'Upcoming' },
    { id: 11, name: 'Viva Exam', date: '25 Jul 2015', time: '11:00 AM - 12:00 PM', status: 'Active' },
  ]);

  private examResults$ = new BehaviorSubject<ExamResultRecord[]>([
    { id: 1, admissionNo: 'AD52365', name: 'Kathryn Murphy', image: 'assets/images/thumbs/avatar-img1.png', rollNo: 12, class: 'Class 1', section: 'A', exam: 'Monthly Test', grandTotal: 644, percent: 92, grade: 'A+', result: 'Pass' },
    { id: 2, admissionNo: 'AD52366', name: 'Jerome Bell', image: 'assets/images/thumbs/avatar-img2.png', rollNo: 14, class: 'Class 2', section: 'B', exam: 'Final Exam', grandTotal: 578, percent: 82, grade: 'A', result: 'Pass' },
    { id: 3, admissionNo: 'AD52367', name: 'Theresa Webb', image: 'assets/images/thumbs/avatar-img3.png', rollNo: 16, class: 'Class 3', section: 'C', exam: 'Mid Term', grandTotal: 430, percent: 70, grade: 'B+', result: 'Pass' },
    { id: 4, admissionNo: 'AD52368', name: 'Cody Fisher', image: 'assets/images/thumbs/avatar-img4.png', rollNo: 19, class: 'Class 4', section: 'A', exam: 'Quarterly Test', grandTotal: 380, percent: 64, grade: 'B', result: 'Fail' },
    { id: 5, admissionNo: 'AD52369', name: 'Annette Black', image: 'assets/images/thumbs/avatar-img5.png', rollNo: 10, class: 'Class 5', section: 'B', exam: 'Final Exam', grandTotal: 698, percent: 96, grade: 'A+', result: 'Pass' },
    { id: 6, admissionNo: 'AD52370', name: 'Jenny Wilson', image: 'assets/images/thumbs/avatar-img6.png', rollNo: 7, class: 'Class 6', section: 'A', exam: 'Half Yearly', grandTotal: 612, percent: 89, grade: 'A', result: 'Pass' },
    { id: 7, admissionNo: 'AD52371', name: 'Darlene Robertson', image: 'assets/images/thumbs/avatar-img7.png', rollNo: 18, class: 'Class 7', section: 'C', exam: 'Monthly Test', grandTotal: 325, percent: 58, grade: 'C', result: 'Fail' },
    { id: 8, admissionNo: 'AD52372', name: 'Wade Warren', image: 'assets/images/thumbs/avatar-img8.png', rollNo: 22, class: 'Class 8', section: 'A', exam: 'Final Exam', grandTotal: 510, percent: 75, grade: 'B+', result: 'Pass' },
    { id: 9, admissionNo: 'AD52373', name: 'Esther Howard', image: 'assets/images/thumbs/avatar-img9.png', rollNo: 9, class: 'Class 9', section: 'B', exam: 'Mid Term', grandTotal: 285, percent: 46, grade: 'D', result: 'Fail' },
    { id: 10, admissionNo: 'AD52374', name: 'Guy Hawkins', image: 'assets/images/thumbs/avatar-img10.png', rollNo: 11, class: 'Class 10', section: 'C', exam: 'Final Exam', grandTotal: 715, percent: 98, grade: 'A+', result: 'Pass' },
  ]);

  getExams(): Observable<ExamRecord[]> {
    return this.exams$.asObservable();
  }

  getExamResults(): Observable<ExamResultRecord[]> {
    return this.examResults$.asObservable();
  }

  addExam(exam: ExamRecord) {
    this.exams$.next([...this.exams$.value, exam]);
  }

  updateExam(exam: ExamRecord) {
    const current = this.exams$.value;
    const index = current.findIndex(e => e.id === exam.id);
    if (index !== -1) {
      current[index] = exam;
      this.exams$.next([...current]);
    }
  }

  deleteExam(id: number) {
    this.exams$.next(this.exams$.value.filter(e => e.id !== id));
  }
}
