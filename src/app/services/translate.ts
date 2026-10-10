import { Service } from '@angular/core';

@Service()
export class Translate {




   // Função para carregar o Google Translate e iniciar a tradução
   translateToEnglish() {
    const googleTranslateElement: any = document.querySelector('.goog-te-combo');
    if (googleTranslateElement) {
      googleTranslateElement.value = 'pt-PT'; // Define para inglês
      googleTranslateElement.dispatchEvent(new Event('change')); // Dispara o evento de mudança de idioma
    }
  }


   // Função para carregar o Google Translate e iniciar a tradução
   translateToEnglish1() {
    const googleTranslateElement: any = document.querySelector('.goog-te-combo');
    if (googleTranslateElement) {
      googleTranslateElement.value = 'en'; // Define para inglês
      googleTranslateElement.dispatchEvent(new Event('change')); // Dispara o evento de mudança de idioma
    }
  }
}
