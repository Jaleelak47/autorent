import List "mo:core/List";
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Types "types/cars-and-bookings";
import CarsAndBookingsApi "mixins/cars-and-bookings-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  let cars = Map.empty<Types.CarId, Types.Car>();
  let bookings = List.empty<Types.Booking>();

  include CarsAndBookingsApi(accessControlState, cars, bookings);
};
