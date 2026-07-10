export interface LeaveRequest {
  id: number;
  applyDate: string;
  name: string;
  userType: string;
  leaveType: string;
  leaveIcon: string;
  dateRange: string;
  duration: number;
  status: 'Approved' | 'Pending' | 'Rejected';
  reason: string;
}

export interface LeaveType {
  id: number;
  leaveType: string;
  status: 'Active' | 'Inactive';
  sl?: string;
}
