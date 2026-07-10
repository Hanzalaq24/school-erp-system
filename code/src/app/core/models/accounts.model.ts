export interface IncomeHeadData {
  id: number;
  name: string;
  feesType: string;
  status: 'Active' | 'Inactive';
}

export interface IncomeRecord {
  id: number;
  invoice: string;
  name: string;
  description: string;
  incomeHead: string;
  paymentType: string;
  amount: string;
  date: string;
}

export interface ExpenseHeadData {
  id: number;
  name: string;
  feesType: string;
  status: 'Active' | 'Inactive';
}

export interface ExpenseRecord {
  id: number;
  expenseHead: string;
  name: string;
  invoice: string;
  date: string;
  amount: number;
  description: string;
  paymentType: string;
}

export interface TransactionRecord {
  id: number;
  invoice: string;
  date: string;
  transactionType: string;
  paymentType: string;
  amount: string;
}

export interface TransactionStatus {
  id: number;
  name: string;
  idNumber: string;
  paymentMode: string;
  date: string;
  amount: number;
  status: 'Success' | 'Failed' | 'Pending';
}
