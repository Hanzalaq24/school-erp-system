import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, OnDestroy } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule],
  templateUrl: './breadcrumb.html',
  styleUrl: './breadcrumb.css',
})
export class Breadcrumb implements OnDestroy {

  @Input() mainPageTitle: string = '';
  @Input() middleText?: string;
  @Input() middleLink?: string;
  @Input() currentPage: string = '';

  @Input() btnText?: string;
  @Input() btnLink?: string;
  @Input() btnIconClass?: string;
  @Input() btnClasses: string = '';

  @Output() btnClick = new EventEmitter<void>();

  onBtnClick() {
    this.btnClick.emit();
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}