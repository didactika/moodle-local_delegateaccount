<?php
// This file is part of Moodle - https://moodle.org/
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
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

namespace local_delegateaccount\output;

use core\output\react_component_renderable;

/**
 * One React component of the plugin, with its own properties and the icons the components draw. Moodle's core/react_autoinit
 * mounts it from the element the renderer writes. The components read their texts with core/stringUtils.
 *
 * @package    local_delegateaccount
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class component implements react_component_renderable, \renderable {
    /** Icons of Moodle the components draw, by their id. A script cannot ask the theme for an icon, so each comes drawn. */
    private const ICONS = [
        'a/search', 'e/cancel', 'i/circleinfo', 'i/log', 'i/next', 'i/permissions', 'i/previous', 'i/reload', 'i/risk_xss',
        'i/search', 'i/settings', 'i/switch', 'i/users', 'i/warning', 't/add', 't/angles-left', 't/angles-right', 't/copy',
        't/delete', 't/edit',
    ];

    /** @var string[]|null Icons, drawn once for every component of the page. */
    private static ?array $icons = null;

    /**
     * Creates the component.
     *
     * @param string $name Name of the component inside the plugin, for example DelegationList.
     * @param array $props Its own properties.
     * @param bool $withicons Whether it draws icons.
     */
    public function __construct(
        /** @var string Name of the component inside the plugin. */
        private readonly string $name,
        /** @var array Its own properties. */
        private readonly array $props = [],
        /** @var bool Whether it draws icons. */
        private readonly bool $withicons = false,
    ) {
    }

    /**
     * The React component that draws it.
     *
     * @return string Name of the component.
     */
    #[\Override]
    public function get_react_component_name(): string {
        return 'local_delegateaccount/' . $this->name;
    }

    /**
     * What the component starts from.
     *
     * @param \renderer_base $renderer Renderer.
     * @return \stdClass Properties of the component.
     */
    #[\Override]
    public function get_react_component_props(\renderer_base $renderer): \stdClass {
        return (object)($this->props + ($this->withicons ? ['icons' => self::icons($renderer)] : []));
    }

    /**
     * The icons of the components, as the theme draws them.
     *
     * @param \renderer_base $renderer Renderer that draws the icons.
     * @return string[] HTML of each icon, by its id.
     */
    private static function icons(\renderer_base $renderer): array {
        self::$icons ??= array_combine(
            self::ICONS,
            array_map(fn(string $icon): string => $renderer->pix_icon($icon, '', 'core'), self::ICONS)
        );

        return self::$icons;
    }
}
