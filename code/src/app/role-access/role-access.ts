import { IconifyIconComponent } from '../shared/components/icon/iconify-icon';
import { CommonModule } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../layouts/breadcrumb/breadcrumb';
import { FormsModule } from '@angular/forms';
import { PaginationTableComponent } from '../shared/components/pagination-table/pagination-table';

export interface Role {
  id: number;
  date: string;
  role: string;
}

@Component({
  selector: 'app-role-access',
  standalone: true,
  imports: [CommonModule, Breadcrumb, FormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './role-access.html',
  styleUrl: './role-access.css',
  })
export class RoleAccess implements OnDestroy {
  public Math = Math;
  searchText = '';

  roles: Role[] = [
    { id: 1, date: '05 Jan 2018', role: 'Administrator' },
    { id: 2, date: '12 Mar 2019', role: 'Accountant' },
    { id: 3, date: '22 Jul 2020', role: 'Teacher' },
    { id: 4, date: '09 Sep 2017', role: 'Librarian' },
    { id: 5, date: '15 Nov 2021', role: 'Receptionist' },
    { id: 6, date: '10 Dec 2016', role: 'HR Manager' },
    { id: 7, date: '03 Apr 2022', role: 'IT Support' },
    { id: 8, date: '18 Jun 2020', role: 'Parent' },
    { id: 9, date: '25 Aug 2019', role: 'Student' },
    { id: 10, date: '14 Oct 2018', role: 'Exam Coordinator' },
    { id: 11, date: '07 Feb 2023', role: 'Sports Coach' },
    { id: 12, date: '19 May 2021', role: 'Lab Assistant' },
  ];

  // Filtered list based on search
  get filteredRoles() {
    if (!this.searchText.trim()) {
      return this.roles;
    }

    const text = this.searchText.toLowerCase();
    return this.roles.filter(
      (r) =>
        r.role.toLowerCase().includes(text) ||
        r.date.toLowerCase().includes(text)
    );
  }

  // Add/Edit role data
  newRole: Role = { id: 0, date: '', role: '' };
  editingRole: Role | null = null;
  showAddSidebar = false;
  showEditSidebar = false;

  openCollectSidebar() {
    this.openAddSidebar();
  }

  openAddSidebar() {
    this.newRole = { id: 0, date: '', role: '' };
    this.showAddSidebar = true;
    // Add active class to sidebar
    setTimeout(() => {
      const sidebar = document.querySelector('.my-sidebar');
      if (sidebar) {
        sidebar.classList.add('active');
      }
    }, 10);
  }

  closeAddSidebar() {
    const sidebar = document.querySelector('.my-sidebar');
    if (sidebar) {
      sidebar.classList.remove('active');
    }
    setTimeout(() => {
      this.showAddSidebar = false;
      this.newRole = { id: 0, date: '', role: '' };
    }, 300);
  }

  addRole() {
    if (!this.newRole.role || !this.newRole.date) {
      alert('Please fill in all fields');
      return;
    }

    const newId = this.roles.length > 0 ? Math.max(...this.roles.map(r => r.id)) + 1 : 1;
    this.roles.push({
      id: newId,
      date: this.formatDate(this.newRole.date),
      role: this.newRole.role
    });

    this.closeAddSidebar();
  }

  openEditSidebar(role: Role) {
    this.editingRole = { ...role };
    // Convert date format for input (DD MMM YYYY -> YYYY-MM-DD)
    this.editingRole.date = this.convertToInputDate(role.date);
    this.showEditSidebar = true;
    // Add active class to sidebar
    setTimeout(() => {
      const sidebar = document.querySelector('.edit-sidebar');
      if (sidebar) {
        sidebar.classList.add('active');
      }
    }, 10);
  }

  closeEditSidebar() {
    const sidebar = document.querySelector('.edit-sidebar');
    if (sidebar) {
      sidebar.classList.remove('active');
    }
    setTimeout(() => {
      this.showEditSidebar = false;
      this.editingRole = null;
    }, 300);
  }

  updateRole() {
    if (!this.editingRole || !this.editingRole.role || !this.editingRole.date) {
      alert('Please fill in all fields');
      return;
    }

    const index = this.roles.findIndex(r => r.id === this.editingRole!.id);
    if (index !== -1) {
      this.roles[index] = {
        ...this.editingRole,
        date: this.formatDate(this.editingRole.date)
      };
    }

    this.closeEditSidebar();
  }

  // Delete functionality
  showDeleteModal = false;
  selectedRole: Role | null = null;

  openDeleteModal(role: Role) {
    this.selectedRole = role;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedRole = null;
  }

  confirmDelete() {
    if (!this.selectedRole) return;

    this.roles = this.roles.filter(r => r.id !== this.selectedRole!.id);
    this.closeDeleteModal();
  }

  // Export functions
  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  // Helper functions
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const day = date.getDate().toString().padStart(2, '0');
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  convertToInputDate(dateString: string): string {
    // Convert "05 Jan 2018" to "2018-01-05"
    const months: { [key: string]: string } = {
      'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04',
      'May': '05', 'Jun': '06', 'Jul': '07', 'Aug': '08',
      'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
    };

    const parts = dateString.split(' ');
    if (parts.length === 3) {
      const day = parts[0];
      const monthStr = parts[1];
      const year = parts[2];
      if (monthStr && months[monthStr]) {
        return `${year}-${months[monthStr]}-${day}`;
      }
    }
    return '';
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}