import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Fuel,
  Settings,
  Shield,
  Tag,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCar } from "../hooks/useCars";
import { useCreateBooking } from "../hooks/useMyBookings";

function DetailSkeleton() {
  return (
    <div
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6"
      data-ocid="car_detail.loading_state"
    >
      <Skeleton className="h-6 w-36" />
      <Skeleton
        className="w-full rounded-2xl"
        style={{ aspectRatio: "16/9" }}
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-5 w-1/3" />
          <div className="grid grid-cols-3 gap-4">
            {["a", "b", "c"].map((k) => (
              <Skeleton key={k} className="h-20 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-28 rounded-xl" />
        </div>
        <div>
          <Skeleton className="h-72 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default function CarDetailPage() {
  const { id } = useParams({ from: "/cars/$id" });
  const carId = BigInt(id);
  const { data: car, isLoading } = useCar(carId);
  const { mutateAsync: createBooking, isPending } = useCreateBooking();
  const { isAuthenticated, login } = useInternetIdentity();
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const days =
    startDate && endDate && startDate <= endDate
      ? Math.ceil(
          (new Date(endDate).getTime() - new Date(startDate).getTime()) /
            86_400_000,
        ) + 1
      : 0;

  const totalPrice = days > 0 && car ? days * car.pricePerDay : 0;

  const handleBookNow = async () => {
    if (!isAuthenticated) {
      login();
      return;
    }
    if (!car || !startDate || !endDate) return;

    try {
      const start = BigInt(new Date(startDate).getTime()) * BigInt(1_000_000);
      const end = BigInt(new Date(endDate).getTime()) * BigInt(1_000_000);
      await createBooking({ carId: car.id, startDate: start, endDate: end });
      setBookingConfirmed(true);
      toast.success(
        "Your booking is confirmed! Check My Bookings for details.",
      );
    } catch {
      toast.error("Failed to create booking. Please try again.");
    }
  };

  if (isLoading) return <DetailSkeleton />;

  if (!car) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 py-24 text-center"
        data-ocid="car_detail.error_state"
      >
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8 text-muted-foreground" />
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Car not found
        </h2>
        <p className="text-muted-foreground mt-2">
          This car may no longer be available in our fleet.
        </p>
        <Button
          className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90"
          onClick={() => navigate({ to: "/" })}
          data-ocid="car_detail.back_to_browse.button"
        >
          Back to Browse
        </Button>
      </div>
    );
  }

  const specs = [
    { icon: Settings, label: "Transmission", value: "Automatic" },
    { icon: Fuel, label: "Fuel Type", value: "Gasoline" },
    { icon: Users, label: "Capacity", value: "4 Seats" },
  ];

  return (
    <div className="bg-background min-h-full" data-ocid="car_detail.page">
      {/* Subtle top breadcrumb band */}
      <div className="bg-muted/30 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            data-ocid="car_detail.back_link"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Premium Rentals
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero image — NO overlay on detail page */}
        <div
          className="relative w-full rounded-2xl overflow-hidden bg-muted shadow-md mb-8"
          style={{ aspectRatio: "16/9" }}
        >
          <img
            src={car.photo.getDirectURL()}
            alt={`${Number(car.year)} ${car.name} ${car.model}`}
            className="w-full h-full object-cover"
          />
          {car.isAvailable && (
            <div className="absolute top-4 right-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-[oklch(var(--success)/0.9)] text-[oklch(var(--success-foreground))] backdrop-blur-sm shadow">
                <span className="w-2 h-2 rounded-full bg-[oklch(var(--success-foreground))] animate-pulse" />
                Available
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: car info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Badges + title */}
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <Badge
                  variant="outline"
                  className="border-border text-muted-foreground text-xs"
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {car.category}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {Number(car.year)}
                </Badge>
              </div>
              <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground leading-tight">
                {Number(car.year)} {car.name}
              </h1>
              <p className="text-lg text-muted-foreground mt-1">{car.model}</p>
            </div>

            {/* Specs strip */}
            <div className="grid grid-cols-3 gap-3 bg-muted/30 rounded-xl p-4 border border-border">
              {specs.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center gap-1.5"
                >
                  <div className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-sm font-semibold text-foreground">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* Description */}
            {car.description && (
              <div className="bg-card rounded-xl border border-border p-5">
                <h2 className="font-display font-semibold text-base text-foreground mb-2">
                  About this car
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {car.description}
                </p>
              </div>
            )}

            {/* Inclusions */}
            <div className="bg-card rounded-xl border border-border p-5">
              <h2 className="font-display font-semibold text-base text-foreground mb-3">
                What's included
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                {[
                  "Free cancellation",
                  "Comprehensive insurance",
                  "24/7 roadside assistance",
                  "Unlimited mileage",
                  "GPS navigation",
                  "Clean & sanitized vehicle",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-[oklch(var(--success))] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: booking panel */}
          <div>
            <div
              className="sticky top-20 bg-card border border-border rounded-2xl p-5 shadow-subtle space-y-5"
              data-ocid="car_detail.booking.panel"
            >
              {/* Price */}
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-3xl text-foreground">
                  ${car.pricePerDay}
                </span>
                <span className="text-muted-foreground text-sm">/day</span>
              </div>

              {/* Unavailability banner */}
              {!car.isAvailable ? (
                <div
                  className="flex flex-col items-center gap-3 py-5 rounded-xl border-2 border-destructive/30 bg-destructive/5 text-center"
                  data-ocid="car_detail.unavailable_banner"
                >
                  <AlertTriangle className="w-8 h-8 text-destructive" />
                  <div>
                    <p className="font-display font-semibold text-base text-foreground">
                      Currently Not Available
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      This vehicle is currently rented out. Check back soon or
                      browse other options.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full mt-1"
                    onClick={() => navigate({ to: "/" })}
                    data-ocid="car_detail.browse_others.button"
                  >
                    Browse Other Cars
                  </Button>
                </div>
              ) : bookingConfirmed ? (
                /* Success state */
                <div
                  className="flex flex-col items-center gap-3 py-6 rounded-xl border-2 border-[oklch(var(--success)/0.3)] bg-[oklch(var(--success)/0.05)] text-center"
                  data-ocid="car_detail.booking.success_state"
                >
                  <CheckCircle2 className="w-10 h-10 text-[oklch(var(--success))]" />
                  <div>
                    <p className="font-display font-semibold text-base text-foreground">
                      Booking Confirmed!
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Your reservation for{" "}
                      <strong>
                        {Number(car.year)} {car.name}
                      </strong>{" "}
                      has been placed.
                    </p>
                  </div>
                  <Button
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                    onClick={() => navigate({ to: "/my-bookings" })}
                    data-ocid="car_detail.view_bookings.button"
                  >
                    View My Bookings
                  </Button>
                  <button
                    type="button"
                    className="text-xs text-muted-foreground hover:text-foreground underline transition-smooth"
                    onClick={() => {
                      setBookingConfirmed(false);
                      setStartDate("");
                      setEndDate("");
                    }}
                    data-ocid="car_detail.book_again.button"
                  >
                    Book again
                  </button>
                </div>
              ) : (
                /* Booking form */
                <div className="space-y-4" data-ocid="car_detail.booking.form">
                  <div className="space-y-3">
                    <div>
                      <Label
                        htmlFor="detail-start"
                        className="text-sm font-medium"
                      >
                        Start Date
                      </Label>
                      <Input
                        id="detail-start"
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        min={today}
                        className="mt-1.5"
                        data-ocid="car_detail.start_date.input"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="detail-end"
                        className="text-sm font-medium"
                      >
                        End Date
                      </Label>
                      <Input
                        id="detail-end"
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        min={startDate || today}
                        className="mt-1.5"
                        data-ocid="car_detail.end_date.input"
                      />
                    </div>
                  </div>

                  {/* Dynamic total */}
                  {days > 0 && (
                    <div
                      className="rounded-lg bg-muted/50 border border-border p-3 space-y-1.5 text-sm"
                      data-ocid="car_detail.price_summary"
                    >
                      <div className="flex justify-between text-muted-foreground">
                        <span>
                          ${car.pricePerDay} × {days} day{days > 1 ? "s" : ""}
                        </span>
                        <span>${totalPrice}</span>
                      </div>
                      <div className="border-t border-border pt-1.5 flex justify-between font-semibold text-foreground">
                        <span>Total</span>
                        <span className="font-display text-base">
                          ${totalPrice}
                        </span>
                      </div>
                    </div>
                  )}

                  <Button
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-11"
                    onClick={handleBookNow}
                    disabled={
                      isPending || !startDate || !endDate || startDate > endDate
                    }
                    data-ocid="car_detail.book_now.button"
                  >
                    {isPending ? (
                      "Booking…"
                    ) : (
                      <>
                        <CalendarDays className="w-4 h-4 mr-2" />
                        {isAuthenticated ? "Book Now" : "Sign In to Book"}
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    No charge until confirmed. Free cancellation.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
