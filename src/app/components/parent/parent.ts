import { Component, Input, OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges, ViewChild, ElementRef } from '@angular/core';
import { Child } from '../child/child';
import { LifecycleService } from '../../services/lifecycle';
@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.scss'
})
export class Parent implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input() parentName = '';
  @ViewChild('parentHeading')
  parentHeading!: ElementRef;
  children: {
    name: string;
    showGrandchild: boolean;
  }[] = [];
  childCounter = 3;
  receivedMessage = '';
  childDetails = {
  name: 'Initial Name'
  };

  constructor(private lifecycleService: LifecycleService) {
  console.log(
    `[${new Date().toLocaleTimeString()}] Parent Component - constructor`
  );
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.log('ngOnChanges');

    if (changes['parentName'] && !changes['parentName'].firstChange) {
      this.updateChildren();
    }
  }

  ngOnInit(): void {
    this.log('ngOnInit');
    this.updateChildren();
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
    console.log('Parent Heading:', this.parentHeading.nativeElement.textContent);
  }

  ngAfterViewChecked(): void {
    this.log('ngAfterViewChecked');
  }

  ngOnDestroy(): void {
    this.log('ngOnDestroy');
  }

  receiveMessage(message: string): void {
  this.receivedMessage = message;
  }
  addChild(): void {
  this.childCounter++;

  this.children.push({
    name: `Child Component ${this.childCounter}`,
    showGrandchild: false
  });
  }
  removeChild(): void {
  if (this.children.length > 0) {
    this.children.pop();
  }
  }
  updateChild(): void {
  if (this.children.length > 0) {
    this.children[0].name =
      this.children[0].name + ' Updated';
    }
  }

  mutateObjectProperty(): void {
  this.childDetails.name = 'Updated Name';
  console.log(
    'Parent changed object property:',
    this.childDetails.name
    );
  }

  private log(hook: string): void {
    this.lifecycleService.addLog(this.parentName, hook);
  }

  private updateChildren(): void {
    if (this.parentName === 'Parent Component 1') {
      this.children = [
        { name: 'Child Component 1', showGrandchild: true },
        { name: 'Child Component 2', showGrandchild: false }
      ];
    } else {
      this.children = [
        { name: 'Child Component 3', showGrandchild: true }
      ];
    }
  }
}
