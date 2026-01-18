import {Component, Input} from "@angular/core";
import {CommonModule} from "@angular/common";


@Component({
  selector: 'certificate-content',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content.component.html',
  styleUrl: './content.component.scss'
})
export class ContentComponent {
  @Input()
  toggleValue: boolean = false
}
