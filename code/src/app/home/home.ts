import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Index } from './index';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterOutlet, CommonModule, Index],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
}