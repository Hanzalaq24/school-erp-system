import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Nav } from './nav/nav';
import { Sidebar } from './sidebar/sidebar';
import { Footer } from './footer/footer';
import { ThemeCustomization } from '../layouts';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, Nav, Sidebar, Footer, ThemeCustomization],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
}