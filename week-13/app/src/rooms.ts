export type Interval = { start: number; end: number };
export type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

export const ROOMS: Room[] = [
  {
    id: 'fictional-a101',
    name: 'Room A-101',
    blocked: false,
    bookings: [
      { start: 600, end: 660 },
      { start: 840, end: 900 },
    ],
  },
];
