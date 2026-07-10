export interface Student {
  admissionNo: string;
  name: string;
  rollNo: number;
  class: string;
  dob: string;
  gender: string;
  mobile: string;
  category: string;
  status: 'Active' | 'Inactive' | 'Suspend';
  avatar: string;
}

export interface StudentCategory {
  id: number;
  sl: string;
  category: string;
  status: 'Active' | 'Inactive';
}

export interface CertificateRecord {
  id: number;
  name: string;
  rollNo: number;
  avatar: string;
  class: string;
  certificateName: string;
  backgroundImage: string;
}
