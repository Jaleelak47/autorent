import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";
import Types "../types/cars-and-bookings";

module {
  public func addCar(
    cars : Map.Map<Types.CarId, Types.Car>,
    nextId : Nat,
    input : Types.CarInput,
  ) : (Types.Car, Nat) {
    let car : Types.Car = {
      id = nextId;
      name = input.name;
      model = input.model;
      year = input.year;
      description = input.description;
      pricePerDay = input.pricePerDay;
      photo = input.photo;
      isAvailable = true;
      category = input.category;
    };
    cars.add(nextId, car);
    (car, nextId + 1);
  };

  public func updateCar(
    cars : Map.Map<Types.CarId, Types.Car>,
    id : Types.CarId,
    input : Types.CarInput,
  ) : Types.Car {
    let existing = switch (cars.get(id)) {
      case (?c) c;
      case null Runtime.trap("Car not found");
    };
    let updated : Types.Car = {
      existing with
      name = input.name;
      model = input.model;
      year = input.year;
      description = input.description;
      pricePerDay = input.pricePerDay;
      photo = input.photo;
      category = input.category;
    };
    cars.add(id, updated);
    updated;
  };

  public func deleteCar(
    cars : Map.Map<Types.CarId, Types.Car>,
    id : Types.CarId,
  ) : () {
    switch (cars.get(id)) {
      case null Runtime.trap("Car not found");
      case (?_) cars.remove(id);
    };
  };

  public func setCarAvailability(
    cars : Map.Map<Types.CarId, Types.Car>,
    id : Types.CarId,
    isAvailable : Bool,
  ) : () {
    let existing = switch (cars.get(id)) {
      case (?c) c;
      case null Runtime.trap("Car not found");
    };
    cars.add(id, { existing with isAvailable });
  };

  public func getCars(
    cars : Map.Map<Types.CarId, Types.Car>
  ) : [Types.Car] {
    cars.values().toArray();
  };

  public func getCar(
    cars : Map.Map<Types.CarId, Types.Car>,
    id : Types.CarId,
  ) : ?Types.Car {
    cars.get(id);
  };

  public func getAvailableCars(
    cars : Map.Map<Types.CarId, Types.Car>
  ) : [Types.Car] {
    let all = cars.values().toArray();
    all.filter(func(car : Types.Car) : Bool { car.isAvailable });
  };

  public func createBooking(
    bookings : List.List<Types.Booking>,
    cars : Map.Map<Types.CarId, Types.Car>,
    nextId : Nat,
    customerId : Principal,
    input : Types.BookingInput,
    now : Types.Timestamp,
  ) : (Types.Booking, Nat) {
    let car = switch (cars.get(input.carId)) {
      case (?c) c;
      case null Runtime.trap("Car not found");
    };
    if (not car.isAvailable) {
      Runtime.trap("Car is not available for booking");
    };
    // Calculate total price: duration in nanoseconds -> days -> price
    let durationNs : Int = input.endDate - input.startDate;
    let durationDays : Float = Int.abs(durationNs).toFloat() / 86_400_000_000_000.0;
    let totalPrice : Float = durationDays * car.pricePerDay;

    let booking : Types.Booking = {
      id = nextId;
      carId = input.carId;
      customerId;
      startDate = input.startDate;
      endDate = input.endDate;
      totalPrice;
      status = #pending;
      createdAt = now;
    };
    bookings.add(booking);
    cars.add(input.carId, { car with isAvailable = false });
    (booking, nextId + 1);
  };

  public func getMyBookings(
    bookings : List.List<Types.Booking>,
    customerId : Principal,
  ) : [Types.Booking] {
    bookings.filter(func(b : Types.Booking) : Bool { b.customerId == customerId }).toArray();
  };

  public func cancelBooking(
    bookings : List.List<Types.Booking>,
    cars : Map.Map<Types.CarId, Types.Car>,
    id : Types.BookingId,
    customerId : Principal,
  ) : () {
    let booking = switch (bookings.find(func(b : Types.Booking) : Bool { b.id == id })) {
      case (?b) b;
      case null Runtime.trap("Booking not found");
    };
    if (booking.customerId != customerId) {
      Runtime.trap("Unauthorized: Can only cancel your own bookings");
    };
    if (booking.status == #cancelled) {
      Runtime.trap("Booking is already cancelled");
    };
    bookings.mapInPlace(func(b : Types.Booking) : Types.Booking {
      if (b.id == id) { ({ b with status = #cancelled }) } else b
    });
    switch (cars.get(booking.carId)) {
      case (?car) cars.add(booking.carId, { car with isAvailable = true });
      case null {};
    };
  };

  public func getAllBookings(
    bookings : List.List<Types.Booking>
  ) : [Types.Booking] {
    bookings.toArray();
  };

  public func updateBookingStatus(
    bookings : List.List<Types.Booking>,
    cars : Map.Map<Types.CarId, Types.Car>,
    id : Types.BookingId,
    status : Types.BookingStatus,
  ) : () {
    let booking = switch (bookings.find(func(b : Types.Booking) : Bool { b.id == id })) {
      case (?b) b;
      case null Runtime.trap("Booking not found");
    };
    bookings.mapInPlace(func(b : Types.Booking) : Types.Booking {
      if (b.id == id) { ({ b with status }) } else b
    });
    // When cancelled or completed, restore car availability
    switch (status) {
      case (#cancelled) {
        switch (cars.get(booking.carId)) {
          case (?car) cars.add(booking.carId, { car with isAvailable = true });
          case null {};
        };
      };
      case (#confirmed) {};
      case (#pending) {};
    };
  };
};
