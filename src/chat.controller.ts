
import { Body, Controller, Get, Post, BadRequestException } from '@nestjs/common';
import { ChatService } from './chat.service.js';

@Controller('chat')
export class ChatController {
    constructor(private readonly chatService: ChatService) { }

    @Get('messages')
    getMessages() {
        return {
            messages: this.chatService.getMessages(),
        };
    }

    @Post('messages')
    addMessage(@Body() body: { name: string; text: string }) {
        if (
            typeof body?.name !== 'string' ||
            typeof body?.text !== 'string' ||
            body.name.trim().length < 2 ||
            !body.text.trim()
        ) {
            throw new BadRequestException('Taxallus yoki xabar noto‘g‘ri.');
        }

        return {
            message: this.chatService.addMessage(body.name, body.text),
        };
    }
}
