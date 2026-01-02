import { Injectable, signal, effect } from '@angular/core';

export type Lang = 'en' | 'ar';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  theme = signal<'dark' | 'light'>('dark');
  lang = signal<Lang>('en');

  constructor() {
    // Load from storage if available
    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as 'dark' | 'light';
      if (savedTheme) this.theme.set(savedTheme);

      const savedLang = localStorage.getItem('lang') as Lang;
      if (savedLang) this.lang.set(savedLang);
    }

    // Effect to apply classes
    effect(() => {
      const currentTheme = this.theme();
      const currentLang = this.lang();
      
      if (typeof document !== 'undefined') {
        const body = document.body;
        
        // Theme
        if (currentTheme === 'light') {
          body.classList.add('light-mode');
        } else {
          body.classList.remove('light-mode');
        }

        // Lang / Direction
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        
        // Save
        localStorage.setItem('theme', currentTheme);
        localStorage.setItem('lang', currentLang);
      }
    });
  }

  toggleTheme() {
    this.theme.update(t => t === 'dark' ? 'light' : 'dark');
  }

  toggleLang() {
    this.lang.update(l => l === 'en' ? 'ar' : 'en');
  }
}
