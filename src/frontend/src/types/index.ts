// Re-export all types from the generated backend bindings
export type {
  Car,
  CarInput,
  Booking,
  BookingInput,
  ExternalBlob,
} from "../backend";

export { BookingStatus, UserRole } from "../backend";

export type CarId = bigint;
export type BookingId = bigint;
export type Timestamp = bigint;
