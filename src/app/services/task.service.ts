import { Injectable, signal } from '@angular/core';
import { Task, TaskStatus } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  readonly tasks = signal<Task[]>([]);

  addTask(task: Omit<Task, 'id' | 'status'>) {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      status: 'pending'
    };
    this.tasks.update(tasks => [...tasks, newTask]);
  }

  deleteTask(id: string) {
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
  }

  updateTaskStatus(id: string, status: TaskStatus) {
    this.tasks.update(tasks => tasks.map(t => t.id === id ? { ...t, status } : t));
  }
}
