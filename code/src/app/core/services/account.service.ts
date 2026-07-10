import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { IncomeHeadData, IncomeRecord, ExpenseHeadData, ExpenseRecord, TransactionRecord } from '../models/accounts.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private incomeHeadData$ = new BehaviorSubject<IncomeHeadData[]>([
    { id: 1, name: 'Book Sale', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 2, name: 'Uniform Sale', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' },
    { id: 3, name: 'Donation', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 4, name: 'Fundraising Gala', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' },
    { id: 5, name: 'Raffle Tickets', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 6, name: 'Membership Drive', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' },
    { id: 7, name: 'Bake Sale', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 8, name: 'Car Wash', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' },
    { id: 9, name: 'Silent Auction', feesType: 'May month fees, Admission fees, Exam fees', status: 'Active' },
    { id: 10, name: 'Craft Fair', feesType: 'May month fees, Admission fees, Exam fees', status: 'Inactive' }
  ]);

  private incomeListData$ = new BehaviorSubject<IncomeRecord[]>([
    { id: 1, invoice: '1001', name: 'Tuition Fees', description: 'Monthly tuition fee collection', incomeHead: 'Education', paymentType: 'Cash', amount: '$1,500', date: '05 Jan 2024' },
    { id: 2, invoice: '1002', name: 'Sports Fund', description: 'Football tournament registration fees', incomeHead: 'Sports', paymentType: 'Online', amount: '$420', date: '12 Jan 2024' },
    { id: 3, invoice: '1003', name: 'Exam Fees', description: 'Mid-term exam fee collection', incomeHead: 'Examination', paymentType: 'Bank Transfer', amount: '$1,200', date: '20 Jan 2024' },
    { id: 4, invoice: '1004', name: 'Admission', description: 'New student admission fees', incomeHead: 'Admission', paymentType: 'Cheque', amount: '$2,500', date: '03 Feb 2024' },
    { id: 5, invoice: '1005', name: 'Science Lab', description: 'Lab maintenance fund collection', incomeHead: 'Laboratory', paymentType: 'Cash', amount: '$780', date: '14 Feb 2024' },
    { id: 6, invoice: '1006', name: 'Donation', description: 'Alumni donation for scholarship', incomeHead: 'Donation', paymentType: 'Online', amount: '$5,000', date: '28 Feb 2024' },
    { id: 7, invoice: '1007', name: 'Library Sale', description: 'Sale of old library books', incomeHead: 'Library', paymentType: 'Cash', amount: '$350', date: '03 Mar 2024' },
    { id: 8, invoice: '1008', name: 'Transport Fees', description: 'Monthly bus service collection', incomeHead: 'Transport', paymentType: 'Cash', amount: '$980', date: '12 Mar 2024' },
    { id: 9, invoice: '1009', name: 'Event Income', description: 'Annual cultural program tickets', incomeHead: 'Event', paymentType: 'Online', amount: '$2,300', date: '22 Mar 2024' },
    { id: 10, invoice: '1010', name: 'Miscellaneous', description: 'Other small income sources', incomeHead: 'General', paymentType: 'Cash', amount: '$250', date: '30 Mar 2024' }
  ]);

  private expenseHeadData$ = new BehaviorSubject<ExpenseHeadData[]>([
    { id: 1, name: 'Teacher Salary', feesType: 'Monthly salary for all teaching staff', status: 'Active' },
    { id: 2, name: 'Utility Bills', feesType: 'Electricity, water, and internet bills', status: 'Active' },
    { id: 3, name: 'Maintenance', feesType: 'Building repair and maintenance costs', status: 'Active' },
    { id: 4, name: 'Stationery', feesType: 'Office and classroom stationery supplies', status: 'Inactive' },
    { id: 5, name: 'Sports Equipment', feesType: 'New sports gear and equipment maintenance', status: 'Active' },
    { id: 6, name: 'Event Expenses', feesType: 'Costs related to school events and functions', status: 'Inactive' },
    { id: 7, name: 'Library Books', feesType: 'Purchase and maintenance of library books', status: 'Active' },
    { id: 8, name: 'Transport Costs', feesType: 'Fuel and maintenance for school buses', status: 'Inactive' },
    { id: 9, name: 'Lab Chemicals', feesType: 'Chemicals and equipment for science labs', status: 'Active' },
    { id: 10, name: 'Computer Lab Upgrades', feesType: 'Hardware and software upgrades for IT lab', status: 'Inactive' }
  ]);

  private expenseListData$ = new BehaviorSubject<ExpenseRecord[]>([
    { id: 1, invoice: '2001', name: 'Monthly Staff Salary', description: 'January 2024 salary distribution', expenseHead: 'Teacher Salary', paymentType: 'Bank Transfer', amount: 15000, date: '02 Jan 2024' },
    { id: 2, invoice: '2002', name: 'Electric Bill', description: 'December electricity bill payment', expenseHead: 'Utility Bills', paymentType: 'Online', amount: 450, date: '05 Jan 2024' },
    { id: 3, invoice: '2003', name: 'Classroom Painting', description: 'Painting cost for science block', expenseHead: 'Maintenance', paymentType: 'Cheque', amount: 1200, date: '10 Jan 2024' },
    { id: 4, invoice: '2004', name: 'Office Stationery', description: 'Paper, pens, and files purchase', expenseHead: 'Stationery', paymentType: 'Cash', amount: 250, date: '15 Jan 2024' },
    { id: 5, invoice: '2005', name: 'Football Kits', description: 'New jerseys for school team', expenseHead: 'Sports Equipment', paymentType: 'Online', amount: 800, date: '20 Jan 2024' },
    { id: 6, invoice: '2006', name: 'Annual Function Decoration', description: 'Stage decoration expenses', expenseHead: 'Event Expenses', paymentType: 'Cash', amount: 2000, date: '25 Jan 2024' },
    { id: 7, invoice: '2007', name: 'New Encyclopedia Set', description: 'Reference books for library', expenseHead: 'Library Books', paymentType: 'Bank Transfer', amount: 600, date: '01 Feb 2024' },
    { id: 8, invoice: '2008', name: 'School Bus Fuel', description: 'Monthly diesel refill for buses', expenseHead: 'Transport Costs', paymentType: 'Card', amount: 3500, date: '05 Feb 2024' },
    { id: 9, invoice: '2009', name: 'Chemistry Chemicals', description: 'Chemicals for lab experiments', expenseHead: 'Lab Chemicals', paymentType: 'Cheque', amount: 950, date: '12 Feb 2024' },
    { id: 10, invoice: '2010', name: 'New Keyboards', description: 'Replacing old keyboards in computer lab', expenseHead: 'Computer Lab Upgrades', paymentType: 'Online', amount: 400, date: '18 Feb 2024' }
  ]);

  private transactionData$ = new BehaviorSubject<TransactionRecord[]>([
    { id: 1, invoice: '1001', date: '05 Jan 2024', transactionType: 'Tuition Fees', paymentType: 'Cash', amount: '$1,200' },
    { id: 2, invoice: '1002', date: '12 Jan 2024', transactionType: 'Library Fees', paymentType: 'Online', amount: '$250' },
    { id: 3, invoice: '1003', date: '18 Jan 2024', transactionType: 'Exam Fees', paymentType: 'Bank Transfer', amount: '$600' },
    { id: 4, invoice: '1004', date: '25 Jan 2024', transactionType: 'Sports Fund', paymentType: 'Cash', amount: '$430' },
    { id: 5, invoice: '1005', date: '30 Jan 2024', transactionType: 'Hostel Rent', paymentType: 'Online', amount: '$1,000' },
    { id: 6, invoice: '1006', date: '05 Feb 2024', transactionType: 'Book Purchase', paymentType: 'Cheque', amount: '$540' },
    { id: 7, invoice: '1007', date: '12 Feb 2024', transactionType: 'Lab Equipment', paymentType: 'Cash', amount: '$850' },
    { id: 8, invoice: '1008', date: '20 Feb 2024', transactionType: 'Event Ticket Sale', paymentType: 'Online', amount: '$1,500' },
    { id: 9, invoice: '1009', date: '28 Feb 2024', transactionType: 'Donation', paymentType: 'Bank Transfer', amount: '$2,700' },
    { id: 10, invoice: '1010', date: '05 Mar 2024', transactionType: 'Miscellaneous', paymentType: 'Cash', amount: '$320' }
  ]);

  getIncomeHeadData(): Observable<IncomeHeadData[]> { return this.incomeHeadData$.asObservable(); }
  getIncomeListData(): Observable<IncomeRecord[]> { return this.incomeListData$.asObservable(); }
  getExpenseHeadData(): Observable<ExpenseHeadData[]> { return this.expenseHeadData$.asObservable(); }
  getExpenseListData(): Observable<ExpenseRecord[]> { return this.expenseListData$.asObservable(); }
  getTransactionData(): Observable<TransactionRecord[]> { return this.transactionData$.asObservable(); }

  addIncomeHead(data: IncomeHeadData) {
    const current = this.incomeHeadData$.value;
    this.incomeHeadData$.next([...current, data]);
  }
  updateIncomeHead(data: IncomeHeadData) {
    const current = this.incomeHeadData$.value;
    const index = current.findIndex(h => h.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.incomeHeadData$.next([...current]);
    }
  }
  deleteIncomeHead(id: number) {
    this.incomeHeadData$.next(this.incomeHeadData$.value.filter(h => h.id !== id));
  }

  addIncome(data: IncomeRecord) {
    const current = this.incomeListData$.value;
    this.incomeListData$.next([...current, data]);
  }
  updateIncome(data: IncomeRecord) {
    const current = this.incomeListData$.value;
    const index = current.findIndex(h => h.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.incomeListData$.next([...current]);
    }
  }
  deleteIncome(id: number) {
    this.incomeListData$.next(this.incomeListData$.value.filter(h => h.id !== id));
  }

  addExpenseHead(data: ExpenseHeadData) {
    const current = this.expenseHeadData$.value;
    this.expenseHeadData$.next([...current, data]);
  }
  updateExpenseHead(data: ExpenseHeadData) {
    const current = this.expenseHeadData$.value;
    const index = current.findIndex(h => h.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.expenseHeadData$.next([...current]);
    }
  }
  deleteExpenseHead(id: number) {
    this.expenseHeadData$.next(this.expenseHeadData$.value.filter(h => h.id !== id));
  }

  addExpense(data: ExpenseRecord) {
    const current = this.expenseListData$.value;
    this.expenseListData$.next([...current, data]);
  }
  updateExpense(data: ExpenseRecord) {
    const current = this.expenseListData$.value;
    const index = current.findIndex(h => h.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.expenseListData$.next([...current]);
    }
  }
  deleteExpense(id: number) {
    this.expenseListData$.next(this.expenseListData$.value.filter(h => h.id !== id));
  }

  addTransaction(data: TransactionRecord) {
    const current = this.transactionData$.value;
    this.transactionData$.next([...current, data]);
  }
  updateTransaction(data: TransactionRecord) {
    const current = this.transactionData$.value;
    const index = current.findIndex(h => h.id === data.id);
    if (index !== -1) {
      current[index] = data;
      this.transactionData$.next([...current]);
    }
  }
  deleteTransaction(id: number) {
    this.transactionData$.next(this.transactionData$.value.filter(h => h.id !== id));
  }
}
