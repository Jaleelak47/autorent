import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Car as CarIcon,
  ChevronDown,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CarCard } from "../components/CarCard";
import { useCars } from "../hooks/useCars";
import { useCreateBooking } from "../hooks/useMyBookings";
import type { Car } from "../types";

type AvailabilityFilter = "all" | "available" | "unavailable";

const CATEGORIES = [
  "All",
  "Luxury",
  "SUV",
  "Electric",
  "Sedan",
  "Sport",
  "Economy",
];
const SORT_OPTIONS = [
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Newest First", value: "year_desc" },
  { label: "Name A–Z", value: "name_asc" },
];

function CarGridSkeleton() {
  return (
    <div
      data-ocid="cars.loading_state"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
    >
      {["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((k) => (
        <div
          key={k}
          className="rounded-xl overflow-hidden border border-border bg-card"
        >
          <Skeleton className="aspect-[16/10] w-full" />
          <div className="p-4 space-y-3">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <div className="flex gap-3 mt-1">
              <Skeleton className="h-3.5 w-16" />
              <Skeleton className="h-3.5 w-10" />
              <Skeleton className="h-3.5 w-14" />
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border/40">
              <Skeleton className="h-7 w-20" />
              <Skeleton className="h-8 w-24 rounded-md" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState({
  hasFilters,
  onClear,
}: { hasFilters: boolean; onClear: () => void }) {
  return (
    <div
      data-ocid="cars.empty_state"
      className="flex flex-col items-center justify-center py-28 px-4 text-center"
    >
      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6 shadow-subtle">
        <CarIcon className="w-10 h-10 text-muted-foreground" />
      </div>
      <h3 className="font-display font-semibold text-xl text-foreground mb-2">
        {hasFilters ? "No cars match your filters" : "No cars listed yet"}
      </h3>
      <p className="text-muted-foreground text-sm max-w-xs mb-5">
        {hasFilters
          ? "Try adjusting your search or filters to find the perfect ride."
          : "The fleet is being assembled. Check back soon for premium vehicles."}
      </p>
      {hasFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={onClear}
          data-ocid="cars.clear_filters_button"
        >
          Clear all filters
        </Button>
      )}
    </div>
  );
}

export default function CarsPage() {
  const { data: cars, isLoading } = useCars();
  const { mutateAsync: createBooking, isPending } = useCreateBooking();
  const { isAuthenticated, login } = useInternetIdentity();

  const [search, setSearch] = useState("");
  const [availFilter, setAvailFilter] = useState<AvailabilityFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("price_asc");
  const [sortOpen, setSortOpen] = useState(false);

  const [bookingCar, setBookingCar] = useState<Car | null>(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const filtered = useMemo<Car[]>(() => {
    if (!cars) return [];
    let result = [...cars];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.model.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q),
      );
    }

    if (availFilter === "available")
      result = result.filter((c) => c.isAvailable);
    if (availFilter === "unavailable")
      result = result.filter((c) => !c.isAvailable);

    if (categoryFilter !== "All") {
      result = result.filter((c) => c.category === categoryFilter);
    }

    result.sort((a, b) => {
      if (sortBy === "price_asc")
        return Number(a.pricePerDay) - Number(b.pricePerDay);
      if (sortBy === "price_desc")
        return Number(b.pricePerDay) - Number(a.pricePerDay);
      if (sortBy === "year_desc") return Number(b.year) - Number(a.year);
      if (sortBy === "name_asc") return a.name.localeCompare(b.name);
      return 0;
    });

    return result;
  }, [cars, search, availFilter, categoryFilter, sortBy]);

  const hasFilters =
    search.trim() !== "" || availFilter !== "all" || categoryFilter !== "All";
  const availableCount = cars?.filter((c) => c.isAvailable).length ?? 0;
  const totalCount = cars?.length ?? 0;
  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? "Sort";

  function clearFilters() {
    setSearch("");
    setAvailFilter("all");
    setCategoryFilter("All");
  }

  function handleBook(car: Car) {
    if (!isAuthenticated) {
      login();
      return;
    }
    setBookingCar(car);
  }

  async function handleConfirmBooking() {
    if (!bookingCar || !startDate || !endDate) return;
    try {
      const start = BigInt(new Date(startDate).getTime()) * BigInt(1_000_000);
      const end = BigInt(new Date(endDate).getTime()) * BigInt(1_000_000);
      await createBooking({
        carId: bookingCar.id,
        startDate: start,
        endDate: end,
      });
      toast.success("Booking confirmed! Check My Bookings for details.");
      setBookingCar(null);
      setStartDate("");
      setEndDate("");
    } catch {
      toast.error("Failed to create booking. Please try again.");
    }
  }

  const estimatedTotal =
    startDate && endDate && startDate <= endDate
      ? (
          ((new Date(endDate).getTime() - new Date(startDate).getTime()) /
            86_400_000 +
            1) *
          Number(bookingCar?.pricePerDay ?? 0)
        ).toFixed(0)
      : null;

  return (
    <div className="bg-background min-h-full">
      {/* Page hero header */}
      <section className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge
                  variant="outline"
                  className="text-accent border-accent/40 bg-accent/10 font-medium text-xs"
                  data-ocid="cars.fleet_badge"
                >
                  Premium Fleet
                </Badge>
                {!isLoading && totalCount > 0 && (
                  <Badge
                    variant="secondary"
                    className="font-medium text-xs"
                    data-ocid="cars.available_count_badge"
                  >
                    {availableCount} of {totalCount} Available
                  </Badge>
                )}
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground leading-tight">
                Explore Premium Rentals
              </h1>
              <p className="text-muted-foreground mt-1.5 text-sm sm:text-base">
                Find your perfect drive. Handpicked vehicles for every occasion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky filter bar */}
      <section className="bg-card/80 border-b border-border sticky top-0 z-10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                data-ocid="cars.search_input"
                type="search"
                placeholder="Search cars…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
              />
            </div>

            {/* Filter controls */}
            <div className="flex items-center gap-2 flex-wrap">
              {/* Availability toggle */}
              <div
                className="flex rounded-lg border border-input overflow-hidden text-xs"
                data-ocid="cars.avail_filter"
              >
                {(
                  ["all", "available", "unavailable"] as AvailabilityFilter[]
                ).map((v) => (
                  <button
                    key={v}
                    type="button"
                    data-ocid={`cars.avail_filter.${v}`}
                    onClick={() => setAvailFilter(v)}
                    className={`px-3 py-2 font-medium capitalize transition-smooth ${
                      availFilter === v
                        ? "bg-primary text-primary-foreground"
                        : "bg-background text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {v === "all"
                      ? "All"
                      : v === "available"
                        ? "Available"
                        : "Rented"}
                  </button>
                ))}
              </div>

              {/* Category pills */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    data-ocid={`cars.category_filter.${cat.toLowerCase()}`}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-smooth ${
                      categoryFilter === cat
                        ? "bg-accent text-accent-foreground border-accent/60"
                        : "bg-background text-muted-foreground border-border hover:border-accent/40 hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sort dropdown */}
              <div className="relative ml-auto">
                <button
                  type="button"
                  data-ocid="cars.sort_button"
                  onClick={() => setSortOpen((o) => !o)}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-input rounded-lg bg-background text-foreground hover:bg-muted transition-smooth whitespace-nowrap"
                >
                  Sort: {currentSortLabel}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-smooth ${sortOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {sortOpen && (
                  <div
                    data-ocid="cars.sort_dropdown"
                    className="absolute right-0 top-full mt-1.5 w-48 bg-card border border-border rounded-xl shadow-md z-20 overflow-hidden py-1"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        data-ocid={`cars.sort_option.${opt.value}`}
                        onClick={() => {
                          setSortBy(opt.value);
                          setSortOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs hover:bg-muted transition-smooth ${
                          sortBy === opt.value
                            ? "text-accent font-semibold bg-accent/5"
                            : "text-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results count row */}
        {!isLoading && cars && cars.length > 0 && (
          <div className="flex items-center justify-between mb-5">
            <p
              className="text-sm text-muted-foreground"
              data-ocid="cars.results_count"
            >
              Showing{" "}
              <span className="font-semibold text-foreground">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "vehicle" : "vehicles"}
              {hasFilters && (
                <>
                  {" · "}
                  <button
                    type="button"
                    data-ocid="cars.clear_filters_inline_button"
                    onClick={clearFilters}
                    className="text-accent underline underline-offset-2 hover:no-underline transition-smooth"
                  >
                    Clear filters
                  </button>
                </>
              )}
            </p>
          </div>
        )}

        {isLoading && <CarGridSkeleton />}

        {!isLoading && filtered.length > 0 && (
          <div
            data-ocid="cars.list"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((car, i) => (
              <CarCard
                key={car.id.toString()}
                car={car}
                index={i}
                onBook={handleBook}
              />
            ))}
          </div>
        )}

        {!isLoading && filtered.length === 0 && (
          <EmptyState hasFilters={hasFilters} onClear={clearFilters} />
        )}
      </main>

      {/* Booking Dialog */}
      <Dialog
        open={!!bookingCar}
        onOpenChange={(open) => !open && setBookingCar(null)}
      >
        <DialogContent data-ocid="car.booking.dialog" className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">
              Book{" "}
              {bookingCar
                ? `${Number(bookingCar.year)} ${bookingCar.name}`
                : ""}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {bookingCar && (
              <div className="rounded-lg overflow-hidden aspect-video bg-muted mb-3">
                <img
                  src={bookingCar.photo.getDirectURL()}
                  alt={bookingCar.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Daily rate</span>
              <span className="font-bold text-foreground font-display text-base">
                ${bookingCar?.pricePerDay}/day
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="start-date">Start Date</Label>
                <Input
                  id="start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="mt-1"
                  data-ocid="car.booking.start_date.input"
                />
              </div>
              <div>
                <Label htmlFor="end-date">End Date</Label>
                <Input
                  id="end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate || new Date().toISOString().split("T")[0]}
                  className="mt-1"
                  data-ocid="car.booking.end_date.input"
                />
              </div>
            </div>
            {estimatedTotal && (
              <div className="bg-accent/10 border border-accent/20 rounded-lg px-3 py-2.5 text-sm flex justify-between items-center">
                <span className="text-muted-foreground">Estimated total</span>
                <span className="font-semibold text-foreground font-display text-base">
                  ${estimatedTotal}
                </span>
              </div>
            )}
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="secondary"
              onClick={() => setBookingCar(null)}
              data-ocid="car.booking.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmBooking}
              disabled={
                isPending || !startDate || !endDate || startDate > endDate
              }
              data-ocid="car.booking.confirm_button"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {isPending ? "Booking…" : "Confirm Booking"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
