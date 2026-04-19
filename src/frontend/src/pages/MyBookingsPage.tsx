import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { CalendarDays, Car, LogIn, XCircle } from "lucide-react";
import { toast } from "sonner";
import { useCars } from "../hooks/useCars";
import { useCancelBooking, useMyBookings } from "../hooks/useMyBookings";
import { BookingStatus } from "../types";

function statusStyles(status: BookingStatus) {
  switch (status) {
    case BookingStatus.confirmed:
      return "bg-[oklch(var(--success)/0.15)] text-[oklch(var(--success))] border-[oklch(var(--success)/0.3)]";
    case BookingStatus.pending:
      return "bg-accent/20 text-accent border-accent/30";
    case BookingStatus.cancelled:
      return "bg-muted text-muted-foreground border-border";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}

function formatDate(ns: bigint) {
  return new Date(Number(ns / BigInt(1_000_000))).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function MyBookingsPage() {
  const { isAuthenticated, login, isInitializing } = useInternetIdentity();
  const { data: bookings, isLoading } = useMyBookings();
  const { data: cars } = useCars();
  const { mutateAsync: cancelBooking, isPending } = useCancelBooking();

  const carMap = new Map((cars ?? []).map((c) => [c.id.toString(), c]));

  const handleCancel = async (id: bigint) => {
    try {
      await cancelBooking(id);
      toast.success("Booking cancelled successfully.");
    } catch {
      toast.error("Failed to cancel booking.");
    }
  };

  if (!isAuthenticated) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center px-4"
        data-ocid="my_bookings.login_required"
      >
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
          <CalendarDays className="w-8 h-8 text-muted-foreground" />
        </div>
        <div>
          <h2 className="font-display font-bold text-2xl text-foreground">
            Sign in to see your bookings
          </h2>
          <p className="text-muted-foreground mt-2 text-sm max-w-xs mx-auto">
            Your rental history and upcoming trips will appear here.
          </p>
        </div>
        <Button
          onClick={login}
          disabled={isInitializing}
          data-ocid="my_bookings.login.button"
          className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
          <LogIn className="w-4 h-4 mr-2" />
          Login with Internet Identity
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-full" data-ocid="my_bookings.page">
      {/* Header */}
      <div className="bg-muted/30 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-display font-bold text-3xl text-foreground">
            My Bookings
          </h1>
          <p className="text-muted-foreground mt-1.5 text-sm">
            Track your rentals and manage upcoming reservations.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="space-y-4" data-ocid="my_bookings.loading_state">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-card rounded-xl border border-border p-5 flex gap-4"
              >
                <Skeleton className="w-24 h-20 rounded-lg shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-1/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : !bookings?.length ? (
          <div
            className="flex flex-col items-center justify-center py-24 gap-4 text-center"
            data-ocid="my_bookings.empty_state"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <Car className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="font-display font-semibold text-xl text-foreground">
              No bookings yet
            </h2>
            <p className="text-muted-foreground text-sm max-w-sm">
              You haven&apos;t rented any cars yet. Browse our fleet to get
              started.
            </p>
            <Link to="/" data-ocid="my_bookings.browse_cars.button">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                Browse Cars
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4" data-ocid="my_bookings.list">
            {bookings.map((booking, i) => {
              const car = carMap.get(booking.carId.toString());
              const canCancel = booking.status === BookingStatus.pending;
              return (
                <div
                  key={booking.id.toString()}
                  data-ocid={`my_bookings.item.${i + 1}`}
                  className="bg-card rounded-xl border border-border p-5 flex flex-col sm:flex-row gap-4 hover:border-accent/30 transition-smooth"
                >
                  {/* Car photo */}
                  <div className="relative w-full sm:w-28 h-20 rounded-lg overflow-hidden bg-muted shrink-0">
                    {car ? (
                      <>
                        <img
                          src={car.photo.getDirectURL()}
                          alt={car.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/assets/images/placeholder.svg";
                          }}
                        />
                        {!car.isAvailable && (
                          <div className="unavailable-badge rounded-lg text-[10px]">
                            NOT AVAILABLE
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Car className="w-6 h-6 text-muted-foreground" />
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div className="min-w-0">
                        <h3 className="font-display font-semibold text-base text-foreground truncate">
                          {car
                            ? `${Number(car.year)} ${car.name} ${car.model}`
                            : `Car #${booking.carId}`}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <CalendarDays className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {formatDate(booking.startDate)} —{" "}
                            {formatDate(booking.endDate)}
                          </span>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-xs font-medium border shrink-0 ${statusStyles(booking.status)}`}
                        data-ocid={`my_bookings.status.${i + 1}`}
                      >
                        {booking.status}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <span className="font-display font-bold text-lg text-foreground">
                        ${booking.totalPrice.toFixed(0)}
                        <span className="text-sm font-normal text-muted-foreground ml-1">
                          total
                        </span>
                      </span>
                      {canCancel && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCancel(booking.id)}
                          disabled={isPending}
                          data-ocid={`my_bookings.cancel.button.${i + 1}`}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10 text-xs gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Cancel Booking
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
