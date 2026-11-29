/**
 * Набор SVG-иконок приложения.
 *
 * Иконки собираются только через createElementNS (без innerHTML) и
 * раскрашиваются через CSS-переменные, чтобы попадать под CSP
 * `script-src 'self'` и запрет inline-стилей.
 */

const NS = 'http://www.w3.org/2000/svg';

const ICONS = {
    tree: {
        parts: [
            { t: 'path', class: 'ic-1', d: 'M12 2.3 7.1 8.6h2.6l-3.9 5.3h3.2L5.4 19.3h13.2l-3.6-5.4h3.2l-3.9-5.3h2.6z' },
            { t: 'rect', class: 'ic-1', x: '10.7', y: '19.1', width: '2.6', height: '2.5', rx: '0.6' },
        ],
    },
    cap: {
        parts: [
            { t: 'path', class: 'ic-1', d: 'M12 3 1.6 8.1 12 13.2l10.4-5.1z' },
            { t: 'path', class: 'ic-2', d: 'M6.3 10.9v3.9c0 1.6 2.6 2.9 5.7 2.9s5.7-1.3 5.7-2.9v-3.9L12 13.6z' },
            { t: 'path', class: 'ic-line', d: 'M22.3 8.6v4.6' },
        ],
    },
    board: {
        parts: [
            { t: 'rect', class: 'ic-line', x: '2.6', y: '4', width: '18.8', height: '12.2', rx: '2' },
            { t: 'path', class: 'ic-line', d: 'M12 16.2v3.4' },
            { t: 'path', class: 'ic-line', d: 'M9 19.6h6' },
            { t: 'path', class: 'ic-line', d: 'M6.3 7.4h8.4' },
            { t: 'path', class: 'ic-line', d: 'M6.3 10.8h5.4' },
        ],
    },
    key: {
        parts: [
            { t: 'circle', class: 'ic-line', cx: '8.4', cy: '8.4', r: '3.6' },
            { t: 'circle', class: 'ic-line', cx: '8.4', cy: '8.4', r: '1.4' },
            { t: 'path', class: 'ic-line', d: 'M11 11 19.8 19.8' },
            { t: 'path', class: 'ic-line', d: 'M15.8 18.2l2.4-2.4' },
        ],
    },
    gift: {
        parts: [
            { t: 'rect', class: 'ic-1', x: '3.2', y: '9.8', width: '17.6', height: '10.4', rx: '1.8' },
            { t: 'rect', class: 'ic-1', x: '2.4', y: '6.6', width: '19.2', height: '3.6', rx: '1.2' },
            { t: 'rect', class: 'ic-2', x: '10.7', y: '6.6', width: '2.6', height: '13.6' },
            { t: 'path', class: 'ic-2', d: 'M12 6.6c-1.5 0-3.6-.7-3.6-2.3 0-.9.8-1.6 1.7-1.6C11.4 2.7 12 4.3 12 6.6z' },
            { t: 'path', class: 'ic-2', d: 'M12 6.6c1.5 0 3.6-.7 3.6-2.3 0-.9-.8-1.6-1.7-1.6C12.6 2.7 12 4.3 12 6.6z' },
        ],
    },
    door: {
        parts: [
            { t: 'rect', class: 'ic-1', x: '5', y: '2.4', width: '12.6', height: '19.2', rx: '1.6' },
            { t: 'circle', class: 'ic-2', cx: '14.2', cy: '12', r: '1.3' },
        ],
    },
    dice: {
        parts: [
            { t: 'rect', class: 'ic-line', x: '3.6', y: '3.6', width: '16.8', height: '16.8', rx: '4' },
            { t: 'circle', class: 'ic-pip', cx: '8.4', cy: '8.4', r: '1.5' },
            { t: 'circle', class: 'ic-pip', cx: '15.6', cy: '8.4', r: '1.5' },
            { t: 'circle', class: 'ic-pip', cx: '12', cy: '12', r: '1.5' },
            { t: 'circle', class: 'ic-pip', cx: '8.4', cy: '15.6', r: '1.5' },
            { t: 'circle', class: 'ic-pip', cx: '15.6', cy: '15.6', r: '1.5' },
        ],
    },
    snowflake: {
        parts: [
            { t: 'path', class: 'ic-line', d: 'M12 2v20' },
            { t: 'path', class: 'ic-line', d: 'M3.3 7l17.4 10' },
            { t: 'path', class: 'ic-line', d: 'M20.7 7 3.3 17' },
        ],
    },
    bell: {
        parts: [
            { t: 'path', class: 'ic-1', d: 'M12 2.2c-3.4 0-5.7 2.5-5.7 5.9v3.3L4.6 14.6c-.5.9.1 2 1.1 2h12.6c1 0 1.6-1.1 1.1-2l-1.7-3.2V8.1c0-3.4-2.3-5.9-5.7-5.9z' },
            { t: 'path', class: 'ic-2', d: 'M9.8 18.4a2.3 2.3 0 0 0 4.4 0z' },
        ],
    },
    close: {
        parts: [
            { t: 'path', class: 'ic-line', d: 'M6.5 6.5 17.5 17.5' },
            { t: 'path', class: 'ic-line', d: 'M17.5 6.5 6.5 17.5' },
        ],
    },
    info: {
        parts: [
            { t: 'circle', class: 'ic-line', cx: '12', cy: '12', r: '8.8' },
            { t: 'path', class: 'ic-line', d: 'M12 10.9v5.4' },
            { t: 'circle', class: 'ic-pip', cx: '12', cy: '7.6', r: '1.15' },
        ],
    },
    eye: {
        parts: [
            { t: 'path', class: 'ic-line', d: 'M2.2 12S6 5.5 12 5.5 21.8 12 21.8 12 18 18.5 12 18.5 2.2 12 2.2 12z' },
            { t: 'circle', class: 'ic-line', cx: '12', cy: '12', r: '2.7' },
        ],
    },
    eyeOff: {
        parts: [
            { t: 'path', class: 'ic-line', d: 'M2.2 12S6 5.5 12 5.5 21.8 12 21.8 12 18 18.5 12 18.5 2.2 12 2.2 12z' },
            { t: 'circle', class: 'ic-line', cx: '12', cy: '12', r: '2.7' },
            { t: 'path', class: 'ic-line', d: 'M4.2 4.2 19.8 19.8' },
        ],
    },
    check: {
        parts: [
            { t: 'path', class: 'ic-line', d: 'M4.9 12.7l4.6 4.6L19.1 7.3' },
        ],
    },
    github: {
        parts: [
            { t: 'path', class: 'ic-1', d: 'M12 .5C5.4.5 0 5.9 0 12.6c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 24 12.6C24 5.9 18.6.5 12 .5z' },
        ],
    },
    telegram: {
        parts: [
            { t: 'path', class: 'ic-1', d: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z' },
        ],
    },
    vk: {
        parts: [
            { t: 'path', class: 'ic-1', d: 'M12.785 16.241s.288-.032.436-.194c.136-.148.132-.427.132-.427s-.02-1.304.576-1.496c.588-.19 1.341 1.26 2.14 1.817.605.42 1.064.328 1.064.328l2.137-.03s1.117-.07.587-.953c-.043-.072-.308-.66-1.588-1.87-1.339-1.267-1.16-1.062.453-3.256.983-1.334 1.376-2.148 1.253-2.497-.117-.333-.84-.245-.84-.245l-2.405.015s-.178-.025-.31.055c-.13.079-.212.263-.212.263s-.382 1.03-.89 1.907c-1.073 1.85-1.503 1.948-1.678 1.833-.408-.267-.306-1.074-.306-1.647 0-1.79.267-2.537-.522-2.73-.262-.064-.454-.106-1.123-.113-.858-.009-1.585.003-1.996.207-.274.135-.485.437-.356.454.159.021.52.098.71.362.246.34.237 1.104.237 1.104s.142 2.109-.331 2.37c-.324.18-.77-.187-1.725-1.865-.49-.858-.86-1.806-.86-1.806s-.071-.176-.199-.271c-.154-.115-.37-.151-.37-.151l-2.286.015s-.343.01-.469.161c-.112.135-.009.413-.009.413s1.79 4.232 3.817 6.364c1.858 1.953 3.968 1.824 3.968 1.824h.956z' },
        ],
    },
    arrowLeft: {
        parts: [
            { t: 'path', class: 'ic-line', d: 'M19 12H5' },
            { t: 'path', class: 'ic-line', d: 'M11 6l-6 6 6 6' },
        ],
    },
    arrowRight: {
        parts: [
            { t: 'path', class: 'ic-line', d: 'M5 12h14' },
            { t: 'path', class: 'ic-line', d: 'M13 6l6 6-6 6' },
        ],
    },
};

export function icon(name, className = '') {
    const def = ICONS[name];
    if (!def) {
        return document.createTextNode('');
    }
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', className ? 'ic ' + className : 'ic');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    for (const part of def.parts) {
        const node = document.createElementNS(NS, part.t);
        for (const [key, value] of Object.entries(part)) {
            if (key === 't') {
                continue;
            }
            node.setAttribute(key, String(value));
        }
        svg.append(node);
    }
    return svg;
}
