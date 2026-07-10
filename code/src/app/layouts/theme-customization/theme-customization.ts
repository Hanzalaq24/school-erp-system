import { CommonModule } from '@angular/common';
import { Component, Inject, PLATFORM_ID, OnInit, OnDestroy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-theme-customization',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './theme-customization.html',
  styleUrls: ['./theme-customization.css'],
})
export class ThemeCustomization implements OnInit, OnDestroy {
  isOpen = false;

  toggleCustomizer(): void {
    this.isOpen = !this.isOpen;
  }

  closeCustomizer(): void {
    this.isOpen = false;
  }

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  direction: 'ltr' | 'rtl' = 'ltr';
  theme: 'light' | 'dark' | 'system' = 'light';
  colors: Record<string, string> = {
    base: '#25A194',
    red: '#dc2626',
    blue: '#2563eb',
    yellow: '#ff9f29',
    cyan: '#00b8f2',
    violet: '#7c3aed',
  };

  colorList = Object.keys(this.colors);
  activeColor: string = 'base';

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('templateColor');
      if (saved && this.colors[saved]) {
        this.setColor(saved);
      } else {
        this.setColor('base');
      }
    }
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('direction') as 'ltr' | 'rtl' | null;
      if (saved) {
        this.setDirection(saved);
      } else {
        this.setDirection('ltr');
      }
    }
    if (!isPlatformBrowser(this.platformId)) return;

    // Load theme
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | 'system' | null;
    if (savedTheme) {
      this.setTheme(savedTheme);
    } else {
      this.setTheme('light');
    }
  }

  setColor(color: string) {
    this.activeColor = color;

    if (isPlatformBrowser(this.platformId)) {
      const colorValue = this.colors[color];
      if (colorValue) {
        document.documentElement.style.setProperty('--primary-600', colorValue);
      }
      localStorage.setItem('templateColor', color);
    }
  }
  setDirection(dir: 'ltr' | 'rtl') {
    this.direction = dir;

    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.setAttribute('dir', dir);
      localStorage.setItem('direction', dir);
    }
  }
  setTheme(theme: 'light' | 'dark' | 'system'): void {
    this.theme = theme;

    if (!isPlatformBrowser(this.platformId)) return;

    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }

    localStorage.setItem('theme', theme);
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}