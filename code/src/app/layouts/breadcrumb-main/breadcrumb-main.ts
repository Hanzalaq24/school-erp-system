import { CommonModule } from '@angular/common';
import { Component, Input, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-breadcrumb-main',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './breadcrumb-main.html',
  styleUrl: './breadcrumb-main.css',
})
export class BreadcrumbMain implements OnDestroy {
  @Input() mainPageTitle!: string;
  @Input() mainPageDescription!: string;

  ngOnDestroy() {
    // Clean up if needed
  }
}