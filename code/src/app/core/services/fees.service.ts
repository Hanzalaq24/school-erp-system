import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { FeeType, FeeDiscount, FeeGroup, FeeCollectRecord } from '../models/fees.model';

@Injectable({
  providedIn: 'root'
})
export class FeesService {
  private feesTypeData$ = new BehaviorSubject<FeeType[]>([
    { id: 1, name: 'May month fees', status: 'Active' },
    { id: 2, name: 'Admission fees', status: 'Inactive' },
    { id: 3, name: 'Exam fees', status: 'Active' },
    { id: 4, name: 'April month fees', status: 'Inactive' },
    { id: 5, name: 'March month fees', status: 'Active' },
    { id: 6, name: 'February month fees', status: 'Inactive' },
    { id: 7, name: 'January month fees', status: 'Active' },
    { id: 8, name: 'Admission fees', status: 'Inactive' },
    { id: 9, name: 'Lumpsum fees', status: 'Active' },
    { id: 10, name: 'December Month fees', status: 'Inactive' },
    { id: 11, name: 'May month fees', status: 'Active' },
    { id: 12, name: 'May month fees', status: 'Inactive' },
  ]);

  private feesDiscountData$ = new BehaviorSubject<FeeDiscount[]>([
    { id: 1, groupName: 'Class 1 (A) Fees', discountType: 'Percentage', discountValue: '10%', status: 'Active' },
    { id: 2, groupName: 'Class 2 (A) Fees', discountType: 'Fixed', discountValue: '$50', status: 'Inactive' },
    { id: 3, groupName: 'Class 3 (A) Fees', discountType: 'Percentage', discountValue: '15%', status: 'Active' },
    { id: 4, groupName: 'Class 4 (A) Fees', discountType: 'Fixed', discountValue: '$75', status: 'Inactive' },
    { id: 5, groupName: 'Class 5 (A) Fees', discountType: 'Percentage', discountValue: '20%', status: 'Active' },
    { id: 6, groupName: 'Class 6 (A) Fees', discountType: 'Fixed', discountValue: '$100', status: 'Inactive' },
    { id: 7, groupName: 'Class 7 (A) Fees', discountType: 'Percentage', discountValue: '12%', status: 'Active' },
    { id: 8, groupName: 'Class 8 (A) Fees', discountType: 'Fixed', discountValue: '$60', status: 'Inactive' },
    { id: 9, groupName: 'Class 9 (A) Fees', discountType: 'Percentage', discountValue: '18%', status: 'Active' },
    { id: 10, groupName: 'Class 10 (A) Fees', discountType: 'Fixed', discountValue: '$80', status: 'Inactive' },
    { id: 11, groupName: 'Class 11 (A) Fees', discountType: 'Percentage', discountValue: '25%', status: 'Active' },
    { id: 12, groupName: 'Class 12 (A) Fees', discountType: 'Fixed', discountValue: '$120', status: 'Inactive' },
  ]);

  private feesGroupData$ = new BehaviorSubject<FeeGroup[]>([
    { id: 1, groupName: 'Class 1 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 2, groupName: 'Class 2 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' },
    { id: 3, groupName: 'Class 3 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 4, groupName: 'Class 4 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' },
    { id: 5, groupName: 'Class 5 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 6, groupName: 'Class 6 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' },
    { id: 7, groupName: 'Class 7 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 8, groupName: 'Class 8 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' },
    { id: 9, groupName: 'Class 9 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 10, groupName: 'Class 10 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' },
    { id: 11, groupName: 'Class 11 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 12, groupName: 'Class 12 (A) Fees', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' },
  ]);

  private feesCollectData$ = new BehaviorSubject<FeeCollectRecord[]>([
    { id: 1, admissionNo: 'AD52365', name: 'Kathryn Murphy', image: 'assets/images/thumbs/avatar-img1.png', rollNo: 12, class: 'Class 1 (A)', amount: 700.50, paid: 700.50, due: 0, date: '12 May 2025', status: 'Paid' },
    { id: 2, admissionNo: 'AD52366', name: 'Jerome Bell', image: 'assets/images/thumbs/avatar-img2.png', rollNo: 8, class: 'Class 2 (B)', amount: 850.00, paid: 450.00, due: 400.00, date: '10 May 2025', status: 'Partial' },
    { id: 3, admissionNo: 'AD52367', name: 'Theresa Webb', image: 'assets/images/thumbs/avatar-img3.png', rollNo: 15, class: 'Class 3 (A)', amount: 600.00, paid: 0, due: 600.00, date: '08 May 2025', status: 'Unpaid' },
    { id: 4, admissionNo: 'AD52368', name: 'Courtney Henry', image: 'assets/images/thumbs/avatar-img4.png', rollNo: 5, class: 'Class 4 (C)', amount: 1200.00, paid: 1200.00, due: 0, date: '05 May 2025', status: 'Paid' },
  ]);

  getFeesTypeData(): Observable<FeeType[]> { return this.feesTypeData$.asObservable(); }
  getFeesDiscountData(): Observable<FeeDiscount[]> { return this.feesDiscountData$.asObservable(); }
  getFeesGroupData(): Observable<FeeGroup[]> { return this.feesGroupData$.asObservable(); }
  getFeesCollectData(): Observable<FeeCollectRecord[]> { return this.feesCollectData$.asObservable(); }

  addFeesType(data: FeeType) {
    this.feesTypeData$.next([...this.feesTypeData$.value, data]);
  }
  updateFeesType(data: FeeType) {
    const current = this.feesTypeData$.value;
    const index = current.findIndex(f => f.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.feesTypeData$.next([...current]);
    }
  }
  deleteFeesType(id: number) {
    this.feesTypeData$.next(this.feesTypeData$.value.filter(f => f.id !== id));
  }

  addFeesDiscount(data: FeeDiscount) {
    this.feesDiscountData$.next([...this.feesDiscountData$.value, data]);
  }
  updateFeesDiscount(data: FeeDiscount) {
    const current = this.feesDiscountData$.value;
    const index = current.findIndex(f => f.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.feesDiscountData$.next([...current]);
    }
  }
  deleteFeesDiscount(id: number) {
    this.feesDiscountData$.next(this.feesDiscountData$.value.filter(d => d.id !== id));
  }

  addFeesGroup(data: FeeGroup) {
    this.feesGroupData$.next([...this.feesGroupData$.value, data]);
  }
  updateFeesGroup(data: FeeGroup) {
    const current = this.feesGroupData$.value;
    const index = current.findIndex(f => f.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.feesGroupData$.next([...current]);
    }
  }
  deleteFeesGroup(id: number) {
    this.feesGroupData$.next(this.feesGroupData$.value.filter(f => f.id !== id));
  }
}
