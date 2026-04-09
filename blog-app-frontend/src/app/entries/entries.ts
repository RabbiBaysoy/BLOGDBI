import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BlogService, BlogEntry } from '../services/blog.service';

@Component({
  selector: 'app-entries',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './entries.html',
  styleUrl: './entries.scss',
})
export class Entries implements OnInit {
  entries = signal<BlogEntry[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(private blogService: BlogService) {}

  ngOnInit() {
    this.loadEntries();
  }

  loadEntries() {
    this.loading.set(true);
    this.error.set(null);
    this.blogService.getEntries().subscribe({
      next: (data) => {
        this.entries.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load entries');
        this.loading.set(false);
        console.error('Error loading entries:', err);
      },
    });
  }
}
