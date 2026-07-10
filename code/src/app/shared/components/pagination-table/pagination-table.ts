import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { IconifyIconComponent } from '../icon/iconify-icon';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-pagination-table',
    standalone: true,
    imports: [CommonModule, FormsModule, IconifyIconComponent],
    templateUrl: './pagination-table.html',
})
export class PaginationTableComponent<T = any> implements OnInit, OnChanges {
    @Input() data: T[] = [];

    // You can optionally allow overriding defaults
    @Input() rowsPerPage = 10;

    currentPage = 1;
    public Math = Math;

    get totalPages(): number {
        if (!this.data || this.data.length === 0) return 1;
        const rows = Number(this.rowsPerPage);
        if (rows <= 0) return 1;
        return Math.ceil(this.data.length / rows);
    }

    get paginatedData(): T[] {
        if (!this.data) return [];
        const rows = Number(this.rowsPerPage);
        const startIndex = (this.currentPage - 1) * rows;
        return this.data.slice(startIndex, startIndex + rows);
    }

    get paginationRange(): number[] {
        const pages = [];
        const total = this.totalPages;
        for (let i = 1; i <= total; i++) {
            pages.push(i);
        }
        return pages;
    }

    ngOnInit() { }

    ngOnChanges(changes: SimpleChanges) {
        if (changes['data'] && !changes['data'].isFirstChange()) {
            this.currentPage = 1;
        }
    }

    onRowsChange() {
        this.currentPage = 1;
    }

    onPageChange(page: number) {
        if (page >= 1 && page <= this.totalPages) {
            this.currentPage = page;
        }
    }
}