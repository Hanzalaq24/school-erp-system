import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { AcademicService } from '../../core/services/academic.service';
import { ClassRoomRecord } from '../../core/models/classes.model';
import { PaginationTableComponent } from '../../shared/components/pagination-table/pagination-table';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-class-room',
  standalone: true,
  imports: [CommonModule, Breadcrumb, FormsModule, ReactiveFormsModule, PaginationTableComponent, IconifyIconComponent],
  templateUrl: './class-room.html',
  styleUrl: './class-room.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClassRoom implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  searchText = '';
  showAddSidebar = false;
  showEditSidebar = false;
  showDeleteModal = false;
  selectedRoom: ClassRoomRecord | null = null;
  roomToDelete: ClassRoomRecord | null = null;

  roomForm!: FormGroup;
  searchControl!: FormGroup;

  classRooms: ClassRoomRecord[] = [];

  constructor(private academicService: AcademicService, private fb: FormBuilder, private cdr: ChangeDetectorRef) {
    this.initForm();
  }

  initForm() {
    this.searchControl = this.fb.group({
      searchText: ['']
    });

    this.roomForm = this.fb.group({
      roomNo: ['', Validators.required],
      capacity: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      status: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.academicService.getClassRooms()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.classRooms = data;
        this.cdr.markForCheck();
      });

    this.searchControl.get('searchText')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        this.searchText = val;
        this.cdr.markForCheck();
      });
  }

  get filteredClassRooms(): ClassRoomRecord[] {
    if (!this.searchText) {
      return this.classRooms;
    }
    const search = this.searchText.toLowerCase();
    return this.classRooms.filter(room => 
      room.roomNo.toLowerCase().includes(search) ||
      room.status.toLowerCase().includes(search)
    );
  }

  onSearchChange() {
    // Handled by PaginationTableComponent
  }

  exportPDF() {
    console.log('Export PDF');
  }

  exportExcel() {
    console.log('Export Excel');
  }

  toggleAddSidebar(show: boolean) {
    this.showAddSidebar = show;
    if (show) {
      this.roomForm.reset({
        roomNo: '',
        capacity: '',
        status: ''
      });
    }
    this.cdr.markForCheck();
  }

  toggleEditSidebar(show: boolean, room: ClassRoomRecord | null = null) {
    this.selectedRoom = room;
    if (show && room) {
      this.roomForm.patchValue({
        roomNo: room.roomNo,
        capacity: room.capacity,
        status: room.status
      });
    }
    this.showEditSidebar = show;
    this.cdr.markForCheck();
  }

  openDeleteModal(room: ClassRoomRecord) {
    this.roomToDelete = room;
    this.showDeleteModal = true;
    this.cdr.markForCheck();
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.roomToDelete = null;
    this.cdr.markForCheck();
  }

  submitAddRoom() {
    if (this.roomForm.valid) {
      const formData = this.roomForm.value;
      const newId = this.classRooms.length > 0 ? Math.max(...this.classRooms.map(r => r.id)) + 1 : 1;
      const newRecord: ClassRoomRecord = {
        id: newId,
        roomNo: formData.roomNo,
        capacity: Number(formData.capacity),
        status: formData.status
      };
      this.academicService.addClassRoom(newRecord);
      this.toggleAddSidebar(false);
    }
  }

  submitEditRoom() {
    if (this.selectedRoom && this.roomForm.valid) {
      const formData = this.roomForm.value;
      const updatedRecord: ClassRoomRecord = {
        ...this.selectedRoom,
        roomNo: formData.roomNo,
        capacity: Number(formData.capacity),
        status: formData.status
      };
      this.academicService.updateClassRoom(updatedRecord);
      this.toggleEditSidebar(false);
    }
  }

  confirmDelete() {
    if (this.roomToDelete) {
      this.academicService.deleteClassRoom(this.roomToDelete.id);
      this.closeDeleteModal();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}