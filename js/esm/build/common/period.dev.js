var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The period a list is narrowed to: the usual ones, and two days in order.
 *
 * @module     local_delegateaccount/common/period
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const PRESETS = ["today", "week", "month", "last30"];
const iso = /* @__PURE__ */ __name((date) => [
  date.getFullYear(),
  String(date.getMonth() + 1).padStart(2, "0"),
  String(date.getDate()).padStart(2, "0")
].join("-"), "iso");
const today = /* @__PURE__ */ __name((timezone) => {
  const now = /* @__PURE__ */ new Date();
  try {
    const parts = new Intl.DateTimeFormat("en-CA", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
    const part = /* @__PURE__ */ __name((type) => Number(parts.find((item) => item.type === type)?.value), "part");
    return new Date(part("year"), part("month") - 1, part("day"));
  } catch (error) {
    if (error instanceof RangeError) {
      return now;
    }
    throw error;
  }
}, "today");
const periods = /* @__PURE__ */ __name((today2) => {
  const back = /* @__PURE__ */ __name((days) => iso(new Date(today2.getFullYear(), today2.getMonth(), today2.getDate() - days)), "back");
  const until = iso(today2);
  return {
    today: [until, until],
    week: [back(6), until],
    month: [iso(new Date(today2.getFullYear(), today2.getMonth(), 1)), until],
    last30: [back(29), until]
  };
}, "periods");
const periodOf = /* @__PURE__ */ __name((from, to, chosen, today2) => {
  const usual = periods(today2);
  const same = PRESETS.filter((key) => usual[key][0] === from && usual[key][1] === to);
  return same.find((key) => key === chosen) ?? same[0];
}, "periodOf");
const orderedDays = /* @__PURE__ */ __name((from, to, changed) => {
  if (from === "" || to === "" || from <= to) {
    return [from, to];
  }
  return changed === "from" ? [from, from] : [to, to];
}, "orderedDays");
export {
  PRESETS,
  orderedDays,
  periodOf,
  periods,
  today
};
//# sourceMappingURL=period.dev.js.map
