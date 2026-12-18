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
import {DEFAULT_PAGE_SIZE} from '../common/paging';
import {Bar, NameBars, skeletonRows} from './Skeleton';

/** Entries of the legend: one for each permission. */
const LEGEND = [0, 1, 2, 3];

/**
 * The skeleton.
 *
 * @returns The skeleton.
 */
export default function EditorPlaceholder() {
    return <div className="lda" aria-hidden="true" data-region="permission-editor-placeholder">
        <Bar />
        <ul className="small" data-region="legend">
            {LEGEND.map((index) => <li key={index}><NameBars /></li>)}
        </ul>
        <Bar width={50} />
        <div className="d-grid gap-3">
            <div className="table-toolbar"><span className="placeholder" /></div>
            <div className="card">
                <ul className="list-group list-group-flush">
                    {skeletonRows(DEFAULT_PAGE_SIZE).map((index) => <li key={index} className="list-group-item"><NameBars /></li>)}
                </ul>
            </div>
        </div>
    </div>;
}
