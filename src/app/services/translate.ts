import { Service } from '@angular/core';

declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google?: any;
  }
}

@Service()
export class Translate {

 private initialized = false;
  private readonly elementId = 'google_translate_element';

  init(): void {
    if (this.initialized) return;

    window.googleTranslateElementInit = () => {
      new window.google!.translate.TranslateElement({
        pageLanguage: 'pt',
        includedLanguages: 'en,pt',
        autoDisplay: false
      }, this.elementId);

      this.initialized = true;
    };

    if (!document.querySelector(
      'script[src*="translate_a/element.js"]'
    )) {
      const script = document.createElement('script');

      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';

      script.async = true;

      document.body.appendChild(script);
    }
  }

  translate(language: 'pt' | 'en'): void {
    const select = document.querySelector(
      '.goog-te-combo'
    ) as HTMLSelectElement | null;

    if (!select) {
      console.warn('Google Translate ainda não foi carregado.');
      return;
    }

    select.value = language;
    select.dispatchEvent(new Event('change'));
  }
}
