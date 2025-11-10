import { Component, Input } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ChatMessage } from '../../models/chat-message';

@Component({
  selector: 'app-chat-history',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './chat-history.component.html',
  styleUrl: './chat-history.component.scss'
})
export class ChatHistoryComponent {
  @Input() messages: ChatMessage[] | null = [];
  @Input() isProcessing = false;

  trackById(_: number, message: ChatMessage): string {
    return message.id;
  }
}
