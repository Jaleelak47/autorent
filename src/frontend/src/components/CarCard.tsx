import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { CalendarDays, Fuel, Settings, Users } from "lucide-react";
import type { Car } from "../types";

interface CarCardProps {
  car: Car;
  index?: number;
  onBook?: (car: Car) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Luxury: "bg-accent/20 text-accent border-accent/30",
  SUV: "bg-primary/15 text-primary border-primary/30",
  Electric:
    "bg-[oklch(var(--success)/0.15)] text-[oklch(var(--success))] border-[oklch(var(--success)/0.3)]",
  Sedan: "bg-secondary text-secondary-foreground border-border",
  Sport: "bg-destructive/15 text-destructive border-destructive/30",
  Economy: "bg-muted text-muted-foreground border-border",
};

export function CarCard({ car, index = 0, onBook }: CarCardProps) {
  const categoryStyle =
    CATEGORY_COLORS[car.category] ??
    "bg-muted text-muted-foreground border-border";

  return (
    <Card
      data-ocid={`car.card.item.${index + 1}`}
      className="group overflow-hidden border border-border hover:border-accent/40 hover:shadow-md transition-smooth bg-card flex flex-col"
    >
      {/* Photo */}
      <Link
        to="/cars/$id"
        params={{ id: car.id.toString() }}
        data-ocid={`car.card.image.link.${index + 1}`}
      >
        <div className="relative overflow-hidden aspect-[16/10] bg-muted">
          <img
            src={car.photo.getDirectURL()}
            alt={`${car.year} ${car.name} ${car.model}`}
            className={`w-full h-full object-cover transition-smooth group-hover:scale-105 ${
              !car.isAvailable ? "brightness-75 saturate-50" : ""
            }`}
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />

          {/* Not Available Overlay */}
          {!car.isAvailable && (
            <div className="unavailable-badge">
              <span className="text-sm font-semibold tracking-widest uppercase">
                Not Available
              </span>
            </div>
          )}

          {/* Available badge */}
          {car.isAvailable && (
            <div className="absolute top-2.5 right-2.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-[oklch(var(--success)/0.9)] text-[oklch(var(--success-foreground))] backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[oklch(var(--success-foreground))] animate-pulse" />
                Available
              </span>
            </div>
          )}

          {/* Category badge */}
          <div className="absolute top-2.5 left-2.5">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${categoryStyle} backdrop-blur-sm`}
            >
              {car.category}
            </span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        {/* Name & Year */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to="/cars/$id"
              params={{ id: car.id.toString() }}
              data-ocid={`car.card.title.link.${index + 1}`}
            >
              <h3 className="font-display font-semibold text-base text-foreground leading-snug hover:text-accent transition-smooth truncate">
                {car.name}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground truncate mt-0.5">
              {car.model}
            </p>
          </div>
          <div className="shrink-0">
            <span className="text-xs font-mono text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded">
              {Number(car.year)}
            </span>
          </div>
        </div>

        {/* Specs row */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Settings className="w-3.5 h-3.5" />
            Automatic
          </span>
          <span className="flex items-center gap-1">
            <Fuel className="w-3.5 h-3.5" />
            Gas
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />4 Seats
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/60">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">from</span>
            <span className="font-display font-bold text-xl text-foreground leading-none">
              ${car.pricePerDay}
              <span className="text-sm font-normal text-muted-foreground">
                /day
              </span>
            </span>
          </div>

          {car.isAvailable ? (
            <Button
              size="sm"
              variant="default"
              data-ocid={`car.book_now.button.${index + 1}`}
              onClick={(e) => {
                e.preventDefault();
                onBook?.(car);
              }}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-xs tracking-wide uppercase"
            >
              <CalendarDays className="w-3.5 h-3.5 mr-1.5" />
              Book Now
            </Button>
          ) : (
            <Button
              size="sm"
              variant="secondary"
              disabled
              data-ocid={`car.unavailable.button.${index + 1}`}
              className="text-xs opacity-60"
            >
              Unavailable
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
