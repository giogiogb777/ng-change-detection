import { Component } from '@angular/core';

@Component({
  selector: 'app-component-one',
  templateUrl: './component-one.component.html',
  styleUrls: ['./component-one.component.scss']
})
export class ComponentOneComponent {
  loadChangeDetection() {
    console.log('ComponentOneComponent change detection triggered');
    return true;
  }
}
