export class ChatMessageDto {
  /**
   * Optional identifier that lets the backend tie messages together.
   */
  conversationId?: string;

  /**
   * The raw message sent by the client. Required.
   */
  message!: string;

  /**
   * Optional user identifier associated with the message.
   */
  userId?: string;

  /**
   * Arbitrary metadata payload sent alongside the message.
   */
  metadata?: Record<string, unknown>;
}
