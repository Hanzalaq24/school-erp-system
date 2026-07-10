export interface EmployeeData {
  id: string;
  name: string;
  image: string;
  subject: string;
  class: string;
  email: string;
  phone: string;
  joinDate: string;
  status: 'Active' | 'Inactive';
  selected?: boolean;
}

export interface PayrollRecord {
  id: string;
  name: string;
  image: string;
  department: string;
  designation: string;
  paymentMethod: string;
  netSalary: string;
  status: string;
  statusClass: string;
  selected?: boolean;
}

export interface DepartmentData {
  id: string;
  name: string;
  description: string;
  status?: 'Active' | 'Inactive';
  sl?: string;
  selected?: boolean;
}

export interface DesignationData {
  id: string;
  name: string;
  description: string;
  status?: 'Active' | 'Inactive';
  sl?: string;
  selected?: boolean;
}
