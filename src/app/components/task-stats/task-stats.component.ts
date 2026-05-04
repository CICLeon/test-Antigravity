import { Component, input } from '@angular/core';

@Component({
  selector: 'app-task-stats',
  standalone: true,
  templateUrl: './task-stats.component.html',
  styleUrl: './task-stats.component.css'
})
export class TaskStatsComponent {
  readonly pendingCount = input.required<number>();
  readonly completedCount = input.required<number>();
  readonly totalCount = input.required<number>();
}
