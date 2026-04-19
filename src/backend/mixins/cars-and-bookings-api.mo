import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Storage "mo:caffeineai-object-storage/Storage";
import CarsLib "../lib/cars-and-bookings";
import Types "../types/cars-and-bookings";

mixin (
  accessControlState : AccessControl.AccessControlState,
  cars : Map.Map<Types.CarId, Types.Car>,
  bookings : List.List<Types.Booking>,
) {
  var nextCarId : Nat = 1;
  var nextBookingId : Nat = 1;

  // Seed sample cars at initialization (only runs when state is empty on fresh deploy)
  if (cars.isEmpty()) {
    let emptyBlob : Storage.ExternalBlob = "" : Blob;
    let samples : [(Text, Text, Nat, Text, Float, Text)] = [
      ("Toyota Camry", "Camry XSE", 2022, "Comfortable sedan perfect for city driving and long trips. Features include leather seats, sunroof, and advanced safety systems.", 65.0, "Sedan"),
      ("BMW X5", "X5 xDrive40i", 2023, "Luxury SUV with powerful engine and premium interior. Ideal for families and business travel.", 150.0, "SUV"),
      ("Ford Mustang", "Mustang GT", 2021, "Iconic American muscle car. Experience the thrill of 450 horsepower on the open road.", 120.0, "Sports"),
      ("Mercedes-Benz Sprinter", "Sprinter 2500", 2022, "Spacious cargo and passenger van. Perfect for group trips, events, or commercial use.", 200.0, "Van"),
    ];
    for ((name, model, year, description, pricePerDay, category) in samples.vals()) {
      let (_, newId) = CarsLib.addCar(cars, nextCarId, {
        name; model; year; description; pricePerDay;
        photo = emptyBlob;
        category;
      });
      nextCarId := newId;
    };
  };

  // ── Public (unauthenticated) ──────────────────────────────────────────────

  public query func getCars() : async [Types.Car] {
    CarsLib.getCars(cars);
  };

  public query func getCar(id : Types.CarId) : async ?Types.Car {
    CarsLib.getCar(cars, id);
  };

  public query func getAvailableCars() : async [Types.Car] {
    CarsLib.getAvailableCars(cars);
  };

  // ── Admin operations ──────────────────────────────────────────────────────

  public shared ({ caller }) func addCar(input : Types.CarInput) : async Types.Car {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add cars");
    };
    let (car, newId) = CarsLib.addCar(cars, nextCarId, input);
    nextCarId := newId;
    car;
  };

  public shared ({ caller }) func updateCar(id : Types.CarId, input : Types.CarInput) : async Types.Car {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update cars");
    };
    CarsLib.updateCar(cars, id, input);
  };

  public shared ({ caller }) func deleteCar(id : Types.CarId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete cars");
    };
    CarsLib.deleteCar(cars, id);
  };

  public shared ({ caller }) func setCarAvailability(id : Types.CarId, isAvailable : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can set car availability");
    };
    CarsLib.setCarAvailability(cars, id, isAvailable);
  };

  public query ({ caller }) func getAllBookings() : async [Types.Booking] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all bookings");
    };
    CarsLib.getAllBookings(bookings);
  };

  public shared ({ caller }) func updateBookingStatus(id : Types.BookingId, status : Types.BookingStatus) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update booking status");
    };
    CarsLib.updateBookingStatus(bookings, cars, id, status);
  };

  // ── Customer operations ───────────────────────────────────────────────────

  public shared ({ caller }) func createBooking(input : Types.BookingInput) : async Types.Booking {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to create a booking");
    };
    let now = Time.now();
    let (booking, newId) = CarsLib.createBooking(bookings, cars, nextBookingId, caller, input, now);
    nextBookingId := newId;
    booking;
  };

  public query ({ caller }) func getMyBookings() : async [Types.Booking] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view bookings");
    };
    CarsLib.getMyBookings(bookings, caller);
  };

  public shared ({ caller }) func cancelBooking(id : Types.BookingId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to cancel a booking");
    };
    CarsLib.cancelBooking(bookings, cars, id, caller);
  };
};
