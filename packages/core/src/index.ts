export type ShiftStatus =
  | "scheduled"
  | "checked_in"
  | "en_route"
  | "completed"
  | "cancelled";

export type ISODateString = string;

export interface Shift {
  id: string;
  moverId: string;
  startTime: ISODateString;
  endTime: ISODateString | null;
  status: ShiftStatus;
  planned_start_at: ISODateString;
  planned_end_at: ISODateString;
  status_changed_at: ISODateString;
  last_updated_at: ISODateString;
}

type StatusTransitions = Record<ShiftStatus, ShiftStatus[]>;

export const ALLOWED_STATUS_TRANSITIONS: StatusTransitions = {
  scheduled: ["checked_in", "cancelled"],
  checked_in: ["en_route", "cancelled"],
  en_route: ["completed", "cancelled"],
  completed: [],
  cancelled: []
} as const;

export function isValidStatusTransition(
  from: ShiftStatus,
  to: ShiftStatus
): boolean {
  return ALLOWED_STATUS_TRANSITIONS[from].includes(to);
}

export function assertValidStatusTransition(
  from: ShiftStatus,
  to: ShiftStatus
): void {
  validateShiftStatusTransition(from, to);
}

export function getAllowedNextStatuses(current: ShiftStatus): ShiftStatus[] {
  return [...ALLOWED_STATUS_TRANSITIONS[current]];
}

const toISOString = (value: Date | ISODateString): ISODateString =>
  value instanceof Date ? value.toISOString() : value;

export function transitionShiftStatus(
  shift: Shift,
  to: ShiftStatus,
  changedAt: Date | ISODateString = new Date()
): Shift {
  assertValidStatusTransition(shift.status, to);

  const timestamp = toISOString(changedAt);

  return {
    ...shift,
    status: to,
    status_changed_at: timestamp,
    last_updated_at: timestamp
  };
}

export function validateShiftStatusTransition(
  currentStatus: ShiftStatus,
  nextStatus: ShiftStatus
): void {
  if (!isValidStatusTransition(currentStatus, nextStatus)) {
    const allowed = ALLOWED_STATUS_TRANSITIONS[currentStatus];
    const allowedList = allowed.length ? allowed.join(", ") : "none";
    throw new Error(
      `Invalid shift status transition per INVARIANTS.v1: ${currentStatus} -> ${nextStatus}. Allowed next statuses: ${allowedList}.`
    );
  }
}

export function getShiftStalenessMinutes(
  shift: Shift,
  now: Date = new Date()
): number {
  const nowMs = now.getTime();
  const lastUpdatedMs = new Date(shift.last_updated_at).getTime();
  return (nowMs - lastUpdatedMs) / 60000;
}

export function isShiftLate(
  shift: Shift,
  now: Date = new Date()
): boolean {
  if (shift.status !== "scheduled") return false;
  const plannedStartMs = new Date(shift.planned_start_at).getTime();
  return now.getTime() > plannedStartMs;
}

export type ShiftEventType =
  | "SHIFT_STARTED"
  | "SHIFT_COMPLETED"
  | "ISSUE_REPORTED"
  | "NOTE_RECORDED";

export interface ShiftEvent {
  id: string;
  shift_id: string;
  actor_id: string;
  event_type: ShiftEventType;
  payload: Record<string, unknown>;
  created_at: ISODateString;
}

const isIsoTimestamp = (value: string): boolean => {
  if (typeof value !== "string") return false;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return false;
  return date.toISOString() === value;
};

export function validateShiftEvent(event: ShiftEvent): void {
  if (!event || typeof event !== "object") {
    throw new Error("ShiftEvent must be an object");
  }

  if (!event.id || typeof event.id !== "string" || !event.id.trim()) {
    throw new Error("ShiftEvent.id is required");
  }

  if (!event.shift_id || typeof event.shift_id !== "string" || !event.shift_id.trim()) {
    throw new Error("ShiftEvent.shift_id is required");
  }

  if (!event.actor_id || typeof event.actor_id !== "string" || !event.actor_id.trim()) {
    throw new Error("ShiftEvent.actor_id is required");
  }

  if (!event.event_type || !["SHIFT_STARTED", "SHIFT_COMPLETED", "ISSUE_REPORTED", "NOTE_RECORDED"].includes(event.event_type)) {
    throw new Error("ShiftEvent.event_type is invalid");
  }

  if (typeof event.payload !== "object" || event.payload === null || Array.isArray(event.payload)) {
    throw new Error("ShiftEvent.payload must be a JSON object");
  }

  if (!event.created_at || typeof event.created_at !== "string" || !isIsoTimestamp(event.created_at)) {
    throw new Error("ShiftEvent.created_at must be a valid ISO timestamp string");
  }
}
