import type { SupabaseClient } from "@supabase/supabase-js";
import type { Shift, ShiftStatus } from "@moverflow/core";
import { validateShiftStatusTransition } from "@moverflow/core";

const SHIFT_TABLE = "shifts";

type ShiftRow = {
  id: string;
  mover_id: string;
  start_time: string;
  end_time: string | null;
  status: ShiftStatus;
  planned_start_at: string;
  planned_end_at: string;
  status_changed_at: string;
  last_updated_at: string;
};

const toDomainShift = (row: ShiftRow): Shift => ({
  id: row.id,
  moverId: row.mover_id,
  startTime: row.start_time,
  endTime: row.end_time,
  status: row.status,
  planned_start_at: row.planned_start_at,
  planned_end_at: row.planned_end_at,
  status_changed_at: row.status_changed_at,
  last_updated_at: row.last_updated_at
});

const selectColumns =
  "id, mover_id, start_time, end_time, status, planned_start_at, planned_end_at, status_changed_at, last_updated_at" as const;

export async function fetchShiftsForAdmin(
  client: SupabaseClient
): Promise<Shift[]> {
  const { data, error } = await client
    .from(SHIFT_TABLE)
    .select(selectColumns)
    .order("start_time", { ascending: true });

  if (error) {
    throw new Error(`Failed to fetch shifts for admin: ${error.message}`);
  }

  return (data as ShiftRow[]).map(toDomainShift);
}

export async function fetchShiftsForMover(
  client: SupabaseClient,
  moverId: string
): Promise<Shift[]> {
  const { data, error } = await client
    .from(SHIFT_TABLE)
    .select(selectColumns)
    .eq("mover_id", moverId)
    .order("start_time", { ascending: true });

  if (error) {
    throw new Error(
      `Failed to fetch shifts for mover ${moverId}: ${error.message}`
    );
  }

  return (data as ShiftRow[]).map(toDomainShift);
}

export async function updateShiftStatus(
  client: SupabaseClient,
  shiftId: string,
  newStatus: ShiftStatus
): Promise<Shift> {
  const { data: current, error: fetchError } = await client
    .from(SHIFT_TABLE)
    .select(selectColumns)
    .eq("id", shiftId)
    .single();

  if (fetchError) {
    throw new Error(
      `Unable to load shift ${shiftId} before status update: ${fetchError.message}`
    );
  }

  validateShiftStatusTransition((current as ShiftRow).status, newStatus);

  const statusChangedAt = new Date().toISOString();

  const { data: updated, error: updateError } = await client
    .from(SHIFT_TABLE)
    .update({
      status: newStatus,
      status_changed_at: statusChangedAt,
      last_updated_at: statusChangedAt
    })
    .eq("id", shiftId)
    .select(selectColumns)
    .single();

  if (updateError) {
    throw new Error(
      `Failed to update shift ${shiftId} status to ${newStatus}: ${updateError.message}`
    );
  }

  return toDomainShift(updated as ShiftRow);
}
