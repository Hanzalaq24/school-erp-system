import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { Router } from '@angular/router';
import { LibraryService } from '../../core/services/library.service';
import { LoggingService } from '../../core/services/logging.service';
import { LibraryMemberRecord } from '../../core/models/library.model';

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, PaginationTableComponent],
  templateUrl: './members.html',
  styleUrl: './members.css',
  
})
export class Members implements OnInit, OnDestroy {
  private loggingService = inject(LoggingService);
  private libraryService = inject(LibraryService);
  private router = inject(Router);

  searchText$ = new BehaviorSubject<string>('');
  
  memberData$: Observable<LibraryMemberRecord[]> = this.libraryService.getMembers();
  filteredMemberData$!: Observable<LibraryMemberRecord[]>;

  // Member data
  memberData: LibraryMemberRecord[] = [];

  // Sidebar and modal state
  showAddSidebar = false;
  showEditSidebar = false;
  showDeleteModal = false;
  showIssueBookModal = false;

  // Selected member for editing/deleting
  selectedMember: LibraryMemberRecord | null = null;
  memberToDelete: LibraryMemberRecord | null = null;

  // New member data
  newMember = {
    libraryCardNo: '',
    class: '',
    section: '',
    student: '',
    email: '',
    phoneNumber: '',
    joinDate: '',
    selectSubject: '',
    selectBook: '',
    issueDate: '',
    returnDate: ''
  };

  constructor() { }

  ngOnInit() {
    this.filteredMemberData$ = combineLatest([
      this.memberData$,
      this.searchText$.asObservable().pipe(startWith(''))
    ]).pipe(
      map(([data, term]) => {
        this.memberData = data;
        if (!term) return data;
        const search = term.toLowerCase();
        return data.filter(member =>
          member.studentName.toLowerCase().includes(search) ||
          member.cardNo.toLowerCase().includes(search) ||
          member.class.toLowerCase().includes(search) ||
          member.phoneNumber.toLowerCase().includes(search)
        );
      })
    );
  }



  // Search handler
  onSearchChange() {
    // Filtering is handled by the getter
  }

  // Export functions
  exportPDF() {
    this.loggingService.log('Export PDF');
  }

  exportExcel() {
    this.loggingService.log('Export Excel');
  }

  // Add sidebar methods
  openAddSidebar() {
    this.showAddSidebar = true;
    this.newMember = {
      libraryCardNo: '',
      class: '',
      section: '',
      student: '',
      email: '',
      phoneNumber: '',
      joinDate: '',
      selectSubject: '',
      selectBook: '',
      issueDate: '',
      returnDate: ''
    };
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
  }

  submitAddMember(formData: any) {
    if (formData.studentName && formData.cardNo) {
      const newId = this.memberData.length > 0 ? Math.max(...this.memberData.map(m => m.id)) + 1 : 1;
      const newMember: LibraryMemberRecord = {
        id: newId,
        joinDate: formData.joinDate || new Date().toLocaleDateString(),
        cardNo: formData.cardNo,
        studentName: formData.studentName,
        class: formData.class,
        phoneNumber: formData.phoneNumber,
        bookIssue: 0,
        issueDate: '',
        returnDate: ''
      };
      this.libraryService.addMember(newMember);
      this.closeAddSidebar();
    }
  }

  // Edit sidebar methods
  openEditSidebar(member: LibraryMemberRecord) {
    this.selectedMember = { ...member };
    this.showEditSidebar = true;
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedMember = null;
  }

  submitEditMember(formData: any) {
    const selectedMember = this.selectedMember;
    if (selectedMember && formData.studentName) {
      const updatedMember: LibraryMemberRecord = {
        ...selectedMember,
        joinDate: formData.joinDate || selectedMember.joinDate,
        cardNo: formData.cardNo || selectedMember.cardNo,
        studentName: formData.studentName,
        class: formData.class || selectedMember.class,
        phoneNumber: formData.phoneNumber || selectedMember.phoneNumber
      };
      this.libraryService.updateMember(updatedMember);
      this.closeEditSidebar();
    }
  }

  // View member details
  viewMemberDetails(member: LibraryMemberRecord) {
    this.router.navigate(['/library/members/details'], { queryParams: { id: member.id } });
  }

  // Issue book modal
  openIssueBookModal(member: LibraryMemberRecord) {
    this.selectedMember = member;
    this.showIssueBookModal = true;
  }

  closeIssueBookModal() {
    this.showIssueBookModal = false;
    this.selectedMember = null;
  }

  submitIssueBook(_formData: any) {
    const selectedMember = this.selectedMember;
    if (selectedMember) {
      const index = this.memberData.findIndex(m => m.id === selectedMember.id);
      if (index !== -1) {
        const member = this.memberData[index];
        if (member) {
          member.bookIssue += 1;
        }
      }
    }
    this.closeIssueBookModal();
  }

  // Delete modal methods
  openDeleteModal(member: LibraryMemberRecord) {
    this.memberToDelete = member;
    this.showDeleteModal = true;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.memberToDelete = null;
  }

  confirmDelete() {
    const memberToDelete = this.memberToDelete;
    if (memberToDelete) {
      this.libraryService.deleteMember(memberToDelete.id);
      this.closeDeleteModal();
    }
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}