import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Parent } from './components/parent/parent';
import { LifecycleService } from './services/lifecycle';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Parent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  showParent1 = true;
  hideParent2 = false;
  toggleParent2(): void {
    this.hideParent2 = !this.hideParent2;
  }
  logs$;
  constructor(private lifecycleService: LifecycleService) {
    this.logs$ = this.lifecycleService.logs$;
  }
  destroyParent(): void {
    this.showParent1 = false;
  }
  recreateParent(): void {
    this.showParent1 = true;
  }
  clearLogs(): void {
    this.lifecycleService.clearLogs();
  }
}
