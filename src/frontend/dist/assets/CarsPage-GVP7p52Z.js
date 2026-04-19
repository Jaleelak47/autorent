import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, L as Link, B as Button, C as CalendarDays, u as useCars, b as useInternetIdentity, r as reactExports, S as Skeleton, d as Car } from "./index-DWT3pcNp.js";
import { u as useCreateBooking, B as Badge, a as ue } from "./useMyBookings-CX1VOKR_.js";
import { C as ChevronDown, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CxJ27lAG.js";
import { L as Label, I as Input } from "./label-BK7xz94-.js";
import { S as Settings, F as Fuel, U as Users } from "./users-C-4rxojd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
const CATEGORY_COLORS = {
  Luxury: "bg-accent/20 text-accent border-accent/30",
  SUV: "bg-primary/15 text-primary border-primary/30",
  Electric: "bg-[oklch(var(--success)/0.15)] text-[oklch(var(--success))] border-[oklch(var(--success)/0.3)]",
  Sedan: "bg-secondary text-secondary-foreground border-border",
  Sport: "bg-destructive/15 text-destructive border-destructive/30",
  Economy: "bg-muted text-muted-foreground border-border"
};
function CarCard({ car, index = 0, onBook }) {
  const categoryStyle = CATEGORY_COLORS[car.category] ?? "bg-muted text-muted-foreground border-border";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      "data-ocid": `car.card.item.${index + 1}`,
      className: "group overflow-hidden border border-border hover:border-accent/40 hover:shadow-md transition-smooth bg-card flex flex-col",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/cars/$id",
            params: { id: car.id.toString() },
            "data-ocid": `car.card.image.link.${index + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden aspect-[16/10] bg-muted", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: car.photo.getDirectURL(),
                  alt: `${car.year} ${car.name} ${car.model}`,
                  className: `w-full h-full object-cover transition-smooth group-hover:scale-105 ${!car.isAvailable ? "brightness-75 saturate-50" : ""}`,
                  loading: "lazy",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              ),
              !car.isAvailable && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "unavailable-badge", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold tracking-widest uppercase", children: "Not Available" }) }),
              car.isAvailable && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2.5 right-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-[oklch(var(--success)/0.9)] text-[oklch(var(--success-foreground))] backdrop-blur-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-[oklch(var(--success-foreground))] animate-pulse" }),
                "Available"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2.5 left-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${categoryStyle} backdrop-blur-sm`,
                  children: car.category
                }
              ) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col flex-1 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/cars/$id",
                  params: { id: car.id.toString() },
                  "data-ocid": `car.card.title.link.${index + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground leading-snug hover:text-accent transition-smooth truncate", children: car.name })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate mt-0.5", children: car.model })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded", children: Number(car.year) }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "w-3.5 h-3.5" }),
              "Automatic"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Fuel, { className: "w-3.5 h-3.5" }),
              "Gas"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5" }),
              "4 Seats"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto pt-2 border-t border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "from" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-xl text-foreground leading-none", children: [
                "$",
                car.pricePerDay,
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-normal text-muted-foreground", children: "/day" })
              ] })
            ] }),
            car.isAvailable ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "default",
                "data-ocid": `car.book_now.button.${index + 1}`,
                onClick: (e) => {
                  e.preventDefault();
                  onBook == null ? void 0 : onBook(car);
                },
                className: "bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-xs tracking-wide uppercase",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3.5 h-3.5 mr-1.5" }),
                  "Book Now"
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "secondary",
                disabled: true,
                "data-ocid": `car.unavailable.button.${index + 1}`,
                className: "text-xs opacity-60",
                children: "Unavailable"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const CATEGORIES = [
  "All",
  "Luxury",
  "SUV",
  "Electric",
  "Sedan",
  "Sport",
  "Economy"
];
const SORT_OPTIONS = [
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Newest First", value: "year_desc" },
  { label: "Name A–Z", value: "name_asc" }
];
function CarGridSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "cars.loading_state",
      className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
      children: ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl overflow-hidden border border-border bg-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[16/10] w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-16" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-10" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-14" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-2 border-t border-border/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-20" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24 rounded-md" })
              ] })
            ] })
          ]
        },
        k
      ))
    }
  );
}
function EmptyState({
  hasFilters,
  onClear
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "cars.empty_state",
      className: "flex flex-col items-center justify-center py-28 px-4 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6 shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "w-10 h-10 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-xl text-foreground mb-2", children: hasFilters ? "No cars match your filters" : "No cars listed yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs mb-5", children: hasFilters ? "Try adjusting your search or filters to find the perfect ride." : "The fleet is being assembled. Check back soon for premium vehicles." }),
        hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: onClear,
            "data-ocid": "cars.clear_filters_button",
            children: "Clear all filters"
          }
        )
      ]
    }
  );
}
function CarsPage() {
  var _a;
  const { data: cars, isLoading } = useCars();
  const { mutateAsync: createBooking, isPending } = useCreateBooking();
  const { isAuthenticated, login } = useInternetIdentity();
  const [search, setSearch] = reactExports.useState("");
  const [availFilter, setAvailFilter] = reactExports.useState("all");
  const [categoryFilter, setCategoryFilter] = reactExports.useState("All");
  const [sortBy, setSortBy] = reactExports.useState("price_asc");
  const [sortOpen, setSortOpen] = reactExports.useState(false);
  const [bookingCar, setBookingCar] = reactExports.useState(null);
  const [startDate, setStartDate] = reactExports.useState("");
  const [endDate, setEndDate] = reactExports.useState("");
  const filtered = reactExports.useMemo(() => {
    if (!cars) return [];
    let result = [...cars];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) => c.name.toLowerCase().includes(q) || c.model.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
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
  const hasFilters = search.trim() !== "" || availFilter !== "all" || categoryFilter !== "All";
  const availableCount = (cars == null ? void 0 : cars.filter((c) => c.isAvailable).length) ?? 0;
  const totalCount = (cars == null ? void 0 : cars.length) ?? 0;
  const currentSortLabel = ((_a = SORT_OPTIONS.find((o) => o.value === sortBy)) == null ? void 0 : _a.label) ?? "Sort";
  function clearFilters() {
    setSearch("");
    setAvailFilter("all");
    setCategoryFilter("All");
  }
  function handleBook(car) {
    if (!isAuthenticated) {
      login();
      return;
    }
    setBookingCar(car);
  }
  async function handleConfirmBooking() {
    if (!bookingCar || !startDate || !endDate) return;
    try {
      const start = BigInt(new Date(startDate).getTime()) * BigInt(1e6);
      const end = BigInt(new Date(endDate).getTime()) * BigInt(1e6);
      await createBooking({
        carId: bookingCar.id,
        startDate: start,
        endDate: end
      });
      ue.success("Booking confirmed! Check My Bookings for details.");
      setBookingCar(null);
      setStartDate("");
      setEndDate("");
    } catch {
      ue.error("Failed to create booking. Please try again.");
    }
  }
  const estimatedTotal = startDate && endDate && startDate <= endDate ? (((new Date(endDate).getTime() - new Date(startDate).getTime()) / 864e5 + 1) * Number((bookingCar == null ? void 0 : bookingCar.pricePerDay) ?? 0)).toFixed(0) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-accent border-accent/40 bg-accent/10 font-medium text-xs",
            "data-ocid": "cars.fleet_badge",
            children: "Premium Fleet"
          }
        ),
        !isLoading && totalCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "secondary",
            className: "font-medium text-xs",
            "data-ocid": "cars.available_count_badge",
            children: [
              availableCount,
              " of ",
              totalCount,
              " Available"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground leading-tight", children: "Explore Premium Rentals" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1.5 text-sm sm:text-base", children: "Find your perfect drive. Handpicked vehicles for every occasion." })
    ] }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card/80 border-b border-border sticky top-0 z-10 backdrop-blur-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 sm:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            "data-ocid": "cars.search_input",
            type: "search",
            placeholder: "Search cars…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "w-full pl-9 pr-3 py-2 text-sm bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex rounded-lg border border-input overflow-hidden text-xs",
            "data-ocid": "cars.avail_filter",
            children: ["all", "available", "unavailable"].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `cars.avail_filter.${v}`,
                onClick: () => setAvailFilter(v),
                className: `px-3 py-2 font-medium capitalize transition-smooth ${availFilter === v ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted"}`,
                children: v === "all" ? "All" : v === "available" ? "Available" : "Rented"
              },
              v
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
          CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `cars.category_filter.${cat.toLowerCase()}`,
              onClick: () => setCategoryFilter(cat),
              className: `px-2.5 py-1 rounded-full text-xs font-medium border transition-smooth ${categoryFilter === cat ? "bg-accent text-accent-foreground border-accent/60" : "bg-background text-muted-foreground border-border hover:border-accent/40 hover:text-foreground"}`,
              children: cat
            },
            cat
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative ml-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "cars.sort_button",
              onClick: () => setSortOpen((o) => !o),
              className: "flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-input rounded-lg bg-background text-foreground hover:bg-muted transition-smooth whitespace-nowrap",
              children: [
                "Sort: ",
                currentSortLabel,
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronDown,
                  {
                    className: `w-3.5 h-3.5 transition-smooth ${sortOpen ? "rotate-180" : ""}`
                  }
                )
              ]
            }
          ),
          sortOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "cars.sort_dropdown",
              className: "absolute right-0 top-full mt-1.5 w-48 bg-card border border-border rounded-xl shadow-md z-20 overflow-hidden py-1",
              children: SORT_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `cars.sort_option.${opt.value}`,
                  onClick: () => {
                    setSortBy(opt.value);
                    setSortOpen(false);
                  },
                  className: `w-full text-left px-3 py-2 text-xs hover:bg-muted transition-smooth ${sortBy === opt.value ? "text-accent font-semibold bg-accent/5" : "text-foreground"}`,
                  children: opt.label
                },
                opt.value
              ))
            }
          )
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
      !isLoading && cars && cars.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "p",
        {
          className: "text-sm text-muted-foreground",
          "data-ocid": "cars.results_count",
          children: [
            "Showing",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
            " ",
            filtered.length === 1 ? "vehicle" : "vehicles",
            hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              " · ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "cars.clear_filters_inline_button",
                  onClick: clearFilters,
                  className: "text-accent underline underline-offset-2 hover:no-underline transition-smooth",
                  children: "Clear filters"
                }
              )
            ] })
          ]
        }
      ) }),
      isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(CarGridSkeleton, {}),
      !isLoading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "data-ocid": "cars.list",
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
          children: filtered.map((car, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            CarCard,
            {
              car,
              index: i,
              onBook: handleBook
            },
            car.id.toString()
          ))
        }
      ),
      !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { hasFilters, onClear: clearFilters })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!bookingCar,
        onOpenChange: (open) => !open && setBookingCar(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "car.booking.dialog", className: "max-w-md", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display", children: [
            "Book",
            " ",
            bookingCar ? `${Number(bookingCar.year)} ${bookingCar.name}` : ""
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            bookingCar && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg overflow-hidden aspect-video bg-muted mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: bookingCar.photo.getDirectURL(),
                alt: bookingCar.name,
                className: "w-full h-full object-cover"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Daily rate" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-foreground font-display text-base", children: [
                "$",
                bookingCar == null ? void 0 : bookingCar.pricePerDay,
                "/day"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "start-date", children: "Start Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "start-date",
                    type: "date",
                    value: startDate,
                    onChange: (e) => setStartDate(e.target.value),
                    min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
                    className: "mt-1",
                    "data-ocid": "car.booking.start_date.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "end-date", children: "End Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "end-date",
                    type: "date",
                    value: endDate,
                    onChange: (e) => setEndDate(e.target.value),
                    min: startDate || (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
                    className: "mt-1",
                    "data-ocid": "car.booking.end_date.input"
                  }
                )
              ] })
            ] }),
            estimatedTotal && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/10 border border-accent/20 rounded-lg px-3 py-2.5 text-sm flex justify-between items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Estimated total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground font-display text-base", children: [
                "$",
                estimatedTotal
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "secondary",
                onClick: () => setBookingCar(null),
                "data-ocid": "car.booking.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleConfirmBooking,
                disabled: isPending || !startDate || !endDate || startDate > endDate,
                "data-ocid": "car.booking.confirm_button",
                className: "bg-accent text-accent-foreground hover:bg-accent/90",
                children: isPending ? "Booking…" : "Confirm Booking"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  CarsPage as default
};
