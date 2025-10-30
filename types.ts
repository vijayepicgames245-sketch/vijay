
export enum UserRole {
  NONE,
  USER,
  DRIVER,
}

export enum View {
  ROLE_SELECTION,
  AUTH,
  DRIVER_ONBOARDING,
  USER_DASHBOARD,
  DRIVER_DETAILS,
  BOOKING_FORM,
  BOOKING_STATUS,
}

export interface Driver {
  id: number;
  name: string;
  photoUrl: string;
  vehicle: string;
  licensePlate: string;
  contactNumber: string;
  rating: number;
  location: string;
  carLicenseUrl: string; // URL to a photo of the car license
}

export interface Booking {
  pickupLocation: string;
  dropoffLocation: string;
  tripType: 'single' | 'round';
  dateTime: string;
  notes?: string;
  driver: Driver;
}
