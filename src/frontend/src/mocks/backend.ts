import type { backendInterface, Car, Booking, ExternalBlob, _ImmutableObjectStorageCreateCertificateResult, _ImmutableObjectStorageRefillInformation, _ImmutableObjectStorageRefillResult } from "../backend";
import { BookingStatus, UserRole } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

function makePhoto(url: string): ExternalBlob {
  return {
    getBytes: async () => new Uint8Array(),
    getDirectURL: () => url,
    withUploadProgress: function() { return this as unknown as ExternalBlob; },
  } as unknown as ExternalBlob;
}

const sampleCars: Car[] = [
  {
    id: BigInt(1),
    name: "Tesla Model 3",
    model: "Model 3",
    year: BigInt(2023),
    isAvailable: true,
    description: "Electric sedan with autopilot, premium sound, and long range battery.",
    pricePerDay: 89,
    category: "Electric",
    photo: makePhoto("https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80"),
  },
  {
    id: BigInt(2),
    name: "BMW X5",
    model: "X5",
    year: BigInt(2022),
    isAvailable: false,
    description: "Luxury SUV with panoramic roof, heated seats, and AWD.",
    pricePerDay: 120,
    category: "SUV",
    photo: makePhoto("https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80"),
  },
  {
    id: BigInt(3),
    name: "Mercedes C-Class",
    model: "C-Class",
    year: BigInt(2023),
    isAvailable: true,
    description: "Elegant executive saloon with AMG styling and premium interior.",
    pricePerDay: 105,
    category: "Sedan",
    photo: makePhoto("https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80"),
  },
  {
    id: BigInt(4),
    name: "Porsche 911",
    model: "911 Carrera",
    year: BigInt(2022),
    isAvailable: false,
    description: "Iconic sports car with rear-engine layout and spine-tingling performance.",
    pricePerDay: 250,
    category: "Sports",
    photo: makePhoto("https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80"),
  },
  {
    id: BigInt(5),
    name: "Range Rover Sport",
    model: "Sport",
    year: BigInt(2023),
    isAvailable: true,
    description: "Premium off-road capable SUV with luxurious cabin and commanding presence.",
    pricePerDay: 175,
    category: "SUV",
    photo: makePhoto("https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80"),
  },
  {
    id: BigInt(6),
    name: "Audi A4",
    model: "A4 Avant",
    year: BigInt(2022),
    isAvailable: true,
    description: "Sporty estate with quattro all-wheel drive and virtual cockpit.",
    pricePerDay: 95,
    category: "Wagon",
    photo: makePhoto("https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&q=80"),
  },
];

const sampleBookings: Booking[] = [
  {
    id: BigInt(1),
    status: BookingStatus.confirmed,
    endDate: BigInt(Date.now() + 86400000 * 3),
    carId: BigInt(2),
    createdAt: BigInt(Date.now() - 86400000),
    customerId: { toText: () => "abc123" } as unknown as Principal,
    totalPrice: 360,
    startDate: BigInt(Date.now()),
  },
];

export const mockBackend: backendInterface = {
  _immutableObjectStorageBlobsAreLive: async (hashes) => hashes.map(() => true),
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async () => undefined,
  _immutableObjectStorageCreateCertificate: async (blobHash): Promise<_ImmutableObjectStorageCreateCertificateResult> => ({ method: "GET", blob_hash: blobHash }),
  _immutableObjectStorageRefillCashier: async (_info: _ImmutableObjectStorageRefillInformation | null): Promise<_ImmutableObjectStorageRefillResult> => ({ success: true, topped_up_amount: BigInt(0) }),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => undefined,
  _initializeAccessControl: async () => undefined,
  addCar: async (input) => ({ ...input, id: BigInt(99), isAvailable: true }),
  assignCallerUserRole: async () => undefined,
  cancelBooking: async () => undefined,
  createBooking: async (input) => ({
    id: BigInt(99),
    status: BookingStatus.pending,
    endDate: input.endDate,
    carId: input.carId,
    createdAt: BigInt(Date.now()),
    customerId: { toText: () => "user1" } as unknown as Principal,
    totalPrice: 0,
    startDate: input.startDate,
  }),
  deleteCar: async () => undefined,
  getAllBookings: async () => sampleBookings,
  getAvailableCars: async () => sampleCars.filter((c) => c.isAvailable),
  getCallerUserRole: async () => UserRole.user,
  getCar: async (id) => sampleCars.find((c) => c.id === id) ?? null,
  getCars: async () => sampleCars,
  getMyBookings: async () => sampleBookings,
  isCallerAdmin: async () => false,
  setCarAvailability: async () => undefined,
  updateBookingStatus: async () => undefined,
  updateCar: async (id, input) => ({ ...input, id, isAvailable: true }),
};
