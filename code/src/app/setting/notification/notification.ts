import { Component, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';

@Component({
  selector: 'app-notification',
  imports: [Breadcrumb],
  templateUrl: './notification.html',
  styleUrl: './notification.css',
})
export class Notification implements OnDestroy {


  ngOnDestroy() {
    // Clean up if needed
  }
}