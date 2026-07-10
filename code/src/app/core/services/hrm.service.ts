import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { DepartmentData, DesignationData, PayrollRecord } from '../models/hrm.model';

@Injectable({
  providedIn: 'root'
})
export class HrmService {
  private departments$ = new BehaviorSubject<DepartmentData[]>([
    { id: '01', name: 'English Department', description: 'Oversees the English curriculum and language instructions.' },
    { id: '02', name: 'Mathematics Department', description: 'Manages mathematics courses and student numeracy skills.' },
    { id: '03', name: 'Science Department', description: 'Responsible for Physics, Chemistry, and Biology education.' },
    { id: '04', name: 'Social Studies Department', description: 'Handles History, Geography, and Civics subjects.' },
    { id: '05', name: 'Computer Science', description: 'Focuses on ICT, coding, and digital literacy.' },
    { id: '06', name: 'Language Department', description: 'Teaches vocational skills and foreign languages.' },
    { id: '07', name: 'Arts Department', description: 'Promotes creativity through visual and performing arts.' },
    { id: '08', name: 'Music & Performing Arts', description: 'Organizes musical training and stage performances.' },
    { id: '09', name: 'Physical Education', description: 'Encourages sports, fitness, and physical well-being.' },
    { id: '10', name: 'Commerce Department', description: 'Covers Business Studies, Accounting, and Economics.' }
  ]);

  private designations$ = new BehaviorSubject<DesignationData[]>([
    { id: '01', name: 'Principal', description: 'Head of the entire school/institution' },
    { id: '02', name: 'Vice Principal', description: 'Assists the principal and oversees daily operations' },
    { id: '03', name: 'Head Teacher', description: 'Leads a department or specific academic section' },
    { id: '04', name: 'Senior Teacher', description: 'Experienced teacher responsible for mentoring junior staff' },
    { id: '05', name: 'Subject Teacher', description: 'Teaches a specific subject and manages lesson plans' },
    { id: '06', name: 'Class Teacher', description: 'Responsible for overall management of a specific class' },
    { id: '07', name: 'Accountant', description: 'Manages financial records, budgeting, and salaries' },
    { id: '08', name: 'Office Assistant', description: 'Supports administrative operations and documentation' },
    { id: '09', name: 'Librarian', description: 'Maintains the school library and manages book records' },
    { id: '10', name: 'Peon', description: 'Assists staff with various daily duties and logistics' }
  ]);

  private payrollData$ = new BehaviorSubject<PayrollRecord[]>([
    { id: 'AD52365', name: 'Marvin McKinney', image: 'assets/images/thumbs/teacher-avatar-img1.png', department: 'English Department', designation: 'Principal', paymentMethod: 'Bank', netSalary: '$5,000', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
    { id: 'AD52366', name: 'Courtney Henry', image: 'assets/images/thumbs/teacher-avatar-img2.png', department: 'Mathematics Department', designation: 'Vice Principal', paymentMethod: 'Cash', netSalary: '$4,200', status: 'Pending', statusClass: 'bg-warning-100 text-warning-600' },
    { id: 'AD52367', name: 'Ralph Edwards', image: 'assets/images/thumbs/teacher-avatar-img3.png', department: 'Science Department', designation: 'Lecturer', paymentMethod: 'Bank', netSalary: '$3,500', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
    { id: 'AD52368', name: 'Annette Black', image: 'assets/images/thumbs/teacher-avatar-img4.png', department: 'IT Department', designation: 'Software Engineer', paymentMethod: 'Bank', netSalary: '$4,800', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
    { id: 'AD52369', name: 'Theresa Webb', image: 'assets/images/thumbs/teacher-avatar-img5.png', department: 'Administration', designation: 'Office Manager', paymentMethod: 'Cheque', netSalary: '$3,200', status: 'Unpaid', statusClass: 'bg-danger-100 text-danger-600' },
    { id: 'AD52370', name: 'Jacob Jones', image: 'assets/images/thumbs/teacher-avatar-img6.png', department: 'Finance Department', designation: 'Accountant', paymentMethod: 'Bank', netSalary: '$4,000', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
    { id: 'AD52371', name: 'Kathryn Murphy', image: 'assets/images/thumbs/teacher-avatar-img7.png', department: 'Human Resources', designation: 'HR Manager', paymentMethod: 'Bank', netSalary: '$4,600', status: 'Paid', statusClass: 'bg-success-100 text-success-600' },
    { id: 'AD52372', name: 'Esther Howard', image: 'assets/images/thumbs/teacher-avatar-img8.png', department: 'Marketing Department', designation: 'Marketing Executive', paymentMethod: 'Cash', netSalary: '$3,700', status: 'Pending', statusClass: 'bg-warning-100 text-warning-600' },
    { id: 'AD52373', name: 'Floyd Miles', image: 'assets/images/thumbs/teacher-avatar-img9.png', department: 'Library Department', designation: 'Librarian', paymentMethod: 'Cheque', netSalary: '$3,000', status: 'Unpaid', statusClass: 'bg-danger-100 text-danger-600' },
    { id: 'AD52374', name: 'Jane Cooper', image: 'assets/images/thumbs/teacher-avatar-img4.png', department: 'Support Department', designation: 'Office Assistant', paymentMethod: 'Cash', netSalary: '$2,500', status: 'Pending', statusClass: 'bg-warning-100 text-warning-600' }
  ]);

  getDepartments(): Observable<DepartmentData[]> { return this.departments$.asObservable(); }
  getDesignations(): Observable<DesignationData[]> { return this.designations$.asObservable(); }
  getPayroll(): Observable<PayrollRecord[]> { return this.payrollData$.asObservable(); }

  addDepartment(data: DepartmentData) {
    this.departments$.next([...this.departments$.value, data]);
  }
  updateDepartment(data: DepartmentData) {
    const current = this.departments$.value;
    const index = current.findIndex(d => d.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.departments$.next([...current]);
    }
  }

  addDesignation(data: DesignationData) {
    this.designations$.next([...this.designations$.value, data]);
  }
  updateDesignation(data: DesignationData) {
    const current = this.designations$.value;
    const index = current.findIndex(d => d.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.designations$.next([...current]);
    }
  }
}
