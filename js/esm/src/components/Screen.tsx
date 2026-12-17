/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What every screen of the plugin needs around it: its icons, and something to show while its texts are read.
 *
 * @module     local_delegateaccount/components/Screen
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import {Suspense, useEffect} from 'react';
import type {ReactNode} from 'react';
import {installTips} from '../common/tips';
import {Icons} from './Icon';
import type {IconMap} from '../types';

/**
 * The surroundings of a screen.
 *
 * @param props The screen.
 * @param props.icons The icons of the screen.
 * @param props.fallback What is shown while the texts are read.
 * @param props.children The screen.
 * @returns The screen.
 */
export default function Screen({icons, fallback = null, children}: {
    icons: IconMap;
    fallback?: ReactNode;
    children: ReactNode;
}) {
    useEffect(installTips, []);
    return <Icons value={icons}>
        <Suspense fallback={fallback}>{children}</Suspense>
    </Icons>;
}
