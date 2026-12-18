var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The permission editor while its texts are read: the skeleton of its introduction, its legend, its filters and its list,
 * so the screen is not empty and does not move when the editor comes.
 *
 * @module     local_delegateaccount/components/EditorPlaceholder
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { DEFAULT_PAGE_SIZE } from "../common/paging";
import { Bar, NameBars, skeletonRows } from "./Skeleton";
const LEGEND = [0, 1, 2, 3];
function EditorPlaceholder() {
  return /* @__PURE__ */ jsxDEV("div", { className: "lda", "aria-hidden": "true", "data-region": "permission-editor-placeholder", children: [
    /* @__PURE__ */ jsxDEV(Bar, {}, void 0, false, {
      fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
      lineNumber: 25,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("ul", { className: "small", "data-region": "legend", children: LEGEND.map((index) => /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(NameBars, {}, void 0, false, {
      fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
      lineNumber: 27,
      columnNumber: 52
    }, this) }, index, false, {
      fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
      lineNumber: 27,
      columnNumber: 36
    }, this)) }, void 0, false, {
      fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
      lineNumber: 26,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(Bar, { width: 50 }, void 0, false, {
      fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
      lineNumber: 29,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "d-grid gap-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "table-toolbar", children: /* @__PURE__ */ jsxDEV("span", { className: "placeholder" }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
        lineNumber: 31,
        columnNumber: 44
      }, this) }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
        lineNumber: 31,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "card", children: /* @__PURE__ */ jsxDEV("ul", { className: "list-group list-group-flush", children: skeletonRows(DEFAULT_PAGE_SIZE).map((index) => /* @__PURE__ */ jsxDEV("li", { className: "list-group-item", children: /* @__PURE__ */ jsxDEV(NameBars, {}, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
        lineNumber: 34,
        columnNumber: 113
      }, this) }, index, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
        lineNumber: 34,
        columnNumber: 69
      }, this)) }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
        lineNumber: 33,
        columnNumber: 17
      }, this) }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
        lineNumber: 32,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
      lineNumber: 30,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/delegateaccount/js/esm/src/components/EditorPlaceholder.tsx",
    lineNumber: 24,
    columnNumber: 12
  }, this);
}
__name(EditorPlaceholder, "EditorPlaceholder");
export {
  EditorPlaceholder as default
};
//# sourceMappingURL=EditorPlaceholder.dev.js.map
