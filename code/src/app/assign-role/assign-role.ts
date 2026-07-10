import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IconifyIconComponent } from '../shared/components/icon/iconify-icon';
import { Breadcrumb } from '../layouts';
import { PaginationTableComponent } from '../shared';
import { RoleService, AssignedRole } from '../core';

@Component({
  selector: 'app-assign-role',
  standalone: true,
  imports: [CommonModule, Breadcrumb, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './assign-role.html',
  styleUrl: './assign-role.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AssignRole implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private roleService = inject(RoleService);
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);

  public Math = Math;
  searchText = '';

  assignedRoles: AssignedRole[] = [];
  roleForm!: FormGroup;
  searchForm!: FormGroup;

  availableFeatures = [
    'User Management',
    'System Settings',
    'Notifications',
    'Payroll',
    'Ledger Management',
    'Expense Tracking',
    'Class Management',
    'Attendance',
    'Student Reports',
    'Book Records',
    'Issue/Return',
    'Fine Collection'
  ];

  constructor() {
    this.initForms();
  }

  initForms() {
    this.searchForm = this.fb.group({
      searchText: ['']
    });

    this.roleForm = this.fb.group({
      roleName: ['', Validators.required],
      features: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.roleService.getRoles()
      .pipe(takeUntil(this.destroy$))
      .subscribe(roles => {
        this.assignedRoles = roles;
        this.cdr.markForCheck();
      });

    this.searchForm.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val || '';
        this.cdr.markForCheck();
      });
  }

  // Filtered list based on search
  get filteredRoles() {
    let filtered = this.assignedRoles;
    if (this.searchText.trim()) {
      const text = this.searchText.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.roleName.toLowerCase().includes(text) ||
          r.date.toLowerCase().includes(text) ||
          r.features.toLowerCase().includes(text)
      );
    }
    return filtered;
  }

  // Sidebar controls
  showAddSidebar = false;
  showEditSidebar = false;
  editingRole: AssignedRole | null = null;

  openAddSidebar() {
    this.roleForm.reset({
      roleName: '',
      features: ''
    });
    this.showAddSidebar = true;
    this.cdr.markForCheck();
    setTimeout(() => {
      const sidebar = document.querySelector('.my-sidebar');
      if (sidebar) sidebar.classList.add('active');
    }, 10);
  }

  closeAddSidebar() {
    const sidebar = document.querySelector('.my-sidebar');
    if (sidebar) sidebar.classList.remove('active');
    setTimeout(() => {
      this.showAddSidebar = false;
      this.cdr.markForCheck();
    }, 300);
  }

  addRole() {
    if (this.roleForm.invalid) return;

    const formData = this.roleForm.value;
    const newId = this.assignedRoles.length > 0 ? Math.max(...this.assignedRoles.map(r => r.id)) + 1 : 1;
    const today = new Date();
    const isoDate = today.toISOString().split('T')[0];
    const formattedDate = isoDate ? this.formatDate(isoDate) : '';

    const newRole: AssignedRole = {
      id: newId,
      date: formattedDate,
      roleName: formData.roleName,
      features: formData.features
    };

    this.roleService.addRole(newRole);
    this.closeAddSidebar();
  }

  openEditSidebar(role: AssignedRole) {
    this.editingRole = { ...role };
    this.roleForm.patchValue({
      roleName: role.roleName,
      features: role.features
    });
    this.showEditSidebar = true;
    this.cdr.markForCheck();
    setTimeout(() => {
      const sidebar = document.querySelector('.edit-sidebar');
      if (sidebar) sidebar.classList.add('active');
    }, 10);
  }

  closeEditSidebar() {
    const sidebar = document.querySelector('.edit-sidebar');
    if (sidebar) sidebar.classList.remove('active');
    setTimeout(() => {
      this.showEditSidebar = false;
      this.editingRole = null;
      this.cdr.markForCheck();
    }, 300);
  }

  updateRole() {
    if (!this.editingRole || this.roleForm.invalid) return;

    const formData = this.roleForm.value;
    const updatedRole: AssignedRole = {
      ...this.editingRole,
      roleName: formData.roleName,
      features: formData.features
    };

    this.roleService.updateRole(updatedRole);
    this.closeEditSidebar();
  }

  // Delete modal
  showDeleteModal = false;
  selectedRole: AssignedRole | null = null;

  openDeleteModal(role: AssignedRole) {
    this.selectedRole = role;
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedRole = null;
    this.cdr.markForCheck();
  }

  confirmDelete() {
    if (!this.selectedRole) return;
    this.roleService.deleteRole(this.selectedRole.id);
    this.closeDeleteModal();
  }

  // Export functions
  exportPDF() { console.log('Export PDF'); }
  exportExcel() { console.log('Export Excel'); }

  // Helper functions
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const day = date.getDate().toString().padStart(2, '0');
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month || ''} ${year}`;
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}