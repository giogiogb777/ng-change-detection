import { Component } from '@angular/core';

@Component({
  selector: 'app-sibling',
  templateUrl: './sibling.component.html',
  styleUrls: ['./sibling.component.scss']
})
export class SiblingComponent {
  clickCount = 0;
  cdCount = 0;

  loadChangeDetection(): boolean {
    this.cdCount++;
    console.log('SiblingComponent change detection triggered', this.cdCount);
    return true;
  }

  onClick(): void {
    this.clickCount++;
    console.log('Sibling button clicked!');
  }
}
