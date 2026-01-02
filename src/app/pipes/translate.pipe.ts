import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslationService } from '../services/translation.service';
import { ThemeService } from '../services/theme.service';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false // Impure because it needs to react to signal changes immediately if referenced
})
export class TranslatePipe implements PipeTransform {
  translationService = inject(TranslationService);
  themeService = inject(ThemeService); 

  transform(key: string): string {
    // We register dependency on the signal just to trigger change detection
    this.themeService.lang(); 
    return this.translationService.get(key);
  }
}
