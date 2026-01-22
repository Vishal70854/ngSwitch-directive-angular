import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-activity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity.html',
  styleUrl: './activity.css',
})
export class Activity implements OnInit{

  activities: any[] =[];
  message: string="wElCoMe vIShaL";
  amount: number=500;

  constructor(private http: HttpClient,
  private cdr: ChangeDetectorRef) {}
  
  ngOnInit(): void {
    this.http
      .get<any[]>('https://mocki.io/v1/32934345-a4e9-4f2c-8b8c-a3469e62197a')
      .subscribe(data => {
        // ✅ force reference change
        this.activities = [...data];
        this.cdr.detectChanges(); // 🔥 force render
      });
  }
  
  // ngOnInit(): void {
  //   let response = this.http.get("https://mocki.io/v1/32934345-a4e9-4f2c-8b8c-a3469e62197a");
  //   response.subscribe((data) => this.activities=data);
  // }
}
