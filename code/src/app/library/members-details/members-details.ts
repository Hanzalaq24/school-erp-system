import { BookIssueDetail } from '../../core/models/library.model';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { ActivatedRoute, Router } from '@angular/router';
import { LoggingService } from '../../core/services/logging.service';

@Component({
  selector: 'app-members-details',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, PaginationTableComponent],
  templateUrl: './members-details.html',
  styleUrl: './members-details.css',
  
})
export class MembersDetails implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private loggingService = inject(LoggingService);
  searchText = '';
  memberId: string | null = null;

  // Member personal info
  memberInfo = {
    name: 'Seth Hallam',
    admissionNo: 'AD1256589',
    avatar: 'assets/images/thumbs/student-details-img.png',
    class: 'Class 6 (2025-26)',
    section: 'A',
    joinDate: '10 Jun 2015',
    gender: 'Male',
    phoneNumber: '789678456',
    email: 'seth@example.com'
  };

  // Books issued data
  booksIssuedData: BookIssueDetail[] = [
    {
      id: 1,
      bookName: 'The Little Prince',
      number: '101',
      issueDate: '01 Jun 2015',
      returnDate: '01 Feb 2015'
    },
    {
      id: 2,
      bookName: 'To Kill a Mockingbird',
      number: '102',
      issueDate: '10 Jul 2016',
      returnDate: '25 Jul 2016'
    },
    {
      id: 3,
      bookName: '1984',
      number: '103',
      issueDate: '12 Mar 2017',
      returnDate: '02 Apr 2017'
    },
    {
      id: 4,
      bookName: 'Pride and Prejudice',
      number: '104',
      issueDate: '05 Aug 2018',
      returnDate: '28 Aug 2018'
    },
    {
      id: 5,
      bookName: 'The Great Gatsby',
      number: '105',
      issueDate: '11 Nov 2018',
      returnDate: '05 Dec 2018'
    },
    {
      id: 6,
      bookName: 'The Catcher in the Rye',
      number: '106',
      issueDate: '14 Jan 2019',
      returnDate: '02 Feb 2019'
    },
    {
      id: 7,
      bookName: 'Jane Eyre',
      number: '107',
      issueDate: '03 Apr 2020',
      returnDate: '20 Apr 2020'
    },
    {
      id: 8,
      bookName: 'The Hobbit',
      number: '108',
      issueDate: '22 May 2021',
      returnDate: '10 Jun 2021'
    },
    {
      id: 9,
      bookName: 'The Alchemist',
      number: '109',
      issueDate: '09 Oct 2022',
      returnDate: '28 Oct 2022'
    },
    {
      id: 10,
      bookName: "Harry Potter and the Sorcerer's Stone",
      number: '110',
      issueDate: '15 Jan 2023',
      returnDate: '10 Feb 2023'
    }
  ];

  // Sidebar and modal state
  showAddIssueSidebar = false;
  showSuspendModal = false;
  showReturnModal = false;

  // Selected book for return
  selectedBook: BookIssueDetail | null = null;

  // New book issue data
  newBookIssue = {
    selectSubject: '',
    selectBook: '',
    issueDate: '',
    returnDate: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    // Get member ID from query params
    this.route.queryParams.pipe(takeUntil(this.destroy$)).subscribe(params => {
      this.memberId = params['id'];
    });
  }

  // Filtered data based on search
  get filteredBooksData(): BookIssueDetail[] {
    if (!this.searchText) {
      return this.booksIssuedData;
    }

    const term = this.searchText.toLowerCase();
    return this.booksIssuedData.filter(book =>
      book.bookName.toLowerCase().includes(term) ||
      book.number.toLowerCase().includes(term) ||
      book.issueDate.toLowerCase().includes(term) ||
      book.returnDate.toLowerCase().includes(term)
    );
  }

  // Search handler
  onSearchChange() {
    // Filtering is handled by the getter
  }

  // Add issue book sidebar methods
  openAddIssueSidebar() {
    this.showAddIssueSidebar = true;
    this.newBookIssue = {
      selectSubject: '',
      selectBook: '',
      issueDate: '',
      returnDate: ''
    };
  }

  closeAddIssueSidebar() {
    this.showAddIssueSidebar = false;
  }

  submitAddBookIssue(formData: any) {
    if (formData.selectBook && formData.issueDate) {
      const newId = Math.max(...this.booksIssuedData.map(b => b.id)) + 1;
      this.booksIssuedData.push({
        id: newId,
        bookName: formData.selectBook,
        number: (100 + newId).toString(),
        issueDate: formData.issueDate,
        returnDate: formData.returnDate || ''
      });
      this.closeAddIssueSidebar();
    }
  }

  // Edit member
  editMember() {
    this.router.navigate(['/library/members/edit'], { queryParams: { id: this.memberId } });
  }

  // Suspend modal methods
  openSuspendModal() {
    this.showSuspendModal = true;
  }

  closeSuspendModal() {
    this.showSuspendModal = false;
  }

  confirmSuspend() {
    this.loggingService.log('Suspend member:', this.memberInfo.name);
    this.closeSuspendModal();
    this.router.navigate(['/library/members']);
  }

  // Return book modal methods
  openReturnModal(book: BookIssueDetail) {
    this.selectedBook = book;
    this.showReturnModal = true;
  }

  closeReturnModal() {
    this.showReturnModal = false;
    this.selectedBook = null;
  }

  confirmReturn() {
    const selectedBook = this.selectedBook;
    if (selectedBook) {
      this.booksIssuedData = this.booksIssuedData.filter(b => b.id !== selectedBook.id);
      this.closeReturnModal();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}