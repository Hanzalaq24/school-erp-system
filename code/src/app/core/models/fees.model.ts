export interface FeeType {
  id: number;
  name: string;
  status: 'Active' | 'Inactive';
}

export interface FeeGroup {
  id: number;
  groupName: string;
  feesType: string;
  status: 'Active' | 'Inactive';
}

export interface FeeDiscount {
  id: number;
  groupName: string;
  discountType: 'Percentage' | 'Fixed';
  discountValue: string;
  status: 'Active' | 'Inactive';
}

export interface FeeCollectRecord {
  id: number;
  admissionNo: string;
  name: string;
  image: string;
  rollNo: number;
  class: string;
  amount: number;
  paid: number;
  due: number;
  date: string;
  status: 'Paid' | 'Partial' | 'Unpaid';
}
