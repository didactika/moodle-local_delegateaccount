var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The table of a list of delegations.
 *
 * @module     local_delegateaccount/components/DelegationsTable
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import Icon from "./Icon";
import Person from "./Person";
import { Bar, NameBars, skeletonRows } from "./Skeleton";
import SortHeader from "./SortHeader";
import useText from "../hooks/useText";
const NoAction = /* @__PURE__ */ __name(() => /* @__PURE__ */ jsxDEV("span", { className: "btn btn-link btn-icon btn-sm invisible", "aria-hidden": "true" }, void 0, false, {
  fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
  lineNumber: 26,
  columnNumber: 24
}), "NoAction");
function Actions({ row, actions }) {
  const text = useText();
  const period = text("edit_period_of", row.label);
  const permissions = text("session_permissions_of", row.label);
  const activity = text("view_activity_of", row.label);
  const revoke = text("revoke_of", row.label);
  return /* @__PURE__ */ jsxDEV("td", { className: "table-actions", children: [
    row.canupdate ? /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-primary btn-tonal btn-icon btn-sm",
        "data-action": "edit",
        title: period,
        "aria-label": period,
        onClick: (event) => actions.onEdit(row.id, event.currentTarget),
        children: /* @__PURE__ */ jsxDEV(Icon, { name: "t/edit" }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 45,
          columnNumber: 102
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 44,
        columnNumber: 15
      },
      this
    ) : /* @__PURE__ */ jsxDEV(NoAction, {}, void 0, false, {
      fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
      lineNumber: 46,
      columnNumber: 15
    }, this),
    /* @__PURE__ */ jsxDEV(
      "a",
      {
        className: "btn btn-info btn-tonal btn-icon btn-sm",
        href: row.permissionsurl,
        title: permissions,
        "aria-label": permissions,
        children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/permissions" }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 49,
          columnNumber: 13
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 47,
        columnNumber: 9
      },
      this
    ),
    row.canviewactivity ? /* @__PURE__ */ jsxDEV(
      "a",
      {
        className: "btn btn-success btn-tonal btn-icon btn-sm",
        href: row.activityurl,
        title: activity,
        "aria-label": activity,
        children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/log" }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 54,
          columnNumber: 17
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 52,
        columnNumber: 15
      },
      this
    ) : /* @__PURE__ */ jsxDEV(NoAction, {}, void 0, false, {
      fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
      lineNumber: 56,
      columnNumber: 15
    }, this),
    row.canrevoke ? /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-danger btn-tonal btn-icon btn-sm",
        "data-action": "revoke",
        title: revoke,
        "aria-label": revoke,
        onClick: () => actions.onRevoke(row.id),
        children: /* @__PURE__ */ jsxDEV(Icon, { name: "t/delete" }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 59,
          columnNumber: 78
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 58,
        columnNumber: 15
      },
      this
    ) : /* @__PURE__ */ jsxDEV(NoAction, {}, void 0, false, {
      fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
      lineNumber: 60,
      columnNumber: 15
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
    lineNumber: 42,
    columnNumber: 12
  }, this);
}
__name(Actions, "Actions");
function DelegationsTable(props) {
  const { rows, perpage, showrealuser, canselect, isSelected, onSelect, sorting, actions } = props;
  const text = useText();
  const selectable = (rows ?? []).filter((row) => row.selectable).map(({ id }) => id);
  const chosen = selectable.filter(isSelected).length;
  return /* @__PURE__ */ jsxDEV("table", { className: "table table-hover", children: [
    /* @__PURE__ */ jsxDEV("caption", { className: "visually-hidden", children: text("list_caption_delegations") }, void 0, false, {
      fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
      lineNumber: 93,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("colgroup", { children: [
      canselect && /* @__PURE__ */ jsxDEV("col", { "data-column": "select" }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 95,
        columnNumber: 27
      }, this),
      /* @__PURE__ */ jsxDEV("col", {}, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 96,
        columnNumber: 13
      }, this),
      showrealuser && /* @__PURE__ */ jsxDEV("col", {}, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 97,
        columnNumber: 30
      }, this),
      /* @__PURE__ */ jsxDEV("col", { "data-column": "status" }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 98,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("col", { "data-column": "date" }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 99,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("col", { "data-column": "lastused" }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 100,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("col", { "data-column": "count" }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 101,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("col", { "data-column": "actions" }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 102,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
      lineNumber: 94,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
      canselect && /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "table-select", children: /* @__PURE__ */ jsxDEV("div", { className: "form-check", children: /* @__PURE__ */ jsxDEV(
        "input",
        {
          type: "checkbox",
          className: "form-check-input",
          "data-region": "selectpage",
          "aria-label": text("select_page"),
          checked: chosen > 0 && chosen === selectable.length,
          disabled: selectable.length === 0,
          ref: (box) => {
            if (box) {
              box.indeterminate = chosen > 0 && chosen < selectable.length;
            }
          },
          onChange: (event) => onSelect(selectable, event.target.checked)
        },
        void 0,
        false,
        {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 108,
          columnNumber: 25
        },
        this
      ) }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 107,
        columnNumber: 21
      }, this) }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 106,
        columnNumber: 31
      }, this),
      /* @__PURE__ */ jsxDEV(SortHeader, { column: "account", label: text("delegateduser"), sorting }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 118,
        columnNumber: 17
      }, this),
      showrealuser && /* @__PURE__ */ jsxDEV(SortHeader, { column: "user", label: text("authoriseduser"), sorting }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 119,
        columnNumber: 34
      }, this),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("delegation_status") }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 120,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV(SortHeader, { column: "start", label: text("delegation_period"), sorting }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 121,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", title: text("last_access"), children: text("last_access") }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 122,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", title: text("session_permissions"), children: text("session_permissions") }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 123,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "table-actions", children: /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: text("core:actions") }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 124,
        columnNumber: 59
      }, this) }, void 0, false, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 124,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
      lineNumber: 105,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
      lineNumber: 104,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("tbody", { children: [
      rows === null && skeletonRows(perpage).map((index) => /* @__PURE__ */ jsxDEV("tr", { "aria-hidden": "true", children: [
        canselect && /* @__PURE__ */ jsxDEV("td", { className: "table-select" }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 129,
          columnNumber: 31
        }, this),
        /* @__PURE__ */ jsxDEV("th", { children: /* @__PURE__ */ jsxDEV(NameBars, {}, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 130,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 130,
          columnNumber: 17
        }, this),
        showrealuser && /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV(NameBars, {}, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 131,
          columnNumber: 38
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 131,
          columnNumber: 34
        }, this),
        /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV(Bar, {}, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 132,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 132,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV(Bar, {}, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 133,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 133,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV(Bar, {}, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 134,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 134,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV(Bar, {}, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 135,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 135,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("td", { className: "table-actions", children: [0, 1, 2, 3].map((action) => /* @__PURE__ */ jsxDEV("span", { className: "placeholder" }, action, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 136,
          columnNumber: 77
        }, this)) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 136,
          columnNumber: 17
        }, this)
      ] }, index, true, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 128,
        columnNumber: 68
      }, this)),
      rows?.map((row) => /* @__PURE__ */ jsxDEV("tr", { "data-id": row.id, className: isSelected(row.id) ? "table-active" : void 0, children: [
        canselect && /* @__PURE__ */ jsxDEV("td", { className: "table-select", children: row.selectable && /* @__PURE__ */ jsxDEV("div", { className: "form-check", children: /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "checkbox",
            className: "form-check-input",
            "data-region": "selectrow",
            checked: isSelected(row.id),
            "aria-label": text("select_row", row.label),
            onChange: (event) => onSelect([row.id], event.target.checked)
          },
          void 0,
          false,
          {
            fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
            lineNumber: 141,
            columnNumber: 25
          },
          this
        ) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 140,
          columnNumber: 40
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 139,
          columnNumber: 31
        }, this),
        /* @__PURE__ */ jsxDEV("th", { scope: "row", children: /* @__PURE__ */ jsxDEV(Person, { user: row.delegateduser }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 146,
          columnNumber: 33
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 146,
          columnNumber: 17
        }, this),
        showrealuser && /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV(Person, { user: row.realuser }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 147,
          columnNumber: 38
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 147,
          columnNumber: 34
        }, this),
        /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV("span", { className: `badge badge-soft rounded-pill text-bg-${row.statustone}`, children: row.statuslabel }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 148,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 148,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-column", children: [
          /* @__PURE__ */ jsxDEV("span", { children: row.start }, void 0, false, {
            fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
            lineNumber: 150,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "small text-muted", children: row.end }, void 0, false, {
            fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
            lineNumber: 150,
            columnNumber: 45
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 149,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 149,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV("span", { className: "small text-muted", children: row.lastaccess }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 152,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 152,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("td", { children: row.overrides > 0 ? /* @__PURE__ */ jsxDEV(
          "a",
          {
            className: "badge badge-soft rounded-pill text-bg-primary text-decoration-none",
            href: row.permissionsurl,
            children: row.overrideslabel
          },
          void 0,
          false,
          {
            fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
            lineNumber: 155,
            columnNumber: 27
          },
          this
        ) : /* @__PURE__ */ jsxDEV("span", { className: "small text-muted", children: text("overrides_none") }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 159,
          columnNumber: 27
        }, this) }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 153,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV(Actions, { row, actions }, void 0, false, {
          fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
          lineNumber: 161,
          columnNumber: 17
        }, this)
      ] }, row.id, true, {
        fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
        lineNumber: 138,
        columnNumber: 33
      }, this))
    ] }, void 0, true, {
      fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
      lineNumber: 127,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/delegateaccount/js/esm/src/components/DelegationsTable.tsx",
    lineNumber: 92,
    columnNumber: 12
  }, this);
}
__name(DelegationsTable, "DelegationsTable");
export {
  DelegationsTable as default
};
//# sourceMappingURL=DelegationsTable.dev.js.map
