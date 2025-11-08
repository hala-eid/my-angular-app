import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from './models/models';
@Injectable({ providedIn: 'root' })  // service available app-wide
export class AuthService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
   private loggedIn = false;  
  // Reactive state to hold user email (null if no user logged in)
  userEmail = signal<string | null>(null);
 
 
   constructor(private http: HttpClient) {
   
   }
 login(email: string) {
    this.userEmail.set(email);
    console.log(`User logged in with email: ${email}`);
    this.loggedIn = true;
  }
 
  register(email: string) {
    this.userEmail.set(email);
    console.log(`User registered with email: ${email}`);
    this.loggedIn = true;
  }
 
  logout() {
    this.userEmail.set(null);
    console.log('User logged out');
    this.loggedIn = false;
  }
 
  // HTTP login/register
  loginHttp(data: any): Observable<any> {
    return this.http.post('https://your-api.com/login', data);
  }
 
  registerHttp(data: any): Observable<any> {
    return this.http.post('https://your-api.com/register', data);
  }
 
 isLoggedIn(): boolean {
    return this.loggedIn;
  }
 
 
 
  // Fetch all posts
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl);
  }
 
  // Fetch single post by ID
  getPostById(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/${id}`);
  }
}