/**
 * Футер сайта: автор проекта и ссылки на профили.
 *
 * Данные статичны, поэтому узел собирается один раз при загрузке страницы
 * и остаётся на всех экранах. Разметка — только через el()/icon().
 */

import { el } from './ui.js';
import { icon } from './icons.js';

const AUTHOR = {
    name: 'Калоша Максим Николаевич',
    role: 'Студент кафедры информатики и вычислительной техники',
    links: [
        {
            icon: 'github',
            text: 'DoktorRoka',
            label: 'GitHub: DoktorRoka',
            href: 'https://github.com/DoktorRoka',
        },
        {
            icon: 'telegram',
            text: '@inferatu',
            label: 'Telegram: @inferatu',
            href: 'https://t.me/inferatu',
        },
        {
            icon: 'vk',
            text: 'rokaaaaa',
            label: 'ВКонтакте: rokaaaaa',
            href: 'https://vk.ru/rokaaaaa',
        },
    ],
};

function authorLink(link) {
    return el('a', {
        class: 'site-footer-link',
        href: link.href,
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': link.label,
    }, [
        icon(link.icon),
        el('span', { text: link.text }),
    ]);
}

export function authorPlate() {
    return el('footer', { class: 'site-footer' }, [
        el('div', { class: 'site-footer-inner' }, [
            el('div', { class: 'site-footer-author' }, [
                el('p', { class: 'site-footer-name', text: AUTHOR.name }),
                el('p', { class: 'site-footer-role', text: AUTHOR.role }),
            ]),
            el('div', { class: 'site-footer-links' }, AUTHOR.links.map(authorLink)),
        ]),
    ]);
}