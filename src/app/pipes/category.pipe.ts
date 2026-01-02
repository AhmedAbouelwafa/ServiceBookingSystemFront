import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'category',
  standalone: true
})
export class CategoryPipe implements PipeTransform {
  transform(value: number): string {
    switch (value) {
      case 1: return 'Cleaning';
      case 2: return 'Maintenance';
      case 3: return 'Plumbing';
      case 4: return 'Gardening'; // guess
      case 5: return 'Electrical'; // guess
      default: return 'Service';
    }
  }
}
