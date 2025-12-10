import { Component, Input, Output, EventEmitter } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface Person {
  firstName: string;
  lastName: string;
  age: number;
}

@Component({
  selector: 'app-person',
  templateUrl: './person.component.html',
  styleUrls: ['./person.component.scss']
})
export class PersonComponent {
  @Input() person!: Person;
  @Input() manualCalculationCount = 0;
  @Input() getterCalculationCount = 0;
  @Input() person$!: BehaviorSubject<Person | null>;

  @Output() manualCalculated = new EventEmitter<number>();
  @Output() getterCalculated = new EventEmitter<number>();

  private _manualCount = 0;
  private _getterCount = 0;

  // Manual calculation method (called every change detection!)
  calculateFullNameManual(): string {
    this._manualCount++;
    this.manualCalculated.emit(this._manualCount);
    return `${this.person.firstName} ${this.person.lastName}`;
  }

  // Getter approach (also called every change detection!)
  get fullNameGetter(): string {
    this._getterCount++;
    this.getterCalculated.emit(this._getterCount);
    return `${this.person.firstName} ${this.person.lastName}`;
  }

  get ageInSeconds(): number {
    return this.person?.age ? this.person.age * 365 * 24 * 60 * 60 : NaN;
  }

  onMouseOver(): void {
    console.log('Mouse over triggered');
  }

  onMouseOut(): void {
    console.log('Mouse out triggered');
  }

  onMouseMove(): void {
    // Fires frequently - demonstrates excessive change detection
  }

  doSomethingUnrelated(): void {
    console.log('Did something unrelated inside PersonComponent');
  }
}
