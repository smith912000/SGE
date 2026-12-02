// One switch for the date block (Brandon, 2 Dec 2026): set BLOCK_DATES to false to lift it.
export const BLOCK_DATES = true;
export const BLOCKED_DATES = ["2000-01-09"];
export const BLOCKED_DATE_MESSAGE = "This date isn't available.";

const pad = n => String(n).padStart(2, "0");
export const isBlockedYMD = (y, m, d) =>
  BLOCK_DATES && BLOCKED_DATES.includes(`${String(y).padStart(4, "0")}-${pad(m)}-${pad(d)}`);
// ISO text such as "2000-01-09"
export const isBlockedIso = iso => BLOCK_DATES && BLOCKED_DATES.includes(String(iso));
