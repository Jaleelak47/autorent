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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  Car,
  Edit2,
  ImagePlus,
  Loader2,
  Plus,
  ShieldCheck,
  ShieldOff,
  Trash2,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import {
  useAddCar,
  useCars,
  useDeleteCar,
  useIsAdmin,
  useSetCarAvailability,
  useUpdateCar,
} from "../hooks/useCars";
import { useAllBookings, useUpdateBookingStatus } from "../hooks/useMyBookings";
import type { Car as CarType } from "../types";
import { BookingStatus } from "../types";

// ─── Constants ─────────────────────────────────────────────────────────────────

const CATEGORIES = ["Luxury", "SUV", "Electric", "Sedan", "Sport", "Economy"];

// ─── Helpers ───────────────────────────────────────────────────────────────────

function formatDate(ns: bigint) {
  return new Date(Number(ns / BigInt(1_000_000))).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function statusBadgeClass(status: BookingStatus) {
  if (status === BookingStatus.confirmed)
    return "bg-[oklch(var(--success)/0.15)] text-[oklch(var(--success))] border-[oklch(var(--success)/0.3)]";
  if (status === BookingStatus.cancelled)
    return "bg-destructive/10 text-destructive border-destructive/20";
  return "bg-accent/20 text-accent border-accent/30";
}

// ─── Delete Confirm Dialog ─────────────────────────────────────────────────────

function DeleteCarDialog({
  car,
  onConfirm,
  onCancel,
  loading,
}: {
  car: CarType;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}) {
  return (
    <Dialog open onOpenChange={onCancel}>
      <DialogContent data-ocid="admin.delete_car.dialog">
        <DialogHeader>
          <DialogTitle>Delete Car</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-foreground">{car.name}</span>?
          This action cannot be undone.
        </p>
        <DialogFooter className="gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            data-ocid="admin.delete_car.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={onConfirm}
            disabled={loading}
            data-ocid="admin.delete_car.confirm_button"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Car Form Dialog ───────────────────────────────────────────────────────────

interface CarFormState {
  name: string;
  model: string;
  year: string;
  category: string;
  description: string;
  pricePerDay: string;
  photoFile: File | null;
  photoPreview: string | null;
}

function CarFormDialog({
  editCar,
  onClose,
}: {
  editCar: CarType | null;
  onClose: () => void;
}) {
  const addCar = useAddCar();
  const updateCar = useUpdateCar();
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState<CarFormState>(() =>
    editCar
      ? {
          name: editCar.name,
          model: editCar.model,
          year: editCar.year.toString(),
          category: editCar.category,
          description: editCar.description,
          pricePerDay: editCar.pricePerDay.toString(),
          photoFile: null,
          photoPreview: editCar.photo?.getDirectURL?.() ?? null,
        }
      : {
          name: "",
          model: "",
          year: String(new Date().getFullYear()),
          category: "Luxury",
          description: "",
          pricePerDay: "",
          photoFile: null,
          photoPreview: null,
        },
  );

  const set = <K extends keyof CarFormState>(k: K, v: CarFormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => set("photoPreview", ev.target?.result as string);
    reader.readAsDataURL(file);
    set("photoFile", file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    try {
      let photo: ExternalBlob;
      if (form.photoFile) {
        const buf = await form.photoFile.arrayBuffer();
        photo = ExternalBlob.fromBytes(new Uint8Array(buf));
      } else if (editCar) {
        photo = editCar.photo;
      } else {
        toast.error("Please upload a car photo");
        setUploading(false);
        return;
      }

      const input = {
        name: form.name.trim(),
        model: form.model.trim(),
        year: BigInt(form.year),
        category: form.category,
        description: form.description.trim(),
        pricePerDay: Number.parseFloat(form.pricePerDay),
        photo,
      };

      if (editCar) {
        await updateCar.mutateAsync({ id: editCar.id, input });
        toast.success("Car updated successfully");
      } else {
        await addCar.mutateAsync(input);
        toast.success("Car added to fleet");
      }
      onClose();
    } catch {
      toast.error("Failed to save car. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const isBusy = uploading || addCar.isPending || updateCar.isPending;

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        className="max-w-lg max-h-[90vh] overflow-y-auto"
        data-ocid="admin.car_form.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">
            {editCar ? `Edit ${editCar.name}` : "Add New Car"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Photo upload */}
          <div className="space-y-1.5">
            <Label>Car Photo</Label>
            <button
              type="button"
              className="w-full rounded-lg overflow-hidden border-2 border-dashed border-border hover:border-accent/50 transition-smooth cursor-pointer"
              style={{ aspectRatio: "16/9" }}
              onClick={() => fileRef.current?.click()}
              aria-label="Upload car photo"
              data-ocid="admin.car_form.photo.dropzone"
            >
              {form.photoPreview ? (
                <div className="relative w-full h-full">
                  <img
                    src={form.photoPreview}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-foreground/20 opacity-0 hover:opacity-100 transition-smooth flex items-center justify-center">
                    <ImagePlus className="w-7 h-7 text-card" />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-2 text-muted-foreground py-10">
                  <ImagePlus className="w-8 h-8" />
                  <span className="text-sm">Click to upload photo</span>
                </div>
              )}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
              data-ocid="admin.car_form.photo.upload_button"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="cf-name">Name *</Label>
              <Input
                id="cf-name"
                placeholder="e.g. Porsche 911"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                required
                data-ocid="admin.car_form.name.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cf-model">Model *</Label>
              <Input
                id="cf-model"
                placeholder="e.g. Carrera S"
                value={form.model}
                onChange={(e) => set("model", e.target.value)}
                required
                data-ocid="admin.car_form.model.input"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="cf-year">Year</Label>
              <Input
                id="cf-year"
                type="number"
                min="2000"
                max="2030"
                value={form.year}
                onChange={(e) => set("year", e.target.value)}
                required
                data-ocid="admin.car_form.year.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select
                value={form.category}
                onValueChange={(v) => set("category", v)}
              >
                <SelectTrigger data-ocid="admin.car_form.category.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="cf-price">Price per Day ($) *</Label>
            <Input
              id="cf-price"
              type="number"
              min="1"
              step="0.01"
              placeholder="e.g. 345"
              value={form.pricePerDay}
              onChange={(e) => set("pricePerDay", e.target.value)}
              required
              data-ocid="admin.car_form.price.input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="cf-desc">Description</Label>
            <Input
              id="cf-desc"
              placeholder="Brief description of the car…"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              data-ocid="admin.car_form.description.input"
            />
          </div>

          <DialogFooter className="gap-2 pt-1">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              data-ocid="admin.car_form.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isBusy}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              data-ocid="admin.car_form.submit_button"
            >
              {isBusy && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
              {editCar ? "Save Changes" : "Add Car"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Cars Tab ─────────────────────────────────────────────────────────────────

function CarsTab() {
  const { data: cars, isLoading } = useCars();
  const deleteCar = useDeleteCar();
  const setAvailability = useSetCarAvailability();
  const [formOpen, setFormOpen] = useState(false);
  const [editCar, setEditCar] = useState<CarType | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CarType | null>(null);

  const openEdit = (car: CarType) => {
    setEditCar(car);
    setFormOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteCar.mutateAsync(deleteTarget.id);
      toast.success(`${deleteTarget.name} removed from fleet`);
      setDeleteTarget(null);
    } catch {
      toast.error("Failed to delete car");
    }
  };

  const handleToggle = async (car: CarType) => {
    try {
      await setAvailability.mutateAsync({
        id: car.id,
        isAvailable: !car.isAvailable,
      });
      toast.success(
        `${car.name} marked as ${!car.isAvailable ? "available" : "unavailable"}`,
      );
    } catch {
      toast.error("Failed to update availability");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3" data-ocid="admin.fleet.loading_state">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="flex gap-3 bg-card border border-border rounded-xl p-4"
          >
            <Skeleton className="w-20 h-16 rounded-lg shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-1/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!cars?.length) {
    return (
      <div className="text-center py-16" data-ocid="admin.fleet.empty_state">
        <Car className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
        <p className="font-display font-semibold text-lg text-foreground">
          No cars in fleet
        </p>
        <p className="text-muted-foreground text-sm mt-1 mb-4">
          Add your first car to get started.
        </p>
        <Button
          onClick={() => {
            setEditCar(null);
            setFormOpen(true);
          }}
          className="bg-accent text-accent-foreground hover:bg-accent/90"
          data-ocid="admin.fleet.add_first.button"
        >
          <Plus className="w-4 h-4 mr-2" /> Add First Car
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button
          onClick={() => {
            setEditCar(null);
            setFormOpen(true);
          }}
          className="bg-accent text-accent-foreground hover:bg-accent/90"
          data-ocid="admin.add_car.open_modal_button"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Car
        </Button>
      </div>

      <div className="rounded-xl border border-border overflow-hidden bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40 border-b border-border">
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Photo
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Name
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Model
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Price/Day
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Available
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody
              className="divide-y divide-border"
              data-ocid="admin.fleet.list"
            >
              {cars.map((car, i) => (
                <tr
                  key={car.id.toString()}
                  data-ocid={`admin.fleet.item.${i + 1}`}
                  className="hover:bg-muted/20 transition-smooth"
                >
                  <td className="px-4 py-3">
                    <div className="relative w-20 h-14 rounded-md overflow-hidden bg-muted shrink-0">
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
                        <div className="absolute inset-0 bg-destructive/75 flex items-center justify-center">
                          <span className="text-[8px] font-bold text-white uppercase tracking-wider text-center leading-tight px-1">
                            Not{"\n"}Available
                          </span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-display font-semibold text-foreground">
                      {car.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {Number(car.year)} · {car.category}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {car.model}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-foreground">
                    ${car.pricePerDay}/day
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center">
                      <Switch
                        checked={car.isAvailable}
                        onCheckedChange={() => handleToggle(car)}
                        disabled={setAvailability.isPending}
                        aria-label={`Toggle availability for ${car.name}`}
                        data-ocid={`admin.fleet.toggle_avail.button.${i + 1}`}
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => openEdit(car)}
                        data-ocid={`admin.fleet.edit.button.${i + 1}`}
                        aria-label={`Edit ${car.name}`}
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() => setDeleteTarget(car)}
                        data-ocid={`admin.fleet.delete_button.${i + 1}`}
                        aria-label={`Delete ${car.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {formOpen && (
        <CarFormDialog
          editCar={editCar}
          onClose={() => {
            setFormOpen(false);
            setEditCar(null);
          }}
        />
      )}

      {deleteTarget && (
        <DeleteCarDialog
          car={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={deleteCar.isPending}
        />
      )}
    </div>
  );
}

// ─── Bookings Tab ──────────────────────────────────────────────────────────────

function BookingsTab() {
  const { data: bookings, isLoading } = useAllBookings();
  const { data: cars } = useCars();
  const updateStatus = useUpdateBookingStatus();

  const carMap = new Map(cars?.map((c) => [c.id.toString(), c]) ?? []);

  const handleStatusChange = async (id: bigint, status: BookingStatus) => {
    try {
      await updateStatus.mutateAsync({ id, status });
      toast.success("Booking status updated");
    } catch {
      toast.error("Failed to update booking status");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3" data-ocid="admin.bookings.loading_state">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (!bookings?.length) {
    return (
      <div className="text-center py-16" data-ocid="admin.bookings.empty_state">
        <p className="font-display font-semibold text-lg text-foreground">
          No bookings yet
        </p>
        <p className="text-muted-foreground text-sm mt-1">
          Bookings will appear here once customers reserve a car.
        </p>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border border-border overflow-hidden bg-card"
      data-ocid="admin.bookings.table"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/40 border-b border-border">
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Customer
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Car
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Dates
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Total
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Status
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Update
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {bookings.map((booking, i) => {
              const car = carMap.get(booking.carId.toString());
              const principal =
                booking.customerId.toText?.() ?? String(booking.customerId);
              return (
                <tr
                  key={booking.id.toString()}
                  data-ocid={`admin.bookings.row.${i + 1}`}
                  className="hover:bg-muted/20 transition-smooth"
                >
                  <td className="px-4 py-3">
                    <span
                      className="font-mono text-xs text-muted-foreground block truncate max-w-[110px]"
                      title={principal}
                    >
                      {principal.slice(0, 12)}…
                    </span>
                  </td>
                  <td className="px-4 py-3 font-display font-medium text-foreground text-xs">
                    {car ? `${car.name} ${car.model}` : `Car #${booking.carId}`}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">
                    {formatDate(booking.startDate)} –{" "}
                    {formatDate(booking.endDate)}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-foreground">
                    ${booking.totalPrice.toFixed(2)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="outline"
                      className={`text-xs border ${statusBadgeClass(booking.status)}`}
                    >
                      {booking.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end">
                      <Select
                        value={booking.status}
                        onValueChange={(v) =>
                          handleStatusChange(booking.id, v as BookingStatus)
                        }
                        disabled={updateStatus.isPending}
                      >
                        <SelectTrigger
                          className="h-8 w-32 text-xs"
                          data-ocid={`admin.bookings.status_select.${i + 1}`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value={BookingStatus.pending}>
                            Pending
                          </SelectItem>
                          <SelectItem value={BookingStatus.confirmed}>
                            Confirmed
                          </SelectItem>
                          <SelectItem value={BookingStatus.cancelled}>
                            Cancelled
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Admin Page ────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const { isAuthenticated, isInitializing } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: cars } = useCars();
  const { data: bookings } = useAllBookings();

  if (isInitializing || adminLoading) {
    return (
      <div
        className="max-w-6xl mx-auto px-4 py-12 space-y-4"
        data-ocid="admin.loading_state"
      >
        <Skeleton className="h-8 w-40" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[60vh] gap-5 text-center px-4"
        data-ocid="admin.access_denied"
      >
        <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
          <ShieldOff className="w-8 h-8 text-destructive" />
        </div>
        <h2 className="font-display font-bold text-2xl text-foreground">
          Access Denied
        </h2>
        <p className="text-muted-foreground max-w-sm text-sm">
          This area is restricted to administrators only. Please log in with the
          admin account (zueskk2@gmail.com) to continue.
        </p>
        <Link to="/" data-ocid="admin.back.button">
          <Button variant="outline">← Browse Cars</Button>
        </Link>
      </div>
    );
  }

  const stats = [
    { label: "Total Cars", value: cars?.length ?? 0 },
    {
      label: "Available",
      value: cars?.filter((c) => c.isAvailable).length ?? 0,
    },
    { label: "Total Bookings", value: bookings?.length ?? 0 },
    {
      label: "Pending",
      value:
        bookings?.filter((b) => b.status === BookingStatus.pending).length ?? 0,
    },
  ];

  return (
    <div className="bg-background min-h-full" data-ocid="admin.page">
      {/* Page header */}
      <div className="bg-muted/30 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              Admin Panel
            </h1>
            <p className="text-muted-foreground text-sm">
              Manage fleet and bookings
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {stats.map(({ label, value }, i) => (
            <div
              key={label}
              data-ocid={`admin.stat.${i + 1}`}
              className="bg-card border border-border rounded-xl p-4 text-center"
            >
              <p className="font-display font-bold text-3xl text-foreground">
                {value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="cars" data-ocid="admin.tabs">
          <TabsList className="mb-6">
            <TabsTrigger value="cars" data-ocid="admin.cars.tab">
              <Car className="w-4 h-4 mr-2" />
              Cars
            </TabsTrigger>
            <TabsTrigger value="bookings" data-ocid="admin.bookings.tab">
              Bookings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cars">
            <CarsTab />
          </TabsContent>
          <TabsContent value="bookings">
            <BookingsTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
