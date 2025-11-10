import { Component, Input } from '@angular/core';
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { ChatMessage } from '../../models/chat-message';

@Component({
  selector: 'app-chat-history',
  standalone: true,
  imports: [CommonModule, DatePipe, NgClass],
  templateUrl: './chat-history.component.html',
  styleUrl: './chat-history.component.scss'
})
export class ChatHistoryComponent {
  @Input() messages: ChatMessage[] | null = [];
  @Input() isProcessing = false;

  trackById(_: number, message: ChatMessage): string {
    return message.id;
  }

  roleLabel(message: ChatMessage): string {
    if (message.role === 'user') {
      return 'You';
    }
    if (message.role === 'system') {
      return 'System';
    }
    return 'Assistant';
  }
}
