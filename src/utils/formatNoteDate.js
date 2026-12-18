const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// '2026-02' -> 'Feb 2026'. Anything else is returned untouched.
export function formatNoteDate(date) {
  const m = /^(\d{4})-(\d{2})$/.exec(date || '');
  return m ? `${MONTHS[Number(m[2]) - 1]} ${m[1]}` : date;
}
