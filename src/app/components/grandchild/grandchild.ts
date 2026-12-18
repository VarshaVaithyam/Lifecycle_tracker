import { Input, Component, OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy } from '@angular/core';
import { LifecycleService } from '../../services/lifecycle';
@Component({
  selector: 'app-grandchild',
  standalone: true,
  imports: [],
  templateUrl: './grandchild.html',
  styleUrl: './grandchild.scss'
})
export class Grandchild implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input() grandchildName = 'Grandchild Component';
  constructor(private lifecycleService: LifecycleService) {}

  ngOnChanges(): void {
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
    this.lifecycleService.addLog(this.grandchildName, hook);
  }
}
