import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../auth.service';
import { Post } from '../models/models';
@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-detail.html',
  styleUrls: ['./user-detail.css']
})
 
export class userDetailComponent  {
  post!: Post;
 
  constructor(
    private route: ActivatedRoute,
    private authservice : AuthService
  ) {
    let id = Number(this.route.snapshot.paramMap.get('id'));
    this.authservice.getPosts().subscribe(posts => {
      this.post = posts.find(p => p.id === id)!;
    });
  }
}