import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { LibraryService } from '../../core/services/library.service';


@Component({
  selector: 'app-issues-return',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, PaginationTableComponent],
  templateUrl: './issues-return.html',
  styleUrl: './issues-return.css',
  
})
export class IssuesReturn implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  // Issues/Return data
  issuesReturnData: any[] = [];

  // Sidebar and modal state
  showAddSidebar = false;
  showReturnModal = false;

  // Selected issue for return
  selectedIssue: any = null;

  // New issue data
  newIssue = {
    libraryCardNo: '',
    class: '',
    section: '',
    student: '',
    selectSubject: '',
    selectBook: '',
    issueDate: '',
    returnDate: ''
  };

  constructor(private libraryService: LibraryService) { }

  ngOnInit() {
    this.libraryService.getIssuesReturn()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.issuesReturnData = data;
      });
  }

  // Filtered data based on search
  get filteredIssuesData() {
    if (!this.searchText) {
      return this.issuesReturnData;
    }

    const term = this.searchText.toLowerCase();
    return this.issuesReturnData.filter(issue =>
      issue.cardNo.toLowerCase().includes(term) ||
      issue.issueTo.toLowerCase().includes(term) ||
      issue.class.toLowerCase().includes(term) ||
      issue.bookName.toLowerCase().includes(term) ||
      issue.number.toLowerCase().includes(term)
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

  // Add sidebar methods
  openAddSidebar() {
    this.showAddSidebar = true;
    this.newIssue = {
      libraryCardNo: '',
      class: '',
      section: '',
      student: '',
      selectSubject: '',
      selectBook: '',
      issueDate: '',
      returnDate: ''
    };
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
  }

  submitAddIssue(formData: any) {
    if (formData.libraryCardNo && formData.student && formData.selectBook) {
      const newId = this.issuesReturnData.length > 0 ? Math.max(...this.issuesReturnData.map(i => i.id)) + 1 : 1;
      const newIssueRecord = {
        id: newId,
        cardNo: formData.libraryCardNo,
        issueTo: formData.student,
        class: `Class ${formData.class} (${formData.section})`,
        bookName: formData.selectBook,
        number: (100 + newId).toString(),
        issueDate: formData.issueDate || new Date().toLocaleDateString(),
        returnDate: formData.returnDate || ''
      };
      this.libraryService.addIssue(newIssueRecord);
      this.closeAddSidebar();
    }
  }

  // Return modal methods
  openReturnModal(issue: any) {
    this.selectedIssue = issue;
    this.showReturnModal = true;
  }

  closeReturnModal() {
    this.showReturnModal = false;
    this.selectedIssue = null;
  }

  confirmReturn() {
    if (this.selectedIssue) {
      this.libraryService.deleteIssue(this.selectedIssue.id);
      this.closeReturnModal();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}