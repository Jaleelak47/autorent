import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type CarId = Common.CarId;
  public type BookingId = Common.BookingId;
  public type Timestamp = Common.Timestamp;

  public type Car = {
    id : CarId;
    name : Text;
    model : Text;
    year : Nat;
    description : Text;
    pricePerDay : Float;
    photo : Storage.ExternalBlob;
    isAvailable : Bool;
    category : Text;
  };

  public type CarInput = {
    name : Text;
    model : Text;
    year : Nat;
    description : Text;
    pricePerDay : Float;
    photo : Storage.ExternalBlob;
    category : Text;
  };

  public type BookingStatus = {
    #pending;
    #confirmed;
    #cancelled;
  };

  public type Booking = {
    id : BookingId;
    carId : CarId;
    customerId : Principal;
    startDate : Timestamp;
    endDate : Timestamp;
    totalPrice : Float;
    status : BookingStatus;
    createdAt : Timestamp;
  };

  public type BookingInput = {
    carId : CarId;
    startDate : Timestamp;
    endDate : Timestamp;
  };
};
