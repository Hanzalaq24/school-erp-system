import { Component, Input } from '@angular/core';

@Component({
  selector: 'iconify-icon',
  standalone: true,
  template: '',
})
export class IconifyIconComponent {
  @Input() icon: string | undefined;
}