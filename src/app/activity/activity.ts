import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-activity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity.html',
  styleUrl: './activity.css',
})
export class Activity implements OnInit{

  activities: any[] = [];

  constructor(private http : HttpClient) {}
  ngOnInit(): void {
    let response = this.http.get<any[]>("https://mocki.io/v1/32934345-a4e9-4f2c-8b8c-a3469e62197a");
    response.subscribe((data) => this.activities=data);
  }



}
