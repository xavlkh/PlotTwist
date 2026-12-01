export const mockEvents = [
    {
        id: 'event-001',
        name: 'CCA Fair',
        startHour: 9,
        endHour: 21,
        bookings: [
        {
            id: 'booking-001',
            title: 'Robotics Club',
            category: 'CCA',
            zoneId: 'B1',
            startHour: 9,
            endHour: 14,
            status: 'assigned',
        },
        {
            id: 'booking-002',
            title: 'Art Club',
            category: 'CCA',
            zoneId: null,
            startHour: 9,
            endHour: 14,
            status: 'unassigned',
        },
        {
            id: 'booking-003',
            title: 'Music Club',
            category: 'CCA',
            zoneId: null,
            startHour: 14,
            endHour: 18,
            status: 'unassigned',
        },
        ],
    },
];