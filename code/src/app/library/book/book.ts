import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { LibraryService } from '../../core/services/library.service';
import { BookRecord } from '../../core/models/library.model';

@Component({
  selector: 'app-book',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent],
  templateUrl: './book.html',
  styleUrl: './book.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Book implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';

  bookData: BookRecord[] = [];
  bookForm!: FormGroup;
  searchForm!: FormGroup;

  showAddSidebar = false;
  showEditSidebar = false;
  showDeleteModal = false;

  selectedBook: BookRecord | null = null;
  bookToDelete: BookRecord | null = null;

  constructor(
    private libraryService: LibraryService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.initForms();
  }

  initForms() {
    this.searchForm = this.fb.group({
      searchText: ['']
    });

    this.bookForm = this.fb.group({
      bookName: ['', Validators.required],
      publisher: [''],
      author: [''],
      number: [''],
      subject: ['', Validators.required],
      rackNo: [''],
      qty: [''],
      available: [''],
      price: [''],
      postDate: [''],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.libraryService.getBooks()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.bookData = data;
        this.cdr.markForCheck();
      });

    this.searchForm.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  get filteredBookData(): BookRecord[] {
    if (!this.searchText) {
      return this.bookData;
    }
    const term = this.searchText.toLowerCase();
    return this.bookData.filter(book =>
      book.subject.toLowerCase().includes(term) ||
      book.bookName.toLowerCase().includes(term) ||
      book.publisher.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.rackNo.toLowerCase().includes(term) ||
      book.status.toLowerCase().includes(term)
    );
  }

  onSearchChange() {}
  exportPDF() { console.log('Export PDF'); }
  exportExcel() { console.log('Export Excel'); }

  openAddSidebar() {
    this.showAddSidebar = true;
    this.bookForm.reset();
    this.cdr.markForCheck();
  }

  closeAddSidebar() {
    this.showAddSidebar = false;
    this.cdr.markForCheck();
  }

  submitAddBook() {
    if (this.bookForm.valid) {
      const formData = this.bookForm.value;
      const newId = this.bookData.length > 0 ? Math.max(...this.bookData.map(b => b.id)) + 1 : 1;
      const newBook: BookRecord = {
        id: newId,
        subject: formData.subject,
        bookName: formData.bookName,
        publisher: formData.publisher,
        author: formData.author,
        number: parseInt(formData.number) || 0,
        rackNo: formData.rackNo,
        qty: parseInt(formData.qty) || 0,
        available: parseInt(formData.available) || 0,
        price: parseInt(formData.price) || 0,
        postDate: formData.postDate || new Date().toLocaleDateString(),
        status: formData.status
      };
      this.libraryService.addBook(newBook);
      this.closeAddSidebar();
    }
  }

  openEditSidebar(book: BookRecord) {
    this.selectedBook = { ...book };
    this.bookForm.patchValue({
      bookName: book.bookName,
      publisher: book.publisher,
      author: book.author,
      number: book.number,
      subject: book.subject,
      rackNo: book.rackNo,
      qty: book.qty,
      available: book.available,
      price: book.price,
      postDate: book.postDate,
      status: book.status
    });
    this.showEditSidebar = true;
    this.cdr.markForCheck();
  }

  closeEditSidebar() {
    this.showEditSidebar = false;
    this.selectedBook = null;
    this.cdr.markForCheck();
  }

  submitEditBook() {
    if (this.selectedBook && this.bookForm.valid) {
      const formData = this.bookForm.value;
      const updatedBook: BookRecord = {
        ...this.selectedBook,
        ...formData,
        number: parseInt(formData.number) || this.selectedBook.number,
        qty: parseInt(formData.qty) || this.selectedBook.qty,
        available: parseInt(formData.available) || this.selectedBook.available,
        price: parseInt(formData.price) || this.selectedBook.price
      };
      this.libraryService.updateBook(updatedBook);
      this.closeEditSidebar();
    }
  }

  openDeleteModal(book: BookRecord) {
    this.bookToDelete = book;
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.bookToDelete = null;
    this.cdr.markForCheck();
  }

  confirmDelete() {
    if (this.bookToDelete) {
      this.libraryService.deleteBook(this.bookToDelete.id);
      this.closeDeleteModal();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}