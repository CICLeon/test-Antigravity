import { Component, input, output } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css'
})
export class TaskCardComponent {
  readonly task = input.required<Task>();
  
  readonly deleted = output<string>();
  readonly completed = output<string>();

  onDelete() {
    this.deleted.emit(this.task().id);
  }

  onComplete() {
    this.completed.emit(this.task().id);
  }
  
  onDragStart(event: DragEvent) {
    if (event.dataTransfer) {
      event.dataTransfer.setData('text/plain', this.task().id);
      event.dataTransfer.effectAllowed = 'move';
      
      // Add a slight delay before adding the dragging class so it doesn't disappear immediately
      setTimeout(() => {
        (event.target as HTMLElement).classList.add('dragging');
      }, 0);
    }
  }

  onDragEnd(event: DragEvent) {
    (event.target as HTMLElement).classList.remove('dragging');
  }
}
