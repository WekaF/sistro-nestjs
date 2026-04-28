"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ok = ok;
exports.fail = fail;
function ok(data, message) {
    return { success: true, message: message ?? 'OK', data };
}
function fail(message, errors) {
    return { success: false, message, errors: errors ?? null };
}
//# sourceMappingURL=response.helper.js.map