/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The box of a list while the texts of the screen are read, so the page keeps its height.
 *
 * @module     local_delegateaccount/components/ListPlaceholder
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
/**
 * The box.
 *
 * @returns The box.
 */
export default function ListPlaceholder() {
    return <div className="card" aria-hidden="true">
        <div className="table-responsive" data-region="tablewrap" />
    </div>;
}
