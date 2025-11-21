import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoApp } from './pages/todo-app/todo-app';

@Component({
  selector: 'app-root',
  imports: [TodoApp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-app');
}
