import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Car {
    id: CarId;
    model: string;
    name: string;
    year: bigint;
    isAvailable: boolean;
    description: string;
    pricePerDay: number;
    category: string;
    photo: ExternalBlob;
}
export type BookingId = bigint;
export type Timestamp = bigint;
export type CarId = bigint;
export interface CarInput {
    model: string;
    name: string;
    year: bigint;
    description: string;
    pricePerDay: number;
    category: string;
    photo: ExternalBlob;
}
export interface BookingInput {
    endDate: Timestamp;
    carId: CarId;
    startDate: Timestamp;
}
export interface Booking {
    id: BookingId;
    status: BookingStatus;
    endDate: Timestamp;
    carId: CarId;
    createdAt: Timestamp;
    customerId: Principal;
    totalPrice: number;
    startDate: Timestamp;
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    confirmed = "confirmed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCar(input: CarInput): Promise<Car>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    cancelBooking(id: BookingId): Promise<void>;
    createBooking(input: BookingInput): Promise<Booking>;
    deleteCar(id: CarId): Promise<void>;
    getAllBookings(): Promise<Array<Booking>>;
    getAvailableCars(): Promise<Array<Car>>;
    getCallerUserRole(): Promise<UserRole>;
    getCar(id: CarId): Promise<Car | null>;
    getCars(): Promise<Array<Car>>;
    getMyBookings(): Promise<Array<Booking>>;
    isCallerAdmin(): Promise<boolean>;
    setCarAvailability(id: CarId, isAvailable: boolean): Promise<void>;
    updateBookingStatus(id: BookingId, status: BookingStatus): Promise<void>;
    updateCar(id: CarId, input: CarInput): Promise<Car>;
}
