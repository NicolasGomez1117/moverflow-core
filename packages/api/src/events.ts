import type { SupabaseClient } from "@supabase/supabase-js";
import type { ShiftEvent, ShiftEventType } from "@moverflow/core";
import { validateShiftEvent } from "@moverflow/core";

const SHIFT_EVENTS_TABLE = "shift_events";

type ShiftEventRow = {
  id: string;
  shift_id: string;
  actor_id: string;
  event_type: ShiftEventType;
  payload: Record<string, unknown>;
  created_at: string;
};

const toDomainEvent = (row: ShiftEventRow): ShiftEvent => ({
  id: row.id,
  shift_id: row.shift_id,
  actor_id: row.actor_id,
  event_type: row.event_type,
  payload: row.payload ?? {},
  created_at: row.created_at
});

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const validateEventInput = (event: Partial<ShiftEvent>): void => {
  if (!isNonEmptyString(event.id)) {
    throw new Error("ShiftEvent.id is required");
  }
  if (!isNonEmptyString(event.shift_id)) {
    throw new Error("ShiftEvent.shift_id is required");
  }
  if (!isNonEmptyString(event.actor_id)) {
    throw new Error("ShiftEvent.actor_id is required");
  }
  if (!event.event_type) {
    throw new Error("ShiftEvent.event_type is required");
  }
  if (typeof event.payload !== "object" || event.payload === null) {
    throw new Error("ShiftEvent.payload must be an object");
  }
};

type ShiftEventInput = Omit<ShiftEvent, "created_at"> & {
  created_at?: string;
};

export async function insertShiftEvent(
  client: SupabaseClient,
  event: ShiftEventInput
): Promise<ShiftEvent> {
  validateEventInput(event);
  const createdAt = event.created_at ?? new Date().toISOString();
  validateShiftEvent({
    ...(event as ShiftEvent),
    created_at: createdAt
  });

  const { data, error } = await client
    .from(SHIFT_EVENTS_TABLE)
    .insert({
      ...event,
      created_at: createdAt
    })
    .select("id, shift_id, actor_id, event_type, payload, created_at")
    .single();

  if (error) {
    throw new Error(`Failed to insert shift event: ${error.message}`);
  }

  return toDomainEvent(data as ShiftEventRow);
}

export async function fetchShiftEvents(
  client: SupabaseClient,
  shiftId: string
): Promise<ShiftEvent[]> {
  if (!isNonEmptyString(shiftId)) {
    throw new Error("shiftId is required to fetch events");
  }

  const { data, error } = await client
    .from(SHIFT_EVENTS_TABLE)
    .select("id, shift_id, actor_id, event_type, payload, created_at")
    .eq("shift_id", shiftId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(
      `Failed to fetch shift events for shift ${shiftId}: ${error.message}`
    );
  }

  return (data as ShiftEventRow[]).map(toDomainEvent);
}
