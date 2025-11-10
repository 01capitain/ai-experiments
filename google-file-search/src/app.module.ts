import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChatController } from './chat/chat.controller';
import { ChatService } from './chat/chat.service';
import { FilesearchController } from './filesearch/filesearch.controller';
import { FilesearchService } from './filesearch/filesearch.service';

@Module({
  imports: [],
  controllers: [AppController, FilesearchController, ChatController],
  providers: [AppService, FilesearchService, ChatService],
})
export class AppModule {}
