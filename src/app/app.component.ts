import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {HeaderComponent} from "./modules/header/header.component";
import {ContentComponent} from "./modules/content/content.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeaderComponent, ContentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  toggleValue!: boolean
  switchValue(value: boolean): void {
    this.toggleValue = value
    console.log(this.toggleValue)
  }

}
