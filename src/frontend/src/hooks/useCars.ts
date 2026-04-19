import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookingStatus,
  type Car,
  type CarInput,
  UserRole,
  createActor,
} from "../backend";

function useBackendActor() {
  return useActor(createActor);
}

export function useCars() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Car[]>({
    queryKey: ["cars"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCars();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCar(id: bigint | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Car | null>({
    queryKey: ["car", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getCar(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useAvailableCars() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Car[]>({
    queryKey: ["cars", "available"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAvailableCars();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCar() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CarInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addCar(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
    },
  });
}

export function useUpdateCar() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: bigint; input: CarInput }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCar(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
    },
  });
}

export function useDeleteCar() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteCar(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
    },
  });
}

export function useSetCarAvailability() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      isAvailable,
    }: { id: bigint; isAvailable: boolean }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setCarAvailability(id, isAvailable);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
    },
  });
}

export { BookingStatus, UserRole };
export type { CarInput };
export type { Car };
