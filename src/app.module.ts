
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BookingsController } from './bookings.controller.js';
import { BookingsService } from './bookings.service.js';
import { ChatController } from './chat.controller.js';
import { ChatService } from './chat.service.js';

@Module({
  imports: [],
  controllers: [
    AppController,
    BookingsController,
    ChatController,
  ],
  providers: [
    AppService,
    BookingsService,
    ChatService,
  ],
})
export class AppModule { }
