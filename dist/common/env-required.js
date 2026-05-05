"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.envRequired = envRequired;
function envRequired(name) {
    const value = process.env[name]?.trim();
    if (!value) {
        throw new Error(`Missing "${name}". Set it in Railway → your **Web** service → Variables (exact name, case-sensitive), then redeploy.`);
    }
    return value;
}
//# sourceMappingURL=env-required.js.map