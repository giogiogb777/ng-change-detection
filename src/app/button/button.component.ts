import { Component } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {
  loadChangeDetection() {
    console.log('ButtonComponent change detection triggered');
    return true;
  }
}
