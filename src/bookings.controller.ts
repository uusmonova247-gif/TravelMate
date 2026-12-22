
import {
    Body,
    Controller,
    Get,
    Post,
    Patch,
    Param,
    Query,
    BadRequestException
} from '@nestjs/common';

import { BookingsService } from './bookings.service.js';

@Controller('bookings')
export class BookingsController {
    constructor(private readonly bookingsService: BookingsService) { }

    @Get()
    getAll() {
        return this.bookingsService.getAll();
    }

    @Get('seats')
    getSeats(
        @Query('flightId') flightId: string,
        @Query('date') date: string
    ) {
        if (!flightId || !date) {
            throw new BadRequestException('flightId va date kerak');
        }

        return this.bookingsService.getBookedSeats(flightId, date);
    }

    @Post()
    create(@Body() body: any) {
        const required = [
            'flightId', 'flightNumber', 'airline',
            'from', 'to', 'date', 'time',
            'passenger', 'phone', 'seat'
        ];

        for (const field of required) {
            if (!body[field]) {
                throw new BadRequestException(`${field} kiritilishi shart`);
            }
        }

        const result = this.bookingsService.create({
            flightId: String(body.flightId),
            flightNumber: String(body.flightNumber),
            airline: String(body.airline),
            from: String(body.from),
            to: String(body.to),
            date: String(body.date),
            time: String(body.time),
            passenger: String(body.passenger),
            phone: String(body.phone),
            seat: String(body.seat),
            price: Number(body.price) || 0
        });

        if (!result.success) {
            throw new BadRequestException(result.message);
        }

        return result;
    }

    @Patch(':id/cancel')
    cancel(@Param('id') id: string) {
        return this.bookingsService.cancel(id);
    }
}
