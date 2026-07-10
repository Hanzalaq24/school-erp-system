import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, OnInit, OnDestroy } from '@angular/core';
import { IconifyIconComponent } from '../../shared/components/icon/iconify-icon';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, IconifyIconComponent],
  templateUrl: './nav.html',
  styleUrls: ['./nav.css'],
})
export class Nav implements OnInit, OnDestroy {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  // Search
  searchText = '';

  // Languages
  languages = [
    { id: 'en', name: 'English', flag: 'assets/images/flags/flag1.png' },
    { id: 'jp', name: 'Japan', flag: 'assets/images/flags/flag2.png' },
    { id: 'fr', name: 'France', flag: 'assets/images/flags/flag3.png' },
    { id: 'de', name: 'Germany', flag: 'assets/images/flags/flag4.png' },
    { id: 'kr', name: 'South Korea', flag: 'assets/images/flags/flag5.png' },
    { id: 'bd', name: 'Bangladesh', flag: 'assets/images/flags/flag6.png' },
    { id: 'in', name: 'India', flag: 'assets/images/flags/flag7.png' },
    { id: 'ca', name: 'Canada', flag: 'assets/images/flags/flag8.png' },
  ];

  selectedLanguage: any = this.languages[0];

  changeLanguage(lang: any): void {
    this.selectedLanguage = lang;
  }

  // Notifications
  notifications = [
    {
      title: 'Congratulations',
      message: 'Your profile has been Verified.',
      time: '23 Mins ago',
      icon: 'bitcoin-icons:verify-outline',
      type: 'icon',
    },
    {
      title: 'Ronald Richards',
      message: 'You can stitch between artboards',
      time: '23 Mins ago',
      image: 'assets/images/notification/profile-1.png',
      type: 'image',
    },
    {
      title: 'Arlene McCoy',
      message: 'Invite you to prototyping',
      time: '23 Mins ago',
      text: 'AM',
      type: 'text',
    },
  ];

  // Sidebar
  toggleSidebar(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.querySelector('.sidebar')?.classList.add('sidebar-open');
      document.body.classList.add('overlay-active');
    }
  }

  // Theme
  theme: 'light' | 'dark' = 'light';

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (saved) {
      this.theme = saved;
      document.documentElement.setAttribute('data-theme', saved);
    }
  }

  toggleTheme(): void {
    this.theme = this.theme === 'light' ? 'dark' : 'light';

    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.setAttribute('data-theme', this.theme);
      localStorage.setItem('theme', this.theme);
    }
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}