<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace local_delegateaccount;

/**
 * The menu that chooses which subject and message the Messages tab shows.
 *
 * The subject and message of every action, recipient and language are on the page, and the menus of the message and of
 * the language show only the pair they choose. Moodle's own dependencies between settings pass all of them to the page
 * in one call, which grows with every installed language, so the page shows and hides them itself.
 *
 * @package    local_delegateaccount
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class admin_setting_messagechooser extends \admin_setting_configselect {
    /**
     * Returns the menu, and makes the page show only the subject and message it chooses.
     *
     * @param mixed $data Current value.
     * @param string $query Search query.
     * @return string HTML of the setting.
     */
    public function output_html($data, $query = '') {
        global $PAGE;

        $PAGE->requires->js_amd_inline(self::get_script());

        return parent::output_html($data, $query);
    }

    /**
     * Returns the script that shows the chosen subject and message and hides the others.
     *
     * The messages are hidden too when the site never notifies, as the menus are.
     *
     * @return string JavaScript.
     */
    private static function get_script(): string {
        return <<<'JS'
(function() {
    var form = document.getElementById('adminsettings');
    if (!form) {
        return;
    }
    var field = function(name) {
        return form.querySelector('[name="s_local_delegateaccount_' + name + '"]');
    };
    var variant = field('messagevariant');
    var language = field('messagelanguage');
    var policy = field('notificationpolicy');
    var pattern = /^admin-notification(?:subject|template)_(granted|revoked)_(authorised|target)_([a-z0-9_]+)$/;
    var rows = Array.prototype.filter.call(form.querySelectorAll('[id^="admin-notification"]'), function(row) {
        return pattern.test(row.id);
    });
    var update = function() {
        rows.forEach(function(row) {
            var match = row.id.match(pattern);
            var show = (!policy || policy.value !== 'never') && variant !== null && language !== null &&
                variant.value === match[1] + '_' + match[2] && language.value === match[3];
            row.classList.toggle('d-none', !show);
        });
    };
    [variant, language, policy].forEach(function(element) {
        if (element) {
            element.addEventListener('change', update);
        }
    });
    update();
})();
JS;
    }
}
