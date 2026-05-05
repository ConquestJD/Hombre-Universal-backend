"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.slugifyTitle = slugifyTitle;
function slugifyTitle(title) {
    const raw = title
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    return raw.length ? raw : 'publicacion';
}
//# sourceMappingURL=slug.util.js.map