import { Component, OnInit, signal } from '@angular/core';
import { Translate } from '../../services/translate';

@Component({
  imports: [],
  selector: 'app-language-switcher-component',
  styleUrl: './language-switcher-component.css',
  templateUrl: './language-switcher-component.html',
})
export class LanguageSwitcherComponent implements OnInit {

  currentLanguage = signal<'pt' | 'en'>('pt');

  constructor(
    private translationService: Translate
  ) {}

  ngOnInit(): void {
    this.translationService.init();
  }

  changeLanguage(language: 'pt' | 'en'): void {
    this.currentLanguage.set(language);
    this.translationService.translate(language);
  }
}
