import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal.component',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
// ModalComponent provides a reusable modal dialog with open/close functionality.
export class ModalComponent {
  @Input() isOpen = false; // Input property to control modal visibility
  @Output() close = new EventEmitter<void>(); // Event emitter for close action
  constructor() { } // Empty constructor
}
