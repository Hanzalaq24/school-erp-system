import { Component, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';

@Component({
  selector: 'app-edit-guardian',
  standalone: true,
  imports: [Breadcrumb],
  templateUrl: './edit-guardian.html',
  styleUrl: './edit-guardian.css',
  
})
export class EditGuardian implements OnDestroy {
  isPasswordVisible = false;

  togglePassword() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  onFileChange(event: any, dropZone: HTMLElement) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.updateThumbnail(dropZone, file);
    }
  }

  onDragOver(event: DragEvent, dropZone: HTMLElement) {
    event.preventDefault();
    dropZone.classList.add('drop-zone--over');
  }

  onDragLeave(_event: DragEvent, dropZone: HTMLElement) {
    dropZone.classList.remove('drop-zone--over');
  }

  onDrop(event: DragEvent, dropZone: HTMLElement, fileInput: HTMLInputElement) {
    event.preventDefault();
    dropZone.classList.remove('drop-zone--over');

    if (event.dataTransfer?.files.length) {
      fileInput.files = event.dataTransfer.files;
      const file = event.dataTransfer.files[0];
      if (file) {
        this.updateThumbnail(dropZone, file);
      }
    }
  }

  updateThumbnail(dropZone: HTMLElement, file: File) {
    let thumbnailElement = dropZone.querySelector('.drop-zone__thumb') as HTMLElement;

    // First time - remove the prompt
    const prompt = dropZone.querySelector('.drop-zone__prompt');
    if (prompt) {
      prompt.remove();
    }

    // First time - there is no thumbnail element, so lets create it
    if (!thumbnailElement) {
      thumbnailElement = document.createElement('div');
      thumbnailElement.classList.add('drop-zone__thumb');
      dropZone.appendChild(thumbnailElement);
    }

    thumbnailElement.dataset['label'] = file.name;

    // Show thumbnail for image files
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();

      reader.readAsDataURL(file);
      reader.onload = () => {
        thumbnailElement.style.backgroundImage = `url('${reader.result}')`;
      };
    } else {
      thumbnailElement.style.backgroundImage = 'none';
    }
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}