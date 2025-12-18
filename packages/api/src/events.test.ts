import { describe, expect, it } from "vitest";
import { insertShiftEvent, fetchShiftEvents } from "./events.js";
import type { ShiftEvent } from "@moverflow/core";

type InsertArgs = { data: ShiftEvent | null; error: { message: string } | null };

const createMockSupabase = (initialEvents: ShiftEvent[] = []) => {
  const events = [...initialEvents];

  return {
    from(table: string) {
      if (table !== "shift_events") {
        throw new Error(`Unexpected table ${table}`);
      }

      return {
        insert(row: ShiftEvent) {
          events.push(row);
          return {
            select() {
              return {
                async single(): Promise<InsertArgs> {
                  return { data: row, error: null };
                }
              };
            }
          };
        },
        select() {
          return {
            eq(_column: string, shiftId: string) {
              return {
                order(_col: string, _opts: { ascending: boolean }) {
                  const filtered = events
                    .filter((event) => event.shift_id === shiftId)
                    .sort((a, b) => a.created_at.localeCompare(b.created_at));
                  return { data: filtered, error: null };
                }
              };
            }
          };
        }
      };
    }
  } as any;
};

const baseEvent: ShiftEvent = {
  id: "event-1",
  shift_id: "shift-1",
  actor_id: "actor-1",
  event_type: "NOTE_RECORDED",
  payload: { note: "test" },
  created_at: new Date("2024-01-01T10:00:00.000Z").toISOString()
};

describe("insertShiftEvent", () => {
  it("inserts a valid event and preserves payload", async () => {
    const mockSupabase = createMockSupabase();
    const result = await insertShiftEvent(mockSupabase, baseEvent);
    expect(result.payload).toEqual({ note: "test" });
    expect(result.id).toBe(baseEvent.id);
  });

  it("throws when required fields are missing", async () => {
    const mockSupabase = createMockSupabase();
    await expect(
      insertShiftEvent(mockSupabase, {
        ...baseEvent,
        id: "",
        created_at: baseEvent.created_at
      })
    ).rejects.toThrow(/ShiftEvent.id is required/);
  });

  it("throws on invalid event_type", async () => {
    const mockSupabase = createMockSupabase();
    await expect(
      insertShiftEvent(mockSupabase, {
        ...baseEvent,
        event_type: "BAD_TYPE" as any,
        created_at: baseEvent.created_at
      })
    ).rejects.toThrow(/event_type is invalid/);
  });
});

describe("fetchShiftEvents", () => {
  it("returns events ordered by created_at", async () => {
    const earlier = { ...baseEvent, id: "event-early", created_at: "2024-01-01T09:00:00.000Z" };
    const later = { ...baseEvent, id: "event-late", created_at: "2024-01-01T11:00:00.000Z" };

    const mockSupabase = createMockSupabase([later, earlier]);

    const events = await fetchShiftEvents(mockSupabase, baseEvent.shift_id);
    expect(events.map((e) => e.id)).toEqual(["event-early", "event-late"]);
  });
});
