import {Component, EventEmitter, Output} from "@angular/core";
import {FormsModule} from "@angular/forms";


@Component({
  selector: 'certificate-header',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  switchValue: boolean = false

  @Output() switchChange = new EventEmitter<boolean>();
  onSwitchChange(value: boolean): void {
    this.switchChange.emit(value);
 }
}
