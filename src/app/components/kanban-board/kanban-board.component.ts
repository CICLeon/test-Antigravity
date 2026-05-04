import { Component, computed, inject } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { TaskFormComponent } from '../task-form/task-form.component';
import { KanbanColumnComponent } from '../kanban-column/kanban-column.component';
import { TaskStatsComponent } from '../task-stats/task-stats.component';
import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [TaskFormComponent, KanbanColumnComponent, TaskStatsComponent],
  templateUrl: './kanban-board.component.html',
  styleUrl: './kanban-board.component.css'
})
export class KanbanBoardComponent {
  private readonly taskService = inject(TaskService);

  readonly tasks = this.taskService.tasks;

  readonly pendingTasks = computed(() => this.tasks().filter(t => t.status === 'pending'));
  readonly inProgressTasks = computed(() => this.tasks().filter(t => t.status === 'in-progress'));
  readonly completedTasks = computed(() => this.tasks().filter(t => t.status === 'completed'));
  
  readonly pendingCount = computed(() => this.pendingTasks().length + this.inProgressTasks().length);
  readonly completedCount = computed(() => this.completedTasks().length);
  readonly totalCount = computed(() => this.tasks().length);

  onTaskAdded(taskData: Omit<Task, 'id' | 'status'>) {
    this.taskService.addTask(taskData);
  }

  onTaskMoved(event: {taskId: string, status: TaskStatus}) {
    this.taskService.updateTaskStatus(event.taskId, event.status);
  }

  onTaskDeleted(taskId: string) {
    this.taskService.deleteTask(taskId);
  }

  onTaskCompleted(taskId: string) {
    this.taskService.updateTaskStatus(taskId, 'completed');
  }
}
