import { Component } from '@angular/core';
import { Translate } from '../../services/translate';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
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
