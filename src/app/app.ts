import { Component } from '@angular/core';
import { Activity } from './activity/activity';

@Component({
  selector: 'app-root',
  imports:  [Activity],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'third-angular-app';
}
