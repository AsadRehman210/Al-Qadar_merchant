import { calcShiftWorkingHours } from "../Attendance/attendancePolicyStorage";

export { calcShiftWorkingHours };

// In-memory shift store. Starts empty — no seeded rows.
let _shifts = [];

export const getShifts = () => [..._shifts];

export const addShift = (data) => {
  const shift = {
    id: `shift-${Date.now()}`,
    name: data.name,
    start: data.start,
    end: data.end,
    breakMinutes: +data.breakMinutes || 0,
    workingHours: calcShiftWorkingHours(data.start, data.end, +data.breakMinutes || 0),
  };
  _shifts = [..._shifts, shift];
  return shift;
};

export const updateShift = (id, data) => {
  _shifts = _shifts.map((s) => {
    if (s.id !== id) return s;
    const next = { ...s, ...data, breakMinutes: +data.breakMinutes || 0 };
    return { ...next, workingHours: calcShiftWorkingHours(next.start, next.end, next.breakMinutes) };
  });
};

export const deleteShift = (id) => {
  _shifts = _shifts.filter((s) => s.id !== id);
};
