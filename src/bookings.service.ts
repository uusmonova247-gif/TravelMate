
import { Injectable } from '@nestjs/common';

export interface Booking {
    id: string;
    flightId: string;
    flightNumber: string;
    airline: string;
    from: string;
    to: string;
    date: string;
    time: string;
    passenger: string;
    phone: string;
    seat: string;
    price: number;
    status: 'upcoming' | 'cancelled';
}

@Injectable()
export class BookingsService {
    private bookings: Booking[] = [];

    getAll() {
        return this.bookings;
    }

    getBookedSeats(flightId: string, date: string) {
        return this.bookings
            .filter(b =>
                b.flightId === flightId &&
                b.date === date &&
                b.status === 'upcoming'
            )
            .map(b => b.seat);
    }

    create(data: Omit<Booking, 'id' | 'status'>) {
        const exists = this.bookings.some(b =>
            b.flightId === data.flightId &&
            b.date === data.date &&
            b.seat === data.seat &&
            b.status === 'upcoming'
        );

        if (exists) {
            return {
                success: false,
                message: 'Bu joy allaqachon band!'
            };
        }

        const booking: Booking = {
            ...data,
            id: 'TM-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
            status: 'upcoming'
        };

        this.bookings.push(booking);

        return {
            success: true,
            message: 'Bron muvaffaqiyatli saqlandi!',
            booking
        };
    }

    cancel(id: string) {
        const booking = this.bookings.find(b => b.id === id);

        if (!booking || booking.status === 'cancelled') {
            return { success: false, message: 'Bron topilmadi!' };
        }

        booking.status = 'cancelled';

        return { success: true, message: 'Bron bekor qilindi!' };
    }
}
