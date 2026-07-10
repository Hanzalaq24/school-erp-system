import { LeaveRequest } from '../../core/models/leave.model';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';

@Component({
  selector: 'app-request',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, PaginationTableComponent],
  templateUrl: './request.html',
  styleUrl: './request.css',
  
})
export class Request implements OnInit, OnDestroy {
  searchText = '';

  // Leave request data
  leaveRequestData: LeaveRequest[] = [
    {
      id: 1,
      applyDate: '07 May 2025',
      name: 'Jerome Bell',
      userType: 'Teacher',
      leaveType: 'Medical Leave',
      leaveIcon: 'ri-hospital-line',
      dateRange: '07 May 2025 - 08 May 2025',
      duration: 1,
      status: 'Approved',
      reason: 'Doctor or hospital visits'
    },
    {
      id: 2,
      applyDate: '10 May 2025',
      name: 'Jane Cooper',
      userType: 'Student',
      leaveType: 'Casual Leave',
      leaveIcon: 'ri-sun-line',
      dateRange: '10 May 2025 - 12 May 2025',
      duration: 2,
      status: 'Pending',
      reason: 'Personal reasons'
    },
    {
      id: 3,
      applyDate: '12 May 2025',
      name: 'Devon Lane',
      userType: 'Teacher',
      leaveType: 'Half Day Leave',
      leaveIcon: 'ri-time-line',
      dateRange: '12 May 2025',
      duration: 0.5,
      status: 'Rejected',
      reason: 'Personal appointment'
    },
    {
      id: 4,
      applyDate: '13 May 2025',
      name: 'Cody Fisher',
      userType: 'Admin',
      leaveType: 'Vacation Leave',
      leaveIcon: 'ri-flight-takeoff-line',
      dateRange: '13 May 2025 - 20 May 2025',
      duration: 7,
      status: 'Approved',
      reason: 'Family vacation'
    },
    {
      id: 5,
      applyDate: '14 May 2025',
      name: 'Theresa Webb',
      userType: 'Teacher',
      leaveType: 'Study Leave',
      leaveIcon: 'ri-book-open-line',
      dateRange: '14 May 2025 - 16 May 2025',
      duration: 2,
      status: 'Pending',
      reason: 'Professional development course'
    },
    {
      id: 6,
      applyDate: '15 May 2025',
      name: 'Darrell Steward',
      userType: 'Student',
      leaveType: 'Paid Leave',
      leaveIcon: 'ri-money-dollar-circle-line',
      dateRange: '15 May 2025 - 17 May 2025',
      duration: 2,
      status: 'Approved',
      reason: 'Family event'
    },
    {
      id: 7,
      applyDate: '17 May 2025',
      name: 'Leslie Alexander',
      userType: 'Teacher',
      leaveType: 'Emergency Leave',
      leaveIcon: 'ri-alarm-warning-line',
      dateRange: '17 May 2025 - 18 May 2025',
      duration: 1,
      status: 'Rejected',
      reason: 'Urgent family matter'
    },
    {
      id: 8,
      applyDate: '18 May 2025',
      name: 'Guy Hawkins',
      userType: 'Admin',
      leaveType: 'Maternity Leave',
      leaveIcon: 'ri-parent-line',
      dateRange: '18 May 2025 - 28 May 2025',
      duration: 10,
      status: 'Approved',
      reason: 'Maternity care'
    },
    {
      id: 9,
      applyDate: '19 May 2025',
      name: 'Brooklyn Simmons',
      userType: 'Teacher',
      leaveType: 'Paternity Leave',
      leaveIcon: 'ri-user-heart-line',
      dateRange: '19 May 2025 - 24 May 2025',
      duration: 5,
      status: 'Pending',
      reason: 'Newborn care'
    },
    {
      id: 10,
      applyDate: '20 May 2025',
      name: 'Kristin Watson',
      userType: 'Student',
      leaveType: 'Unpaid Leave',
      leaveIcon: 'ri-close-circle-line',
      dateRange: '20 May 2025 - 21 May 2025',
      duration: 1,
      status: 'Rejected',
      reason: 'Personal reasons'
    },
  ];

  // Sidebar state
  showViewSidebar = false;
  showDeleteModal = false;

  // Selected request for viewing/deleting
  selectedRequest: LeaveRequest | null = null;
  requestToDelete: LeaveRequest | null = null;

  // Status update
  updatedStatus: 'Approved' | 'Pending' | 'Rejected' | '' = '';
  leaveNote = '';

  ngOnInit() {
    console.log('Leave Request Component Initialized');
  }

  // Filtered data based on search
  get filteredLeaveRequestData(): LeaveRequest[] {
    if (!this.searchText) {
      return this.leaveRequestData;
    }

    const term = this.searchText.toLowerCase();
    return this.leaveRequestData.filter(request =>
      request.name.toLowerCase().includes(term) ||
      request.userType.toLowerCase().includes(term) ||
      request.leaveType.toLowerCase().includes(term) ||
      request.status.toLowerCase().includes(term) ||
      request.applyDate.toLowerCase().includes(term)
    );
  }

  // Search handler
  onSearchChange() {
    // Filtering is handled by the getter
  }

  // Export functions
  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  // View sidebar methods
  openViewSidebar(request: LeaveRequest) {
    this.selectedRequest = { ...request };
    this.updatedStatus = request.status;
    this.leaveNote = '';
    this.showViewSidebar = true;
  }

  closeViewSidebar() {
    this.showViewSidebar = false;
    this.selectedRequest = null;
    this.updatedStatus = '';
    this.leaveNote = '';
  }

  updateRequestStatus() {
    const selectedRequest = this.selectedRequest;
    if (selectedRequest && this.updatedStatus) {
      const index = this.leaveRequestData.findIndex(r => r.id === selectedRequest.id);
      if (index !== -1) {
        const request = this.leaveRequestData[index];
        if (request) {
          request.status = this.updatedStatus as 'Approved' | 'Pending' | 'Rejected';
        }
        console.log('Updated request status:', {
          request: selectedRequest,
          newStatus: this.updatedStatus,
          note: this.leaveNote
        });
      }
      this.closeViewSidebar();
    }
  }

  // Delete modal methods
  openDeleteModal(request: LeaveRequest) {
    this.requestToDelete = request;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.requestToDelete = null;
  }

  confirmDelete() {
    const requestToDelete = this.requestToDelete;
    if (requestToDelete) {
      this.leaveRequestData = this.leaveRequestData.filter(r => r.id !== requestToDelete.id);
      console.log('Deleted leave request:', requestToDelete);
      this.closeDeleteModal();
    }
  }

  // Get status badge class
  getStatusClass(status: string): string {
    switch (status) {
      case 'Approved':
        return 'bg-success-100 text-success-600 px-24 py-4 radius-4 fw-medium text-sm';
      case 'Pending':
        return 'bg-warning-100 text-warning-600 px-24 py-4 radius-4 fw-medium text-sm';
      case 'Rejected':
        return 'bg-danger-100 text-danger-600 px-24 py-4 radius-4 fw-medium text-sm';
      default:
        return 'bg-neutral-100 text-neutral-600 px-24 py-4 radius-4 fw-medium text-sm';
    }
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}