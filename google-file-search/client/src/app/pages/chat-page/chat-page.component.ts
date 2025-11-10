import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, NgClass, NgIf } from '@angular/common';
import { ChatHistoryComponent } from '../../components/chat-history/chat-history.component';
import { ChatComposerComponent } from '../../components/chat-composer/chat-composer.component';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-chat-page',
  standalone: true,
  imports: [ChatHistoryComponent, ChatComposerComponent, AsyncPipe, NgIf, NgClass, DatePipe],
  templateUrl: './chat-page.component.html',
  styleUrl: './chat-page.component.scss'
})
export class ChatPageComponent {
  private readonly chatService = inject(ChatService);
  readonly messages$ = this.chatService.messages$;
  readonly processing$ = this.chatService.isProcessing$;
  readonly healthStatus$ = this.chatService.healthStatus$;

  handleSend(message: string): void {
    void this.chatService.sendMessage(message);
  }

  refreshHealth(): void {
    void this.chatService.checkHealth();
  }
}
