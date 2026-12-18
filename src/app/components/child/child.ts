
import { Component, Input, Output, EventEmitter, OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { Grandchild } from '../grandchild/grandchild';
import { LifecycleService } from '../../services/lifecycle';
@Component({
  selector: 'app-child',
  standalone: true,
  imports: [Grandchild],
  templateUrl: './child.html',
  styleUrl: './child.scss'
})
export class Child implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input() childName = '';
  @Input() showGrandchild = false;
  @Input() childDetails = {
  name: 'Initial Name'
  };
  normalVariable = 0;
  @Output() childEvent = new EventEmitter<string>();
  constructor(private lifecycleService: LifecycleService) {}

  ngOnChanges(changes: SimpleChanges): void {
    this.log('ngOnChanges');
  }

  ngOnInit(): void {
    this.log('ngOnInit');
  }

  ngDoCheck(): void {
    this.log('ngDoCheck');
  }

  ngAfterContentInit(): void {
    this.log('ngAfterContentInit');
  }

  ngAfterContentChecked(): void {
    this.log('ngAfterContentChecked');
  }

  ngAfterViewInit(): void {
    this.log('ngAfterViewInit');
  }

  ngAfterViewChecked(): void {
    this.log('ngAfterViewChecked');
  }

  ngOnDestroy(): void {
    this.log('ngOnDestroy');
  }

  private log(hook: string): void {
    this.lifecycleService.addLog(this.childName, hook);
  }

  notifyParent(): void {
    this.childEvent.emit(`${this.childName} sent an event to Parent`);
  }
  changeNormalVariable(): void {
  this.normalVariable++;
  console.log(
    'Normal variable changed:',
    this.normalVariable
  );
  }
  showObjectDetails(): void {
  console.log('Object property:', this.childDetails.name);
  }
}
