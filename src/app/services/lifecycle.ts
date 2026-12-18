import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
export interface LifecycleLog {
  component: string;
  hook: string;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class LifecycleService {
  private logsSubject = new BehaviorSubject<LifecycleLog[]>([]);
  logs$ = this.logsSubject.asObservable();
  addLog(component: string, hook: string): void {
    const log: LifecycleLog = {
      component,
      hook,
      timestamp: new Date().toLocaleTimeString()
    };
    console.log(
      `[${log.timestamp}] ${component} - ${hook}`
    );
    this.logsSubject.next([
      ...this.logsSubject.value,
      log
    ]);
  }
  clearLogs(): void {
    this.logsSubject.next([]);
  }
}
