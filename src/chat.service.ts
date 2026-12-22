
import { Injectable } from '@nestjs/common';

@Injectable()
export class ChatService {
    private messages: any[] = [];

    getMessages() {
        return this.messages;
    }

    addMessage(name: string, text: string) {
        const message = {
            id: Date.now().toString(),
            name: name.trim().slice(0, 25),
            text: text.trim().slice(0, 500),
            createdAt: new Date().toISOString(),
        };

        this.messages.push(message);

        if (this.messages.length > 100) {
            this.messages.shift();
        }

        return message;
    }
}
