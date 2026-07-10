import { IconifyIconComponent } from '../shared/components/icon/iconify-icon';
import { Component, ViewEncapsulation, AfterViewInit, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Breadcrumb } from '../layouts';
import { Calendar } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';

declare var flatpickr: any;

export interface EventData {
  id: string;
  title: string;
  start: string;
  end?: string;
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  description?: string;
  label: string;
}

@Component({
  selector: 'app-event',
  standalone: true,
  imports: [CommonModule, FormsModule, Breadcrumb, IconifyIconComponent],
  templateUrl: './event.html',
  styleUrl: './event.css',
  encapsulation: ViewEncapsulation.None,
})
export class EventComponent implements AfterViewInit, OnDestroy {
  private calendar: Calendar | null = null;
  private startDatePicker: any;
  private endDatePicker: any;
  private startDatePickerEdit: any;
  private endDatePickerEdit: any;

  showAddSidebar = false;
  showEditSidebar = false;
  showViewModal = false;
  showDeleteModal = false;

  // Event form data
  newEvent: EventData = {
    id: '',
    title: '',
    start: '',
    end: '',
    backgroundColor: '#10b981',
    borderColor: '#10b981',
    textColor: '#ffffff',
    description: '',
    label: 'Personal'
  };

  editingEvent: EventData | null = null;
  selectedEvent: EventData | null = null;

  // Sample events data
  events: EventData[] = [
    {
      id: '1',
      title: 'Design Conference',
      start: '2026-02-10T10:30:00',
      end: '2026-02-10T14:30:00',
      backgroundColor: '#f59e0b',
      borderColor: '#f59e0b',
      textColor: '#ffffff',
      description: 'Annual design conference with industry leaders',
      label: 'Business'
    },
    {
      id: '2',
      title: 'Weekend Festival',
      start: '2026-02-15T18:00:00',
      end: '2026-02-15T23:00:00',
      backgroundColor: '#10b981',
      borderColor: '#10b981',
      textColor: '#ffffff',
      description: 'Community weekend festival',
      label: 'Personal'
    },
    {
      id: '3',
      title: 'Team Meeting',
      start: '2026-02-20T09:00:00',
      end: '2026-02-20T10:30:00',
      backgroundColor: '#3b82f6',
      borderColor: '#3b82f6',
      textColor: '#ffffff',
      description: 'Monthly team sync meeting',
      label: 'Business'
    },
    {
      id: '4',
      title: 'Ultra Europe 2026',
      start: '2026-02-25T20:00:00',
      end: '2026-02-26T02:00:00',
      backgroundColor: '#f59e0b',
      borderColor: '#f59e0b',
      textColor: '#ffffff',
      description: 'Music festival event',
      label: 'Family'
    }
  ];

