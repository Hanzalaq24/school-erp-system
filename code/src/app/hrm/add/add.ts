import { Component, AfterViewInit, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../../layouts/breadcrumb/breadcrumb';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [Breadcrumb],
  templateUrl: './add.html',
  styleUrl: './add.css',
  })
export class Add implements AfterViewInit, OnDestroy {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initPasswordToggle();
      this.initDragAndDrop();
    }
  }

  initPasswordToggle() {
    const toggles = document.querySelectorAll('.toggle-password');
    toggles.forEach(toggle => {
      toggle.addEventListener('click', (event) => {
        const icon = event.target as HTMLElement;
        icon.classList.toggle("ri-eye-off-line");
        const targetId = icon.getAttribute("data-toggle");
        if (targetId) {
          const input = document.querySelector(targetId) as HTMLInputElement;
          if (input) {
            if (input.type === "password") {
              input.type = "text";
            } else {
              input.type = "password";
            }
          }
        }
      });
    });
  }

  initDragAndDrop() {
    const inputElements = document.querySelectorAll(".drop-zone__input") as NodeListOf<HTMLInputElement>;

    inputElements.forEach((inputElement) => {
      const dropZoneElement = inputElement.closest(".drop-zone") as HTMLElement;

      dropZoneElement.addEventListener("click", () => {
        inputElement.click();
      });

      inputElement.addEventListener("change", () => {
        if (inputElement.files && inputElement.files.length) {
          const file = inputElement.files[0];
          if (file) {
            this.updateThumbnail(dropZoneElement, file);
          }
        }
      });

      dropZoneElement.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropZoneElement.classList.add("drop-zone--over");
      });

      ["dragleave", "dragend"].forEach((type) => {
        dropZoneElement.addEventListener(type, () => {
          dropZoneElement.classList.remove("drop-zone--over");
        });
      });

      dropZoneElement.addEventListener("drop", (e) => {
        e.preventDefault();

        if (e.dataTransfer && e.dataTransfer.files.length) {
          inputElement.files = e.dataTransfer.files;
          const file = e.dataTransfer.files[0];
          if (file) {
            this.updateThumbnail(dropZoneElement, file);
          }
        }

        dropZoneElement.classList.remove("drop-zone--over");
      });
    });
  }

  updateThumbnail(dropZoneElement: HTMLElement, file: File) {
    let thumbnailElement = dropZoneElement.querySelector(".drop-zone__thumb") as HTMLElement;

    // First time - remove the prompt
    const promptElement = dropZoneElement.querySelector(".drop-zone__prompt");
    if (promptElement) {
      promptElement.remove();
    }

    // First time - there is no thumbnail element, so lets create it
    if (!thumbnailElement) {
      thumbnailElement = document.createElement("div");
      thumbnailElement.classList.add("drop-zone__thumb");
      dropZoneElement.appendChild(thumbnailElement);
    }

    thumbnailElement.dataset['label'] = file.name;

    // Show thumbnail for image files
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();

      reader.readAsDataURL(file);
      reader.onload = () => {
        if (reader.result) {
          thumbnailElement.style.backgroundImage = `url('${reader.result}')`;
        }
      };
    } else {
      thumbnailElement.style.backgroundImage = 'none';
    }
  }

  ngOnDestroy() {
    // Clean up if needed
  }
}