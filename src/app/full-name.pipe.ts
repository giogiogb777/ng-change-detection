import { Pipe, PipeTransform } from '@angular/core';

interface Person {
  firstName: string;
  lastName: string;
  age: number;
}

@Pipe({
  name: 'fullName',
  pure: true // Pure pipe - only recalculates when input reference changes
})
export class FullNamePipe implements PipeTransform {
  transform(person: Person | null): string {
    if (!person) return 'null';
    console.log('FullNamePipe transform called'); // To show it's not called on every CD
    return `${person.firstName} ${person.lastName}`;
  }
}
