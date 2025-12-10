import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'logger'
})
export class LoggerPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    console.log('LoggerPipe called...')
    return value;
  }

}
