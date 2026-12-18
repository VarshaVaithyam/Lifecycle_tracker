# Angular Lifecycle Hooks – Parent & Child Components

1. Introduction
This project is developed to understand and demonstrate Angular component lifecycle hooks using multiple parent, child, and grandchild components.
I created an interactive Angular application to observe how components are initialized, updated, checked, and destroyed. The application also displays lifecycle events with timestamps in a dashboard.

2. Component Hierarchy
The application follows the required component structure:
AppComponent
│
├── ParentComponent 1
│   ├── ChildComponent 1
│   │   └── GrandChildComponent 1
│   │
│   └── ChildComponent 2
│
└── ParentComponent 2
    └── ChildComponent 3
        └── GrandChildComponent 2
```

3. Technologies Used
- Angular
- TypeScript
- HTML
- SCSS
- RxJS

4. Features Implemented
- Implemented all eight Angular lifecycle hooks.
- Added console logs containing component names, lifecycle hook names, and timestamps.
- Used `@Input()` for parent-to-child communication.
- Used `@Output()` and `EventEmitter` for child-to-parent communication.
- Added buttons to dynamically add and remove child components.
- Implemented child input updates.
- Added functionality to destroy and recreate Parent Component 1.
- Used `<ng-content>` for content projection.
- Used `@ViewChild()` to access an element in the parent component.
- Created a shared lifecycle service to collect events from all components.
- Developed a dashboard to display lifecycle logs and timestamps.

5. Lifecycle Hooks
The following eight lifecycle hooks are implemented:
- ngOnChanges(): Called when an input property changes. 
- ngOnInit(): Called once after initial input properties are initialized. 
- ngDoCheck(): Called during Angular change detection. 
- ngAfterContentInit(): Called after projected content is initialized. 
- ngAfterContentChecked(): Called after projected content is checked. 
- ngAfterViewInit(): Called after the component view is initialized. 
- ngAfterViewChecked(): Called after the component view is checked. 
- ngOnDestroy(): Called just before a component is destroyed. 

6. Experiments and Observations

1. Which lifecycle hook executes first?
For a component receiving input values, ngOnChanges() is the first lifecycle hook to execute. The constructor runs before lifecycle hooks, but it is not a lifecycle hook.

2. Does ngOnChanges() execute before ngOnInit()?
Yes. When a component has input properties, the initial ngOnChanges()executes before ngOnInit().

3. What happens when parent input values change?
When the parent updates a child's input value, Angular detects the change and calls the child's ngOnChanges() hook.

4. Does changing a normal variable trigger ngOnChanges()?
No. Changing a normal variable does not trigger ngOnChanges() because it is not an input property. However, Angular change detection can update the value displayed in the UI.

5. What happens when an object property changes without changing its reference?
When an object property is modified without changing the object's reference, ngOnChanges() is not triggered for that object input. However, the updated property is reflected in the UI during change detection.

6. What happens to child components when the parent is destroyed?
When the parent component is destroyed, its child and grandchild components are also destroyed. Their ngOnDestroy() hooks are executed.

7. Does hiding a component using CSS trigger ngOnDestroy()?
No. Hiding a component using CSS only changes its visibility. The component remains active, and ngOnDestroy() is not called.

8. What is the difference between ngAfterContentInit() and ngAfterViewInit()?
ngAfterContentInit() executes after the projected content is initialized using <ng-content>.ngAfterViewInit() executes after the component's own view and child views are initialized.The content initialization hook executes before the view initialization hook.

9. How frequently does ngDoCheck() execute?
ngDoCheck() executes during Angular change detection cycles. It can execute multiple times during user interactions and other change detection runs. It does not execute at a fixed time interval.

10. What is the difference between constructor and ngOnInit()?
The constructor executes when the component instance is created and is mainly used for dependency injection.ngOnInit() executes once after Angular initializes the component's input properties. It is generally used for component initialization logic.

7. Lifecycle Event Dashboard
A shared LifecycleService is used to collect lifecycle events from Parent, Child, and Grandchild components.
Each event contains:
-Component Name
- Lifecycle Hook
- Execution Timestamp
The dashboard displays the collected events in a table and also provides a button to clear the logs.

8. How to Run the Application
Step 1: Install the project dependencies.
npm install
Step 2: Start the Angular development server.
ng serve
Step 3: Open the application in your browser.
http://localhost:4200

9.Screenshots
- application_hierarchy_top.png: Displays the top section of the application and its component hierarchy.
- application_hierarchy_bottom.png: Displays the remaining component hierarchy, including child and grandchild components.
- add_child.png: Demonstrates dynamically adding a new child component to the parent component.
- remove_child.png: Demonstrates removing a child component dynamically.
- child_removal.png: Shows the child component being destroyed and its ngOnDestroy() lifecycle hook executing.
- lifecycle_console_logs.png: Displays lifecycle hook execution logs in the browser console with component names and timestamps.
- lifecycle_dashboard.png: Displays the Lifecycle Event Dashboard with component names, lifecycle hooks, timestamps, and total event count.
- parent_child_communication.png: Demonstrates parent-to-child communication using @Input() and child-to-parent communication using @Output().
- parent_destruction.png: Demonstrates destroying a parent component and observing the destruction of its child components.
- parent_removal.png: Shows the parent component removal behavior and corresponding lifecycle events.
- toggle_parent.png: Demonstrates toggling the visibility of Parent Component 2 using CSS without destroying the component.

10. Conclusion
Through this project, I understood how Angular manages component creation, input changes, change detection, content projection, view initialization, and component destruction.
By implementing the lifecycle hooks in multiple components and observing their execution through console logs and the dashboard, I gained practical knowledge of Angular component lifecycle and parent-child communication.