import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Activity } from './activity/activity';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Activity],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('third-angular-app');
}
