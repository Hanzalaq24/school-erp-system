import { Component, ViewEncapsulation, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core';
import { Breadcrumb } from '../layouts';
import { CommonModule, AsyncPipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NoticeService, NoticeRecord } from '../core';
import { IconifyIconComponent, PaginationTableComponent } from '../shared';
import { BehaviorSubject, combineLatest, map, take } from 'rxjs';

@Component({
  selector: 'app-notice-board',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent, AsyncPipe],
  templateUrl: './notice-board.html',
  styleUrl: './notice-board.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class NoticeBoard implements OnInit {
  private fb = inject(FormBuilder);
  private noticeService = inject(NoticeService);
  private cdr = inject(ChangeDetectorRef);

  activeAddSidebar: boolean = false;
  activeEditSidebar: boolean = false;

  notices$ = this.noticeService.getNotices();
  searchText$ = new BehaviorSubject<string>('');
  
  filteredNotices$ = combineLatest([this.notices$, this.searchText$]).pipe(
    map(([notices, searchText]) => {
      if (!searchText) return notices;
      const lowerSearch = searchText.toLowerCase();
      return notices.filter(n =>
        n.title.toLowerCase().includes(lowerSearch) ||
        n.description.toLowerCase().includes(lowerSearch)
      );
    })
  );

  searchForm!: FormGroup;
  noticeForm!: FormGroup;
  selectedNotice: NoticeRecord | null = null;

  constructor() {
    this.initForms();
  }

  initForms() {
    this.searchForm = this.fb.group({
      searchText: ['']
    });

    this.noticeForm = this.fb.group({
      title: ['', Validators.required],
      date: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.searchForm.get('searchText')?.valueChanges.subscribe(val => {
      this.searchText$.next(val || '');
    });
  }

  // Sidebar Logic
  openAddSidebar() {
    this.activeAddSidebar = true;
    this.activeEditSidebar = false;
    this.noticeForm.reset();
    this.cdr.markForCheck();
  }

  openEditSidebar(notice: NoticeRecord) {
    this.selectedNotice = { ...notice };
    this.noticeForm.patchValue({
      title: notice.title,
      date: notice.date,
      description: notice.description
    });
    this.activeEditSidebar = true;
    this.activeAddSidebar = false;
    this.cdr.markForCheck();
  }

  addNotice() {
    if (this.noticeForm.valid) {
      this.noticeService.getNotices().pipe(take(1)).subscribe((currentNotices: NoticeRecord[]) => {
        const formData = this.noticeForm.value;
        const newId = currentNotices.length > 0
          ? (Math.max(...currentNotices.map((n: NoticeRecord) => parseInt(n.id))) + 1).toString().padStart(2, '0')
          : '01';
        const newNotice: NoticeRecord = {
          id: newId,
          ...formData
        };
        this.noticeService.addNotice(newNotice);
        this.closeSidebar();
      });
    }
  }

  updateNotice() {
    if (this.selectedNotice && this.noticeForm.valid) {
      const formData = this.noticeForm.value;
      const updatedNotice: NoticeRecord = {
        ...this.selectedNotice,
        ...formData
      };
      this.noticeService.updateNotice(updatedNotice);
      this.closeSidebar();
    }
  }

  closeSidebar() {
    this.activeAddSidebar = false;
    this.activeEditSidebar = false;
    this.selectedNotice = null;
    this.cdr.markForCheck();
  }

  toggleSelectAll(event: any, paginatedData: NoticeRecord[]) {
    const isChecked = event.target.checked;
    paginatedData.forEach(item => item.selected = isChecked);
    this.cdr.markForCheck();
  }
}