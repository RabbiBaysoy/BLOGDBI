import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BlogService } from '../services/blog.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-entry',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatSnackBarModule,
  ],
  templateUrl: './create-entry.html',
  styleUrl: './create-entry.scss',
})
export class CreateEntry {
  form: FormGroup;
  loading = signal(false);
  categories = ['Travel', 'Tech', 'Lifestyle', 'Business', 'Other'];

  constructor(
    private fb: FormBuilder,
    private blogService: BlogService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      category: ['', Validators.required],
      authorUsername: ['', [Validators.required, Validators.minLength(3)]],
      authorLastName: ['', [Validators.required, Validators.minLength(2)]],
      contentText: ['', [Validators.required, Validators.minLength(20)]],
      contentLinks: [''],
      contentImages: [''],
      commentsAllowed: [true],
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.snackBar.open('Please fill in all required fields', 'Close', {
        duration: 3000,
      });
      return;
    }

    this.loading.set(true);

    const formValue = this.form.value;
    const entry = {
      title: formValue.title,
      description: formValue.description,
      category: formValue.category,
      author: {
        username: formValue.authorUsername,
        lastName: formValue.authorLastName,
      },
      content: {
        text: formValue.contentText,
        links: formValue.contentLinks
          ? formValue.contentLinks.split(',').map((l: string) => l.trim())
          : [],
        images: formValue.contentImages
          ? formValue.contentImages.split(',').map((i: string) => i.trim())
          : [],
      },
      commentsAllowed: formValue.commentsAllowed,
    };

    this.blogService.createEntry(entry).subscribe({
      next: () => {
        this.loading.set(false);
        this.snackBar.open('Entry created successfully!', 'Close', {
          duration: 3000,
        });
        this.form.reset();
        this.router.navigate(['/entries']);
      },
      error: (err) => {
        this.loading.set(false);
        this.snackBar.open('Failed to create entry', 'Close', {
          duration: 3000,
        });
        console.error('Error creating entry:', err);
      },
    });
  }

  resetForm() {
    this.form.reset();
  }
}
