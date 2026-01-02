export interface Booking {
  id: number;
  serviceId: number;
  serviceName?: string;
  bookingDate: string;
  status?: string;
  notes?: string;
}

export interface BookingCreateRequest {
  serviceId: number;
  bookingDate: string;
  notes?: string;
}
