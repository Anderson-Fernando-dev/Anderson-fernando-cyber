import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Translate } from './services/translate';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Anderson-Fernando');

   constructor(private translateService: Translate){

  }


    // Função para chamar a tradução para inglês
   translateToEnglish() {
    this.translateService.translateToEnglish();
  }

  translateToEnglish1() {
    this.translateService.translateToEnglish1();
  }
}
