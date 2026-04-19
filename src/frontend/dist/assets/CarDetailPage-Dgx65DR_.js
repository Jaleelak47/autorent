import { c as createLucideIcon, e as useParams, f as useCar, b as useInternetIdentity, g as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, C as CalendarDays, S as Skeleton } from "./index-DWT3pcNp.js";
import { u as useCreateBooking, B as Badge, a as ue } from "./useMyBookings-CX1VOKR_.js";
import { L as Label, I as Input } from "./label-BK7xz94-.js";
import { S as Settings, F as Fuel, U as Users } from "./users-C-4rxojd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6",
      "data-ocid": "car_detail.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-36" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Skeleton,
          {
            className: "w-full rounded-2xl",
            style: { aspectRatio: "16/9" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, k)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-72 rounded-xl" }) })
        ] })
      ]
    }
  );
}
function CarDetailPage() {
  const { id } = useParams({ from: "/cars/$id" });
  const carId = BigInt(id);
  const { data: car, isLoading } = useCar(carId);
  const { mutateAsync: createBooking, isPending } = useCreateBooking();
  const { isAuthenticated, login } = useInternetIdentity();
  const navigate = useNavigate();
  const [startDate, setStartDate] = reactExports.useState("");
  const [endDate, setEndDate] = reactExports.useState("");
  const [bookingConfirmed, setBookingConfirmed] = reactExports.useState(false);
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const days = startDate && endDate && startDate <= endDate ? Math.ceil(
    (new Date(endDate).getTime() - new Date(startDate).getTime()) / 864e5
  ) + 1 : 0;
  const totalPrice = days > 0 && car ? days * car.pricePerDay : 0;
  const handleBookNow = async () => {
    if (!isAuthenticated) {
      login();
      return;
    }
    if (!car || !startDate || !endDate) return;
    try {
      const start = BigInt(new Date(startDate).getTime()) * BigInt(1e6);
      const end = BigInt(new Date(endDate).getTime()) * BigInt(1e6);
      await createBooking({ carId: car.id, startDate: start, endDate: end });
      setBookingConfirmed(true);
      ue.success(
        "Your booking is confirmed! Check My Bookings for details."
      );
    } catch {
      ue.error("Failed to create booking. Please try again.");
    }
  };
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {});
  if (!car) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-5xl mx-auto px-4 py-24 text-center",
        "data-ocid": "car_detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-8 h-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Car not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2", children: "This car may no longer be available in our fleet." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "mt-6 bg-accent text-accent-foreground hover:bg-accent/90",
              onClick: () => navigate({ to: "/" }),
              "data-ocid": "car_detail.back_to_browse.button",
              children: "Back to Browse"
            }
          )
        ]
      }
    );
  }
  const specs = [
    { icon: Settings, label: "Transmission", value: "Automatic" },
    { icon: Fuel, label: "Fuel Type", value: "Gasoline" },
    { icon: Users, label: "Capacity", value: "4 Seats" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-full", "data-ocid": "car_detail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => navigate({ to: "/" }),
        "data-ocid": "car_detail.back_link",
        className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          "Back to Premium Rentals"
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative w-full rounded-2xl overflow-hidden bg-muted shadow-md mb-8",
          style: { aspectRatio: "16/9" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: car.photo.getDirectURL(),
                alt: `${Number(car.year)} ${car.name} ${car.model}`,
                className: "w-full h-full object-cover"
              }
            ),
            car.isAvailable && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 right-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-[oklch(var(--success)/0.9)] text-[oklch(var(--success-foreground))] backdrop-blur-sm shadow", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-[oklch(var(--success-foreground))] animate-pulse" }),
              "Available"
            ] }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "border-border text-muted-foreground text-xs",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-3 h-3 mr-1" }),
                    car.category
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: Number(car.year) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-3xl md:text-4xl text-foreground leading-tight", children: [
              Number(car.year),
              " ",
              car.name
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground mt-1", children: car.model })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 bg-muted/30 rounded-xl p-4 border border-border", children: specs.map(({ icon: Icon, label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center text-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: value })
              ]
            },
            label
          )) }),
          car.description && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-base text-foreground mb-2", children: "About this car" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: car.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-base text-foreground mb-3", children: "What's included" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground", children: [
              "Free cancellation",
              "Comprehensive insurance",
              "24/7 roadside assistance",
              "Unlimited mileage",
              "GPS navigation",
              "Clean & sanitized vehicle"
            ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-[oklch(var(--success))] shrink-0" }),
              item
            ] }, item)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "sticky top-20 bg-card border border-border rounded-2xl p-5 shadow-subtle space-y-5",
            "data-ocid": "car_detail.booking.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-3xl text-foreground", children: [
                  "$",
                  car.pricePerDay
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "/day" })
              ] }),
              !car.isAvailable ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center gap-3 py-5 rounded-xl border-2 border-destructive/30 bg-destructive/5 text-center",
                  "data-ocid": "car_detail.unavailable_banner",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-8 h-8 text-destructive" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-base text-foreground", children: "Currently Not Available" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "This vehicle is currently rented out. Check back soon or browse other options." })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "outline",
                        className: "w-full mt-1",
                        onClick: () => navigate({ to: "/" }),
                        "data-ocid": "car_detail.browse_others.button",
                        children: "Browse Other Cars"
                      }
                    )
                  ]
                }
              ) : bookingConfirmed ? (
                /* Success state */
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center gap-3 py-6 rounded-xl border-2 border-[oklch(var(--success)/0.3)] bg-[oklch(var(--success)/0.05)] text-center",
                    "data-ocid": "car_detail.booking.success_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-[oklch(var(--success))]" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-base text-foreground", children: "Booking Confirmed!" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                          "Your reservation for",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                            Number(car.year),
                            " ",
                            car.name
                          ] }),
                          " ",
                          "has been placed."
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold",
                          onClick: () => navigate({ to: "/my-bookings" }),
                          "data-ocid": "car_detail.view_bookings.button",
                          children: "View My Bookings"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          className: "text-xs text-muted-foreground hover:text-foreground underline transition-smooth",
                          onClick: () => {
                            setBookingConfirmed(false);
                            setStartDate("");
                            setEndDate("");
                          },
                          "data-ocid": "car_detail.book_again.button",
                          children: "Book again"
                        }
                      )
                    ]
                  }
                )
              ) : (
                /* Booking form */
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "car_detail.booking.form", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "detail-start",
                          className: "text-sm font-medium",
                          children: "Start Date"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "detail-start",
                          type: "date",
                          value: startDate,
                          onChange: (e) => setStartDate(e.target.value),
                          min: today,
                          className: "mt-1.5",
                          "data-ocid": "car_detail.start_date.input"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "detail-end",
                          className: "text-sm font-medium",
                          children: "End Date"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "detail-end",
                          type: "date",
                          value: endDate,
                          onChange: (e) => setEndDate(e.target.value),
                          min: startDate || today,
                          className: "mt-1.5",
                          "data-ocid": "car_detail.end_date.input"
                        }
                      )
                    ] })
                  ] }),
                  days > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-lg bg-muted/50 border border-border p-3 space-y-1.5 text-sm",
                      "data-ocid": "car_detail.price_summary",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                            "$",
                            car.pricePerDay,
                            " × ",
                            days,
                            " day",
                            days > 1 ? "s" : ""
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                            "$",
                            totalPrice
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-1.5 flex justify-between font-semibold text-foreground", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-base", children: [
                            "$",
                            totalPrice
                          ] })
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-11",
                      onClick: handleBookNow,
                      disabled: isPending || !startDate || !endDate || startDate > endDate,
                      "data-ocid": "car_detail.book_now.button",
                      children: isPending ? "Booking…" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-4 h-4 mr-2" }),
                        isAuthenticated ? "Book Now" : "Sign In to Book"
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "No charge until confirmed. Free cancellation." })
                ] })
              )
            ]
          }
        ) })
      ] })
    ] })
  ] });
}
export {
  CarDetailPage as default
};
