import { c as createLucideIcon, b as useInternetIdentity, u as useCars, j as jsxRuntimeExports, C as CalendarDays, B as Button, x as LogIn, S as Skeleton, d as Car, L as Link, l as BookingStatus } from "./index-DWT3pcNp.js";
import { d as useMyBookings, e as useCancelBooking, B as Badge, a as ue } from "./useMyBookings-CX1VOKR_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
function statusStyles(status) {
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
function formatDate(ns) {
  return new Date(Number(ns / BigInt(1e6))).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function MyBookingsPage() {
  const { isAuthenticated, login, isInitializing } = useInternetIdentity();
  const { data: bookings, isLoading } = useMyBookings();
  const { data: cars } = useCars();
  const { mutateAsync: cancelBooking, isPending } = useCancelBooking();
  const carMap = new Map((cars ?? []).map((c) => [c.id.toString(), c]));
  const handleCancel = async (id) => {
    try {
      await cancelBooking(id);
      ue.success("Booking cancelled successfully.");
    } catch {
      ue.error("Failed to cancel booking.");
    }
  };
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center px-4",
        "data-ocid": "my_bookings.login_required",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-8 h-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground", children: "Sign in to see your bookings" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 text-sm max-w-xs mx-auto", children: "Your rental history and upcoming trips will appear here." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: login,
              disabled: isInitializing,
              "data-ocid": "my_bookings.login.button",
              className: "bg-accent text-accent-foreground hover:bg-accent/90",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4 mr-2" }),
                "Login with Internet Identity"
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-full", "data-ocid": "my_bookings.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl text-foreground", children: "My Bookings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1.5 text-sm", children: "Track your rentals and manage upcoming reservations." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "my_bookings.loading_state", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-xl border border-border p-5 flex gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-24 h-20 rounded-lg shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" })
          ] })
        ]
      },
      i
    )) }) : !(bookings == null ? void 0 : bookings.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-24 gap-4 text-center",
        "data-ocid": "my_bookings.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "w-8 h-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-xl text-foreground", children: "No bookings yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm", children: "You haven't rented any cars yet. Browse our fleet to get started." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", "data-ocid": "my_bookings.browse_cars.button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bg-accent text-accent-foreground hover:bg-accent/90", children: "Browse Cars" }) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "my_bookings.list", children: bookings.map((booking, i) => {
      const car = carMap.get(booking.carId.toString());
      const canCancel = booking.status === BookingStatus.pending;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `my_bookings.item.${i + 1}`,
          className: "bg-card rounded-xl border border-border p-5 flex flex-col sm:flex-row gap-4 hover:border-accent/30 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative w-full sm:w-28 h-20 rounded-lg overflow-hidden bg-muted shrink-0", children: car ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: car.photo.getDirectURL(),
                  alt: car.name,
                  className: "w-full h-full object-cover",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              ),
              !car.isAvailable && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "unavailable-badge rounded-lg text-[10px]", children: "NOT AVAILABLE" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "w-6 h-6 text-muted-foreground" }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base text-foreground truncate", children: car ? `${Number(car.year)} ${car.name} ${car.model}` : `Car #${booking.carId}` }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 text-sm text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3.5 h-3.5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      formatDate(booking.startDate),
                      " —",
                      " ",
                      formatDate(booking.endDate)
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: `text-xs font-medium border shrink-0 ${statusStyles(booking.status)}`,
                    "data-ocid": `my_bookings.status.${i + 1}`,
                    children: booking.status
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-lg text-foreground", children: [
                  "$",
                  booking.totalPrice.toFixed(0),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-normal text-muted-foreground ml-1", children: "total" })
                ] }),
                canCancel && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    onClick: () => handleCancel(booking.id),
                    disabled: isPending,
                    "data-ocid": `my_bookings.cancel.button.${i + 1}`,
                    className: "text-destructive hover:text-destructive hover:bg-destructive/10 text-xs gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3.5 h-3.5" }),
                      "Cancel Booking"
                    ]
                  }
                )
              ] })
            ] })
          ]
        },
        booking.id.toString()
      );
    }) }) })
  ] });
}
export {
  MyBookingsPage as default
};
