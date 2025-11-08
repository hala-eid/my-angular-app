import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { RouterLink } from '@angular/router';
import { Post } from '../models/models';
import { AuthService } from '../auth.service';
@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, RouterModule,RouterLink],
    templateUrl: './users.html',
    styleUrls: ['./users.css']
})
 
export class usersComponent implements OnInit {
   posts: Post[] = [];
 
  constructor(private authservice : AuthService) {}
 
  ngOnInit(): void {
    this.authservice.getPosts().subscribe((data: Post[]) => {
      this.posts = data;
    });
  }
}