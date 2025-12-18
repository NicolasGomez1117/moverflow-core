import { v4 as uuidv4 } from 'uuid';
import { fetchShiftsForAdmin, updateShiftStatus } from '@moverflow/api';
import { supabase } from '../supabase';

const PROFILES_TABLE = 'profiles';
const SHIFTS_TABLE = 'shifts';

const toIsoDateTime = (date, time) =>
  new Date(`${date}T${time}`).toISOString();

export const getMovers = async () => {
  const { data, error } = await supabase
    .from(PROFILES_TABLE)
    .select('*')
    .eq('role', 'mover');

  if (error) {
    throw new Error(`Failed to load movers: ${error.message}`);
  }

  return data ?? [];
};

export const addMover = async (mover) => {
  const { data, error } = await supabase
    .from(PROFILES_TABLE)
    .insert({
      ...mover,
      id: mover.id || uuidv4()
    })
    .select('*')
    .single();

  if (error) {
    throw new Error(`Failed to add mover: ${error.message}`);
  }

  return data;
};

export const addMovers = async (moversArray) => {
  const moversWithIds = moversArray.map((mover) => ({
    ...mover,
    id: mover.id || uuidv4()
  }));

  const { data, error } = await supabase
    .from(PROFILES_TABLE)
    .insert(moversWithIds)
    .select('*');

  if (error) {
    throw new Error(`Failed to add movers: ${error.message}`);
  }

  return data ?? [];
};

export const getMoverById = async (id) => {
  const { data, error } = await supabase
    .from(PROFILES_TABLE)
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    throw new Error(`Failed to load mover ${id}: ${error.message}`);
  }

  return data;
};

export const getShifts = async () => fetchShiftsForAdmin(supabase);

export const addShift = async (shift) => {
  const timestamp = new Date().toISOString();

  const { data, error } = await supabase
    .from(SHIFTS_TABLE)
    .insert({
      id: shift.id || uuidv4(),
      mover_id: shift.mover_id,
      planned_start_at: toIsoDateTime(shift.date, shift.start_time),
      planned_end_at: toIsoDateTime(shift.date, shift.end_time),
      start_time: null,
      end_time: null,
      status: 'scheduled',
      status_changed_at: timestamp,
      last_updated_at: timestamp
    })
    .select(
      'id, mover_id, start_time, end_time, status, planned_start_at, planned_end_at, status_changed_at, last_updated_at'
    )
    .single();

  if (error) {
    throw new Error(`Failed to add shift: ${error.message}`);
  }

  return data;
};

export const updateShift = async (id, updatedShift) => {
  const timestamp = new Date().toISOString();

  const { data, error } = await supabase
    .from(SHIFTS_TABLE)
    .update({
      mover_id: updatedShift.mover_id,
      planned_start_at: toIsoDateTime(
        updatedShift.date,
        updatedShift.start_time
      ),
      planned_end_at: toIsoDateTime(updatedShift.date, updatedShift.end_time),
      last_updated_at: timestamp
    })
    .eq('id', id)
    .select(
      'id, mover_id, start_time, end_time, status, planned_start_at, planned_end_at, status_changed_at, last_updated_at'
    )
    .single();

  if (error) {
    throw new Error(`Failed to update shift ${id}: ${error.message}`);
  }

  return data;
};

export const updateShiftStatusOnly = async (id, newStatus) =>
  updateShiftStatus(supabase, id, newStatus);

export const deleteShift = async (id) => {
  const { error } = await supabase.from(SHIFTS_TABLE).delete().eq('id', id);

  if (error) {
    throw new Error(`Failed to delete shift ${id}: ${error.message}`);
  }

  return true;
};

export const getShiftsForDateRange = async (startDate, endDate) => {
  const shifts = await getShifts();
  return shifts.filter(
    (shift) =>
      shift.planned_start_at >= startDate && shift.planned_start_at <= endDate
  );
};

export const getShiftsForMover = async (moverId) => {
  const shifts = await getShifts();
  return shifts.filter((shift) => shift.mover_id === moverId);
};

export const clearMockDatabase = async () => {
  await supabase.from(PROFILES_TABLE).delete().neq('id', null);
  await supabase.from(SHIFTS_TABLE).delete().neq('id', null);
};
