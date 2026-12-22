
const TravelMateBookings = {
    API: "/bookings",

    async loadBookings() {
        const response = await fetch(this.API);
        if (!response.ok) {
            throw new Error("Bronlarni yuklab bo‘lmadi");
        }
        return await response.json();
    },

    async addBooking(flight) {
        const response = await fetch(this.API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(flight)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Bron saqlanmadi");
        }

        return result.booking;
    },

    async cancelBooking(id) {
        const response = await fetch(
            `${this.API}/${encodeURIComponent(id)}/cancel`,
            { method: "PATCH" }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Bekor qilishda xatolik");
        }

        return result;
    }
};

window.TravelMateBookings = TravelMateBookings;
