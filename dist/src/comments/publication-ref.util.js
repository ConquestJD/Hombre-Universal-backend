"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isUuidString = isUuidString;
function isUuidString(value) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value.trim());
}
//# sourceMappingURL=publication-ref.util.js.map