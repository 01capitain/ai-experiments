import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-composer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chat-composer.component.html',
  styleUrl: './chat-composer.component.scss'
})
export class ChatComposerComponent {
  @Input() disabled = false;
  @Output() readonly sendMessage = new EventEmitter<string>();

  message = '';

  submit(): void {
    const trimmed = this.message.trim();
    if (!trimmed || this.disabled) {
      return;
    }

    this.sendMessage.emit(trimmed);
    this.message = '';
  }

  handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    }
  }
}
