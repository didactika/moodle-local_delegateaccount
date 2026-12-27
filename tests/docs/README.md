# Documentation captures

One recipe per capture. Each runs in English and in Spanish and writes to `docs/_assets/<language>/`.

## Site

A local Moodle 5.3 with the plugin installed, the English and Spanish language packs and the theme Boost. Recipes point at `http://localhost:8503`; pass `--base-url` for another one.

## Environment

- `DOCS_ADMIN_PASSWORD`: password of the administrator `admin`.
- `DOCS_USER_PASSWORD`: password of `manager01`, `teacher01` and `teacher03`.

## Example data

All names are invented.

- `manager01`: Manager role in the system context.
- A role `delegateuser` named "Delegated account user" that allows `local/delegateaccount:use`, assigned to `teacher01` (user id 3) and `teacher03` (user id 5).
- Delegations of `teacher01`: `teacher02` (Bruno Castañar, active, one session override), `student01` (Aitana Vereda, no end date), one scheduled, one revoked and one expired. Delegation id 1 is the one to `teacher02`.
- Delegations of `teacher03`: `student05` and `student08`. One delegation of `teacher04`, who has no permission.
- Session override of the site: `moodle/user:changeownpassword` prohibited. Override of delegation 1: `moodle/user:editownprofile` prohibited.
- The profile language of `student01` is Spanish, so the Spanish video stays in Spanish after opening the account.
- `teacher01` has finished both plugin tours. `teacher03` has not, so the tour capture can show one.

Several recipes use the user and delegation ids above; change them if your data differs.
