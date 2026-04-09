import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BlogEntry {
  _id?: string;
  title: string;
  author: {
    username: string;
    lastName: string;
  };
  category: string;
  description: string;
  creationDate?: Date;
  editDates?: Date[];
  impressionCount?: number;
  content: {
    text: string;
    links: string[];
    images: string[];
  };
  commentsAllowed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  private readonly apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getEntries(): Observable<BlogEntry[]> {
    return this.http.get<BlogEntry[]>(`${this.apiUrl}/entries`);
  }

  createEntry(entry: BlogEntry): Observable<any> {
    return this.http.post(`${this.apiUrl}/entries`, entry);
  }
}
