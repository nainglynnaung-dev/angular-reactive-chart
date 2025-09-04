import {Component, signal} from '@angular/core';
@Component({
  selector: 'app-enter',
  templateUrl: 'animation.html',
  styleUrls: ['animation.css'],
})
export class Enter {
  isShown = signal(false);
  toggle() {
    this.isShown.update((isShown) => !isShown);
  }
}