  // Sidebar events list
  get upcomingEvents() {
    return this.events.slice(0, 5);
  }

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeCalendar();
      this.initializeFlatpickr();
      this.initializeSidebarHandlers();
    }
  }

  ngOnDestroy(): void {
    if (this.calendar) {
      this.calendar.destroy();
    }
    if (this.startDatePicker) this.startDatePicker.destroy();
    if (this.endDatePicker) this.endDatePicker.destroy();
    if (this.startDatePickerEdit) this.startDatePickerEdit.destroy();
    if (this.endDatePickerEdit) this.endDatePickerEdit.destroy();
  }

  initializeCalendar(): void {
    setTimeout(() => {
      const calendarEl = document.getElementById('calendar');

      if (!calendarEl) {
        return;
      }

      try {
        this.calendar = new Calendar(calendarEl, {
          plugins: [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin],
          initialView: 'dayGridMonth',
          headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
          },
          editable: true,
          selectable: true,
          selectMirror: true,
          dayMaxEvents: true,
          weekends: true,
          events: this.events,
          eventClick: (info) => {
            const event = this.events.find(e => e.id === info.event.id);
            if (event) {
              this.selectedEvent = event;
              this.showViewModal = true;
            }
          },
          select: (info) => {
            this.newEvent.start = info.startStr;
            this.newEvent.end = info.endStr;
            this.openAddSidebar();
          }
        });

        this.calendar.render();
      } catch (error) {
        console.error('Error initializing calendar:', error);
      }
    }, 100);
  }

  initializeFlatpickr(): void {
    if (typeof flatpickr !== 'undefined') {
      this.startDatePicker = flatpickr('#startDate', {
        enableTime: true,
        dateFormat: 'd/m/Y, h:i K',
        onChange: (selectedDates: Date[]) => {
          const date = selectedDates[0];
          if (date) {
            this.newEvent.start = date.toISOString();
          }
        }
      });

      this.endDatePicker = flatpickr('#endDate', {
        enableTime: true,
        dateFormat: 'd/m/Y, h:i K',
        onChange: (selectedDates: Date[]) => {
          const date = selectedDates[0];
          if (date) {
            this.newEvent.end = date.toISOString();
          }
        }
      });

      this.startDatePickerEdit = flatpickr('#startDateEdit', {
        enableTime: true,
        dateFormat: 'd/m/Y, h:i K',
        onChange: (selectedDates: Date[]) => {
          const date = selectedDates[0];
          if (date && this.editingEvent) {
            this.editingEvent.start = date.toISOString();
          }
        }
      });

      this.endDatePickerEdit = flatpickr('#endDateEdit', {
        enableTime: true,
        dateFormat: 'd/m/Y, h:i K',
        onChange: (selectedDates: Date[]) => {
          const date = selectedDates[0];
          if (date && this.editingEvent) {
            this.editingEvent.end = date.toISOString();
          }
        }
      });
    }
  }

  initializeSidebarHandlers(): void {
    const closeMySidebar = document.querySelector('.close-my-sidebar');
    if (closeMySidebar) {
      closeMySidebar.addEventListener('click', () => this.closeAddSidebar());
    }

    const closeEditSidebar = document.querySelector('.close-edit-sidebar');
    if (closeEditSidebar) {
      closeEditSidebar.addEventListener('click', () => this.closeEditSidebar());
    }
  }

  openCollectSidebar(): void {
    this.openAddSidebar();
  }

  openAddSidebar(): void {
    this.newEvent = {
      id: '',
      title: '',
      start: '',
      end: '',
      backgroundColor: '#10b981',
      borderColor: '#10b981',
      textColor: '#ffffff',
      description: '',
      label: 'Personal'
    };
    this.showAddSidebar = true;
    setTimeout(() => {
      const sidebar = document.querySelector('.my-sidebar');
      if (sidebar) {
        sidebar.classList.add('active');
      }
    }, 10);
  }

  closeAddSidebar(): void {
    const sidebar = document.querySelector('.my-sidebar');
    if (sidebar) {
      sidebar.classList.remove('active');
    }
    setTimeout(() => {
      this.showAddSidebar = false;
    }, 300);
  }

  addEvent(): void {
    if (!this.newEvent.title || !this.newEvent.start) {
      alert('Please fill in all required fields');
      return;
    }

    const newId = (this.events.length + 1).toString();
    const event: EventData = {
      ...this.newEvent,
      id: newId
    };

    this.events.push(event);

    if (this.calendar) {
      this.calendar.addEvent(event);
    }

    this.closeAddSidebar();
  }

  openEditSidebar(event: EventData): void {
    this.editingEvent = { ...event };
    this.showEditSidebar = true;
    setTimeout(() => {
      const sidebar = document.querySelector('.edit-sidebar');
      if (sidebar) {
        sidebar.classList.add('active');
      }

      const editingEvent = this.editingEvent;
      if (!editingEvent) return;

      // Set flatpickr values
      if (this.startDatePickerEdit && editingEvent.start) {
        this.startDatePickerEdit.setDate(new Date(editingEvent.start));
      }
      if (this.endDatePickerEdit && editingEvent.end) {
        this.endDatePickerEdit.setDate(new Date(editingEvent.end));
      }
    }, 10);
  }

  closeEditSidebar(): void {
    const sidebar = document.querySelector('.edit-sidebar');
    if (sidebar) {
      sidebar.classList.remove('active');
    }
    setTimeout(() => {
      this.showEditSidebar = false;
      this.editingEvent = null;
    }, 300);
  }

  updateEvent(): void {
    if (!this.editingEvent || !this.editingEvent.title || !this.editingEvent.start) {
      alert('Please fill in all required fields');
      return;
    }

    const editingEvent = this.editingEvent;
    const index = this.events.findIndex(e => e.id === editingEvent.id);
    if (index !== -1) {
      this.events[index] = { ...editingEvent };

      if (this.calendar) {
        const calEvent = this.calendar.getEventById(editingEvent.id);
        if (calEvent) {
          calEvent.remove();
        }
        const updated = this.events[index];
        if (updated) this.calendar.addEvent(updated);
      }
    }

    this.closeEditSidebar();
  }

  openDeleteModal(event: EventData): void {
    this.selectedEvent = event;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.selectedEvent = null;
  }

  confirmDelete(): void {
    const selectedEvent = this.selectedEvent;
    if (!selectedEvent) return;

    this.events = this.events.filter(e => e.id !== selectedEvent.id);

    if (this.calendar) {
      const calEvent = this.calendar.getEventById(selectedEvent.id);
      if (calEvent) {
        calEvent.remove();
      }
    }

    this.closeDeleteModal();
  }

  closeViewModal(): void {
    this.showViewModal = false;
    this.selectedEvent = null;
  }

  onLabelChange(label: string): void {
    const colors: { [key: string]: string } = {
      'Personal': '#10b981',
      'Business': '#3b82f6',
      'Family': '#f59e0b',
      'Important': '#a855f7',
      'Holiday': '#ef4444'
    };

    this.newEvent.label = label;
    this.newEvent.backgroundColor = colors[label] || '#10b981';
    this.newEvent.borderColor = colors[label] || '#10b981';
  }

  onLabelChangeEdit(label: string): void {
    if (!this.editingEvent) return;

    const colors: { [key: string]: string } = {
      'Personal': '#10b981',
      'Business': '#3b82f6',
      'Family': '#f59e0b',
      'Important': '#a855f7',
      'Holiday': '#ef4444'
    };

    this.editingEvent.label = label;
    this.editingEvent.backgroundColor = colors[label] || '#10b981';
    this.editingEvent.borderColor = colors[label] || '#10b981';
  }

  formatDateTime(dateStr: string): string {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  }

  getColorClass(label: string): string {
    const colorMap: { [key: string]: string } = {
      'Personal': 'bg-success-600',
      'Business': 'bg-primary-600',
      'Family': 'bg-warning-600',
      'Important': 'bg-lilac-600',
      'Holiday': 'bg-danger-600'
    };
    return colorMap[label] || 'bg-success-600';
  }
}
