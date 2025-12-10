import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

interface Person {
  firstName: string;
  lastName: string;
  age: number;
}

@Component({
  selector: 'app-playground',
  templateUrl: './playground.component.html',
  styleUrls: ['./playground.component.scss']
})
export class PlaygroundComponent {
  // Sample data
  people: Person[] = [
    { firstName: 'Elana', lastName: 'Olsen', age: 25 },
    { firstName: 'John', lastName: 'Smith', age: 30 },
    { firstName: 'Maria', lastName: 'Garcia', age: 28 },
  ];

  currentPersonIndex = 0;
  currentPerson: Person = this.people[0];

  // Counters to track calculations
  manualCalculationCount = 0;
  getterCalculationCount = 0;

  // For async pipe demo
  person$ = new BehaviorSubject<Person | null>(null);

  constructor() {
    // Simulate async data loading
    setTimeout(() => {
      this.person$.next(this.people[0]);
    }, 1000);
  }

  // Manual calculation method (called in template)
  calculateFullNameManual(): string {
    this.manualCalculationCount++;
    return `${this.currentPerson.firstName} ${this.currentPerson.lastName}`;
  }

  // Getter approach
  private _getterCount = 0;
  get fullNameGetter(): string {
    this._getterCount++;
    this.getterCalculationCount = this._getterCount;
    return `${this.currentPerson.firstName} ${this.currentPerson.lastName}`;
  }

  // Age in seconds (for impure calculation demo)
  get ageInSeconds(): number {
    return this.currentPerson.age * 365 * 24 * 60 * 60;
  }

  nextPerson(): void {
    this.currentPersonIndex = (this.currentPersonIndex + 1) % this.people.length;
    this.currentPerson = this.people[this.currentPersonIndex];
    this.person$.next(this.currentPerson);
  }

  doSomethingUnrelated(): void {
    // This triggers change detection but doesn't change person data
    console.log('Did something unrelated in parent component');
  }

  onMouseOver(): void {
    console.log('Mouse over triggered');
  }

  onMouseOut(): void {
    console.log('Mouse out triggered');
  }

  onMouseMove(): void {
    // This fires a LOT - demonstrates excessive change detection
  }
}
