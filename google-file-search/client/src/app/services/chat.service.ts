import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ChatMessage, ChatRole } from '../models/chat-message';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private readonly messagesSubject = new BehaviorSubject<ChatMessage[]>([
    this.createMessage(
      'bot',
      'Hi there! I am your HelpKit sandbox assistant. Ask me anything to see how the chat experience feels.'
    )
  ]);
  readonly messages$ = this.messagesSubject.asObservable();

  private readonly processingSubject = new BehaviorSubject<boolean>(false);
  readonly isProcessing$ = this.processingSubject.asObservable();

  sendMessage(rawContent: string): void {
    const content = rawContent.trim();
    if (!content || this.processingSubject.value) {
      return;
    }

    const userMessage = this.createMessage('user', content);
    this.messagesSubject.next([...this.messagesSubject.value, userMessage]);
    this.processingSubject.next(true);

    const responseDelay = 800 + Math.round(Math.random() * 800);
    setTimeout(() => {
      const reply = this.createMessage('bot', this.buildMockResponse(content));
      this.messagesSubject.next([...this.messagesSubject.value, reply]);
      this.processingSubject.next(false);
    }, responseDelay);
  }

  private createMessage(role: ChatRole, content: string): ChatMessage {
    return {
      id: crypto.randomUUID(),
      role,
      content,
      timestamp: new Date()
    };
  }

  private buildMockResponse(prompt: string): string {
    return [
      `You said: "${prompt}".`,
      'In a real setup this is where the LLM preview would appear.',
      'Feel free to wire this service up to the Nest chat endpoint when ready.'
    ].join(' ');
  }
}
