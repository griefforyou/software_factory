module.exports = [
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/admin.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Admin",
    ()=>Admin
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$organization$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/organization.mjs [app-route] (ecmascript)");
;
;
;
class Admin extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.organization = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$organization$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Organization"](this._client);
    }
}
Admin.Organization = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$organization$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Organization"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/admin-api-keys.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdminAPIKeys",
    ()=>AdminAPIKeys
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class AdminAPIKeys extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create an organization admin API key
     *
     * @example
     * ```ts
     * const adminAPIKey =
     *   await client.admin.organization.adminAPIKeys.create({
     *     name: 'New Admin Key',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/organization/admin_api_keys', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieve a single organization API key
     *
     * @example
     * ```ts
     * const adminAPIKey =
     *   await client.admin.organization.adminAPIKeys.retrieve(
     *     'key_id',
     *   );
     * ```
     */ retrieve(keyID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/admin_api_keys/${keyID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/admin_api_keys', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Delete an organization admin API key
     *
     * @example
     * ```ts
     * const adminAPIKey =
     *   await client.admin.organization.adminAPIKeys.delete(
     *     'key_id',
     *   );
     * ```
     */ delete(keyID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/admin_api_keys/${keyID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/api-key-settings.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "APIKeySettings",
    ()=>APIKeySettings
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class APIKeySettings extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieve the organization policy for creating new project-attached keys.
     *
     * @example
     * ```ts
     * const organizationAPIKeySettings =
     *   await client.admin.organization.apiKeySettings.retrieve();
     * ```
     */ retrieve(options) {
        return this._client.get('/organization/api_key_settings', Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Update which project-attached keys can be created. Requires organization.read
     * and organization.write. Omitted key types retain their current policy.
     *
     * @example
     * ```ts
     * const organizationAPIKeySettings =
     *   await client.admin.organization.apiKeySettings.update({
     *     creation: {
     *       user_owned_project_keys: { allowed: true },
     *     },
     *   });
     * ```
     */ update(body, options) {
        return this._client.post('/organization/api_key_settings', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/audit-logs.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuditLogs",
    ()=>AuditLogs
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
class AuditLogs extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'actor_emails',
            'actor_ids',
            'after',
            'before',
            'effective_at',
            'event_types',
            'limit',
            'project_ids',
            'resource_ids',
            'tenant_only'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/audit_logs', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/certificates.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Certificates",
    ()=>Certificates
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Certificates extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Upload a certificate to the organization. This does **not** automatically
     * activate the certificate.
     *
     * Organizations can upload up to 50 certificates.
     *
     * @example
     * ```ts
     * const certificate =
     *   await client.admin.organization.certificates.create({
     *     certificate: 'certificate',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/organization/certificates', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    retrieve(certificateID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'include'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/certificates/${certificateID}`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Modify a certificate. Note that only the name can be modified.
     *
     * @example
     * ```ts
     * const certificate =
     *   await client.admin.organization.certificates.update(
     *     'certificate_id',
     *   );
     * ```
     */ update(certificateID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/certificates/${certificateID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/certificates', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Delete a certificate from the organization.
     *
     * The certificate must be inactive for the organization and all projects.
     *
     * @example
     * ```ts
     * const certificate =
     *   await client.admin.organization.certificates.delete(
     *     'certificate_id',
     *   );
     * ```
     */ delete(certificateID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/certificates/${certificateID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Activate certificates at the organization level.
     *
     * You can atomically and idempotently activate up to 10 certificates at a time.
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const certificateActivateResponse of client.admin.organization.certificates.activate(
     *   { certificate_ids: ['cert_abc'] },
     * )) {
     *   // ...
     * }
     * ```
     */ activate(body, options) {
        return this._client.getAPIList('/organization/certificates/activate', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Page"], Promise.resolve(options).then((options)=>({
                body,
                method: 'post',
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deactivate certificates at the organization level.
     *
     * You can atomically and idempotently deactivate up to 10 certificates at a time.
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const certificateDeactivateResponse of client.admin.organization.certificates.deactivate(
     *   { certificate_ids: ['cert_abc'] },
     * )) {
     *   // ...
     * }
     * ```
     */ deactivate(body, options) {
        return this._client.getAPIList('/organization/certificates/deactivate', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Page"], Promise.resolve(options).then((options)=>({
                body,
                method: 'post',
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/data-retention.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DataRetention",
    ()=>DataRetention
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class DataRetention extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieves organization data retention controls.
     *
     * @example
     * ```ts
     * const organizationDataRetention =
     *   await client.admin.organization.dataRetention.retrieve();
     * ```
     */ retrieve(options) {
        return this._client.get('/organization/data_retention', Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates organization data retention controls.
     *
     * @example
     * ```ts
     * const organizationDataRetention =
     *   await client.admin.organization.dataRetention.update({
     *     retention_type: 'zero_data_retention',
     *   });
     * ```
     */ update(body, options) {
        return this._client.post('/organization/data_retention', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/external-keys.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExternalKeys",
    ()=>ExternalKeys
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class ExternalKeys extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Add an external key config for an organization
     *
     * @example
     * ```ts
     * const externalKey =
     *   await client.admin.organization.externalKeys.create({
     *     external_id: 'external_id',
     *     kms_arn: 'kms_arn',
     *     name: 'name',
     *     role_arn: 'arn:aws:iam::123456789012:role/example-role',
     *     type: 'aws',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/organization/external_keys', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieve a stored external key registration for the user's organization.
     *
     * @example
     * ```ts
     * const externalKey =
     *   await client.admin.organization.externalKeys.retrieve(
     *     'external_key_id',
     *   );
     * ```
     */ retrieve(externalKeyID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/external_keys/${externalKeyID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order',
            'purpose'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/external_keys', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Delete an external key config for the user's organization
     *
     * @example
     * ```ts
     * const externalKey =
     *   await client.admin.organization.externalKeys.delete(
     *     'external_key_id',
     *   );
     * ```
     */ delete(externalKeyID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/external_keys/${externalKeyID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Validate an external key config for the user's organization
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.externalKeys.validate(
     *     'external_key_id',
     *   );
     * ```
     */ validate(externalKeyID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/external_keys/${externalKeyID}/validate`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/external-storage.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExternalStorage",
    ()=>ExternalStorage
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class ExternalStorage extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    create(body, options) {
        return this._client.post('/organization/external_storage', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get one customer-managed external storage configuration.
     *
     * @example
     * ```ts
     * const externalStorageConfiguration =
     *   await client.admin.organization.externalStorage.retrieve(
     *     'extstorage_123',
     *   );
     * ```
     */ retrieve(externalStorageID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/external_storage/${externalStorageID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order',
            'project_id'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/external_storage', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Disconnect a customer-managed external storage configuration. Removing the
     * project's last configuration restores organization-default retention if
     * customer-managed retention was active. Repeating a deletion also completes any
     * interrupted retention update. Cloud storage is unchanged.
     *
     * @example
     * ```ts
     * const externalStorageDeleted =
     *   await client.admin.organization.externalStorage.delete(
     *     'extstorage_123',
     *   );
     * ```
     */ delete(externalStorageID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/external_storage/${externalStorageID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Validate one customer-managed external storage configuration.
     *
     * @example
     * ```ts
     * const externalStorageConfiguration =
     *   await client.admin.organization.externalStorage.validate(
     *     'extstorage_123',
     *   );
     * ```
     */ validate(externalStorageID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/external_storage/${externalStorageID}/validate`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/groups/groups.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Groups",
    ()=>Groups
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$groups$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/groups/roles.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$groups$2f$users$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/groups/users.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
class Groups extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.users = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$groups$2f$users$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Users"](this._client);
        this.roles = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$groups$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"](this._client);
    }
    /**
     * Creates a new group in the organization.
     *
     * @example
     * ```ts
     * const group = await client.admin.organization.groups.create(
     *   { name: 'x' },
     * );
     * ```
     */ create(body, options) {
        return this._client.post('/organization/groups', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a group.
     *
     * @example
     * ```ts
     * const group =
     *   await client.admin.organization.groups.retrieve(
     *     'group_id',
     *   );
     * ```
     */ retrieve(groupID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${groupID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates a group's information.
     *
     * @example
     * ```ts
     * const group = await client.admin.organization.groups.update(
     *   'group_id',
     *   { name: 'x' },
     * );
     * ```
     */ update(groupID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${groupID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/groups', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes a group from the organization.
     *
     * @example
     * ```ts
     * const group = await client.admin.organization.groups.delete(
     *   'group_id',
     * );
     * ```
     */ delete(groupID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${groupID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
Groups.Users = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$groups$2f$users$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Users"];
Groups.Roles = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$groups$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/groups/roles.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Roles",
    ()=>Roles
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Roles extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Assigns an organization role to a group within the organization.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.groups.roles.create(
     *     'group_id',
     *     { role_id: 'role_id' },
     *   );
     * ```
     */ create(groupID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${groupID}/roles`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves an organization role assigned to a group.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.groups.roles.retrieve(
     *     'role_id',
     *     { group_id: 'group_id' },
     *   );
     * ```
     */ retrieve(roleID, params, options) {
        const { group_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${group_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(groupID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${groupID}/roles`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Unassigns an organization role from a group within the organization.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.groups.roles.delete(
     *     'role_id',
     *     { group_id: 'group_id' },
     *   );
     * ```
     */ delete(roleID, params, options) {
        const { group_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${group_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/groups/users.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Users",
    ()=>Users
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Users extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Adds a user to a group.
     *
     * @example
     * ```ts
     * const user =
     *   await client.admin.organization.groups.users.create(
     *     'group_id',
     *     { user_id: 'user_id' },
     *   );
     * ```
     */ create(groupID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${groupID}/users`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a user in a group.
     *
     * @example
     * ```ts
     * const user =
     *   await client.admin.organization.groups.users.retrieve(
     *     'user_id',
     *     { group_id: 'group_id' },
     *   );
     * ```
     */ retrieve(userID, params, options) {
        const { group_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${group_id}/users/${userID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(groupID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${groupID}/users`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Removes a user from a group.
     *
     * @example
     * ```ts
     * const user =
     *   await client.admin.organization.groups.users.delete(
     *     'user_id',
     *     { group_id: 'group_id' },
     *   );
     * ```
     */ delete(userID, params, options) {
        const { group_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/groups/${group_id}/users/${userID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/health/alert-rules.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlertRules",
    ()=>AlertRules
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class AlertRules extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create an organization-owned health alert rule.
     *
     * @example
     * ```ts
     * const healthAlertRule =
     *   await client.admin.organization.health.alertRules.create({
     *     condition: {
     *       threshold: 0,
     *       window_seconds: 300,
     *       type: 'error_rate',
     *     },
     *     name: 'x',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/organization/health/alert_rules', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieve the current configuration of an organization-owned health alert rule.
     *
     * @example
     * ```ts
     * const healthAlertRule =
     *   await client.admin.organization.health.alertRules.retrieve(
     *     'alertrule_ecc2efdd09bd231a9ad9bd2aada37aa7',
     *   );
     * ```
     */ retrieve(alertRuleID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/health/alert_rules/${alertRuleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Update an organization-owned health alert rule using its current version.
     * Omitted fields are preserved.
     *
     * @example
     * ```ts
     * const healthAlertRule =
     *   await client.admin.organization.health.alertRules.update(
     *     'alertrule_ecc2efdd09bd231a9ad9bd2aada37aa7',
     *     { expected_version: 1 },
     *   );
     * ```
     */ update(alertRuleID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/health/alert_rules/${alertRuleID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'enabled',
            'limit',
            'page',
            'type'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/health/alert_rules', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TokenPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Delete an organization-owned health alert rule using its current version.
     *
     * @example
     * ```ts
     * const deletedHealthAlertRule =
     *   await client.admin.organization.health.alertRules.delete(
     *     'alertrule_ecc2efdd09bd231a9ad9bd2aada37aa7',
     *     { expected_version: 1 },
     *   );
     * ```
     */ delete(alertRuleID, query, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/health/alert_rules/${alertRuleID}`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/health/alerts.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Alerts",
    ()=>Alerts
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class Alerts extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieve an immutable trigger or recovery snapshot, retained for 30 days.
     *
     * @example
     * ```ts
     * const healthAlert =
     *   await client.admin.organization.health.alerts.retrieve(
     *     'alert_id',
     *   );
     * ```
     */ retrieve(alertID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/health/alerts/${alertID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/health/health.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Health",
    ()=>Health
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$health$2f$alert$2d$rules$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/health/alert-rules.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$health$2f$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/health/alerts.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Health extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.alerts = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$health$2f$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Alerts"](this._client);
        this.alertRules = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$health$2f$alert$2d$rules$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AlertRules"](this._client);
    }
}
Health.Alerts = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$health$2f$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Alerts"];
Health.AlertRules = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$health$2f$alert$2d$rules$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AlertRules"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/invites.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Invites",
    ()=>Invites
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Invites extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create an invite for a user to the organization. The invite must be accepted by
     * the user before they have access to the organization.
     *
     * Admin API keys currently cannot create invites with `role=owner`, even if the
     * key has all permissions and was created by an organization owner. To invite an
     * organization owner, use the
     * [Members page](https://platform.openai.com/settings/organization/team) while
     * signed in as an organization owner.
     *
     * @example
     * ```ts
     * const invite =
     *   await client.admin.organization.invites.create({
     *     email: 'email',
     *     role: 'reader',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/organization/invites', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves an invite.
     *
     * @example
     * ```ts
     * const invite =
     *   await client.admin.organization.invites.retrieve(
     *     'invite_id',
     *   );
     * ```
     */ retrieve(inviteID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/invites/${inviteID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/invites', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Delete an invite. If the invite has already been accepted, it cannot be deleted.
     *
     * @example
     * ```ts
     * const invite =
     *   await client.admin.organization.invites.delete(
     *     'invite_id',
     *   );
     * ```
     */ delete(inviteID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/invites/${inviteID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/organization.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Organization",
    ()=>Organization
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$admin$2d$api$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/admin-api-keys.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$api$2d$key$2d$settings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/api-key-settings.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$audit$2d$logs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/audit-logs.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$certificates$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/certificates.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$data$2d$retention$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/data-retention.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$external$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/external-keys.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$external$2d$storage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/external-storage.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$invites$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/invites.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/roles.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$service$2d$tier$2d$settings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/service-tier-settings.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$spend$2d$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/spend-alerts.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$spend$2d$limit$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/spend-limit.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$text$2d$watermarking$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/text-watermarking.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$usage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/usage.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$groups$2f$groups$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/groups/groups.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$health$2f$health$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/health/health.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$projects$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/projects.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$users$2f$users$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/users/users.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$webhooks$2f$webhooks$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/webhooks/webhooks.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$workload$2d$identity$2d$providers$2f$workload$2d$identity$2d$providers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/workload-identity-providers/workload-identity-providers.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
class Organization extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.auditLogs = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$audit$2d$logs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditLogs"](this._client);
        this.adminAPIKeys = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$admin$2d$api$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AdminAPIKeys"](this._client);
        this.usage = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$usage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Usage"](this._client);
        this.invites = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$invites$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Invites"](this._client);
        this.users = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$users$2f$users$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Users"](this._client);
        this.groups = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$groups$2f$groups$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Groups"](this._client);
        this.roles = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"](this._client);
        this.dataRetention = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$data$2d$retention$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DataRetention"](this._client);
        this.externalKeys = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$external$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExternalKeys"](this._client);
        this.workloadIdentityProviders = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$workload$2d$identity$2d$providers$2f$workload$2d$identity$2d$providers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["WorkloadIdentityProviders"](this._client);
        this.externalStorage = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$external$2d$storage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExternalStorage"](this._client);
        this.spendLimit = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$spend$2d$limit$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SpendLimit"](this._client);
        this.spendAlerts = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$spend$2d$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SpendAlerts"](this._client);
        this.certificates = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$certificates$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Certificates"](this._client);
        this.projects = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$projects$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Projects"](this._client);
        this.health = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$health$2f$health$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Health"](this._client);
        this.serviceTierSettings = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$service$2d$tier$2d$settings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ServiceTierSettings"](this._client);
        this.apiKeySettings = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$api$2d$key$2d$settings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIKeySettings"](this._client);
        this.textWatermarking = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$text$2d$watermarking$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TextWatermarking"](this._client);
        this.webhooks = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$webhooks$2f$webhooks$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Webhooks"](this._client);
    }
    /**
     * Retrieve the organization bound to the Admin API key. Requires
     * organization.read.
     *
     * @example
     * ```ts
     * const organizationProfile =
     *   await client.admin.organization.retrieve();
     * ```
     */ retrieve(options) {
        return this._client.get('/organization', Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Update the organization bound to the Admin API key. Requires organization.write.
     *
     * @example
     * ```ts
     * const organizationProfile =
     *   await client.admin.organization.update({ title: 'x' });
     * ```
     */ update(body, options) {
        return this._client.post('/organization', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
Organization.AuditLogs = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$audit$2d$logs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditLogs"];
Organization.AdminAPIKeys = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$admin$2d$api$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AdminAPIKeys"];
Organization.Usage = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$usage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Usage"];
Organization.Invites = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$invites$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Invites"];
Organization.Users = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$users$2f$users$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Users"];
Organization.Groups = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$groups$2f$groups$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Groups"];
Organization.Roles = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"];
Organization.DataRetention = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$data$2d$retention$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DataRetention"];
Organization.ExternalKeys = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$external$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExternalKeys"];
Organization.WorkloadIdentityProviders = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$workload$2d$identity$2d$providers$2f$workload$2d$identity$2d$providers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["WorkloadIdentityProviders"];
Organization.ExternalStorage = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$external$2d$storage$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExternalStorage"];
Organization.SpendLimit = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$spend$2d$limit$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SpendLimit"];
Organization.SpendAlerts = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$spend$2d$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SpendAlerts"];
Organization.Certificates = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$certificates$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Certificates"];
Organization.Projects = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$projects$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Projects"];
Organization.Health = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$health$2f$health$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Health"];
Organization.ServiceTierSettings = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$service$2d$tier$2d$settings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ServiceTierSettings"];
Organization.APIKeySettings = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$api$2d$key$2d$settings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIKeySettings"];
Organization.TextWatermarking = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$text$2d$watermarking$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TextWatermarking"];
Organization.Webhooks = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$webhooks$2f$webhooks$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Webhooks"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/api-keys.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "APIKeys",
    ()=>APIKeys
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class APIKeys extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieves an API key's current retained metadata in the project.
     *
     * Set `include_disabled=true` to retrieve disabled or revoked keys, or active keys
     * whose owners have lost project access. Revoked keys return `status: "inactive"`.
     * Without this option, existing not-found responses are preserved. Keys whose
     * owner or redacted value is no longer retained return `404` even when
     * `include_disabled=true`.
     *
     * @example
     * ```ts
     * const projectAPIKey =
     *   await client.admin.organization.projects.apiKeys.retrieve(
     *     'api_key_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ retrieve(apiKeyID, params, options) {
        const { project_id, ...query } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/api_keys/${apiKeyID}`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates the scopes, expiration, or monthly hard spend limit of an existing
     * project API key, including keys owned by service accounts. Requires permission
     * to write project API keys.
     *
     * Provide at least one of `scopes`, `expires_in_seconds`, or `spend_limit`.
     * Omitted fields stay unchanged. Set `spend_limit` to `null` to remove the limit.
     *
     * `scopes` replaces the key's scope restrictions using the same scope identifiers
     * as the dashboard. An empty array means All permissions, subject to the owner's
     * effective access; it does not mean no access. Use `["api.all.read"]` for
     * read-only access or specific scopes such as `["api.files.read"]` for restricted
     * access. This does not change user or service-account roles or grant admin
     * permissions. Scope changes follow the same authentication-cache propagation as
     * dashboard edits.
     *
     * Provide `expires_in_seconds` to set the expiration relative to this request. The
     * value must satisfy the organization's and project's expiry policies. Expired
     * keys cannot be updated. Retrying resets the expiration relative to the new
     * request. The response contains only the redacted key, not its secret.
     *
     * @example
     * ```ts
     * const projectAPIKey =
     *   await client.admin.organization.projects.apiKeys.update(
     *     'api_key_id',
     *     {
     *       project_id: 'project_id',
     *       scopes: ['api.all.read'],
     *     },
     *   );
     * ```
     */ update(apiKeyID, params, options) {
        const { project_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/api_keys/${apiKeyID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(projectID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'owner_project_access',
            'status'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/api_keys`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes an API key from the project, including keys owned by service accounts.
     *
     * Requires permission to write project API keys. Deleting a service-account key
     * does not delete the service account or its other keys.
     *
     * Returns confirmation of the key deletion.
     *
     * @example
     * ```ts
     * const apiKey =
     *   await client.admin.organization.projects.apiKeys.delete(
     *     'api_key_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ delete(apiKeyID, params, options) {
        const { project_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/api_keys/${apiKeyID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/certificates.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Certificates",
    ()=>Certificates
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Certificates extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    list(projectID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/certificates`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Activate certificates at the project level.
     *
     * You can atomically and idempotently activate up to 10 certificates at a time.
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const certificateActivateResponse of client.admin.organization.projects.certificates.activate(
     *   'project_id',
     *   { certificate_ids: ['cert_abc'] },
     * )) {
     *   // ...
     * }
     * ```
     */ activate(projectID, body, options) {
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/certificates/activate`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Page"], Promise.resolve(options).then((options)=>({
                body,
                method: 'post',
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deactivate certificates at the project level. You can atomically and
     * idempotently deactivate up to 10 certificates at a time.
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const certificateDeactivateResponse of client.admin.organization.projects.certificates.deactivate(
     *   'project_id',
     *   { certificate_ids: ['cert_abc'] },
     * )) {
     *   // ...
     * }
     * ```
     */ deactivate(projectID, body, options) {
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/certificates/deactivate`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Page"], Promise.resolve(options).then((options)=>({
                body,
                method: 'post',
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/data-retention.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DataRetention",
    ()=>DataRetention
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class DataRetention extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieves project data retention controls.
     *
     * @example
     * ```ts
     * const projectDataRetention =
     *   await client.admin.organization.projects.dataRetention.retrieve(
     *     'project_id',
     *   );
     * ```
     */ retrieve(projectID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/data_retention`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates project data retention controls.
     *
     * @example
     * ```ts
     * const projectDataRetention =
     *   await client.admin.organization.projects.dataRetention.update(
     *     'project_id',
     *     { retention_type: 'organization_default' },
     *   );
     * ```
     */ update(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/data_retention`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/groups/groups.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Groups",
    ()=>Groups
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$groups$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/groups/roles.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class Groups extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.roles = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$groups$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"](this._client);
    }
    /**
     * Grants a group access to a project.
     *
     * @example
     * ```ts
     * const projectGroup =
     *   await client.admin.organization.projects.groups.create(
     *     'project_id',
     *     { group_id: 'group_id', role: 'role' },
     *   );
     * ```
     */ create(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/groups`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a project's group.
     *
     * @example
     * ```ts
     * const projectGroup =
     *   await client.admin.organization.projects.groups.retrieve(
     *     'group_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ retrieve(groupID, params, options) {
        const { project_id, ...query } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/groups/${groupID}`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(projectID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/groups`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Revokes a group's access to a project.
     *
     * @example
     * ```ts
     * const group =
     *   await client.admin.organization.projects.groups.delete(
     *     'group_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ delete(groupID, params, options) {
        const { project_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/groups/${groupID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
Groups.Roles = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$groups$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/groups/roles.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Roles",
    ()=>Roles
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Roles extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Assigns a project role to a group within a project.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.projects.groups.roles.create(
     *     'group_id',
     *     { project_id: 'project_id', role_id: 'role_id' },
     *   );
     * ```
     */ create(groupID, params, options) {
        const { project_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/groups/${groupID}/roles`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a project role assigned to a group.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.projects.groups.roles.retrieve(
     *     'role_id',
     *     { project_id: 'project_id', group_id: 'group_id' },
     *   );
     * ```
     */ retrieve(roleID, params, options) {
        const { project_id, group_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/groups/${group_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Lists the project roles assigned to a group within a project.
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const roleListResponse of client.admin.organization.projects.groups.roles.list(
     *   'group_id',
     *   { project_id: 'project_id' },
     * )) {
     *   // ...
     * }
     * ```
     */ list(groupID, params, options) {
        const { project_id, ...query } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/groups/${groupID}/roles`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Unassigns a project role from a group within a project.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.projects.groups.roles.delete(
     *     'role_id',
     *     { project_id: 'project_id', group_id: 'group_id' },
     *   );
     * ```
     */ delete(roleID, params, options) {
        const { project_id, group_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/groups/${group_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/health/alert-rules.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlertRules",
    ()=>AlertRules
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class AlertRules extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create a project-owned health alert rule. Project filters are bound to the URL
     * project.
     *
     * @example
     * ```ts
     * const healthAlertRule =
     *   await client.admin.organization.projects.health.alertRules.create(
     *     'x',
     *     {
     *       condition: {
     *         threshold: 0,
     *         window_seconds: 300,
     *         type: 'error_rate',
     *       },
     *       name: 'x',
     *     },
     *   );
     * ```
     */ create(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/health/alert_rules`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieve the current configuration of a health alert rule owned by this project.
     *
     * @example
     * ```ts
     * const healthAlertRule =
     *   await client.admin.organization.projects.health.alertRules.retrieve(
     *     'alertrule_ecc2efdd09bd231a9ad9bd2aada37aa7',
     *     { project_id: 'x' },
     *   );
     * ```
     */ retrieve(alertRuleID, params, options) {
        const { project_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/health/alert_rules/${alertRuleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Update a project-owned health alert rule using its current version. Omitted
     * fields are preserved.
     *
     * @example
     * ```ts
     * const healthAlertRule =
     *   await client.admin.organization.projects.health.alertRules.update(
     *     'alertrule_ecc2efdd09bd231a9ad9bd2aada37aa7',
     *     { project_id: 'x', expected_version: 1 },
     *   );
     * ```
     */ update(alertRuleID, params, options) {
        const { project_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/health/alert_rules/${alertRuleID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(projectID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'enabled',
            'limit',
            'page',
            'type'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/health/alert_rules`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TokenPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Delete a project-owned health alert rule using its current version.
     *
     * @example
     * ```ts
     * const deletedHealthAlertRule =
     *   await client.admin.organization.projects.health.alertRules.delete(
     *     'alertrule_ecc2efdd09bd231a9ad9bd2aada37aa7',
     *     { project_id: 'x', expected_version: 1 },
     *   );
     * ```
     */ delete(alertRuleID, params, options) {
        const { project_id, expected_version } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/health/alert_rules/${alertRuleID}`, Promise.resolve(options).then((options)=>({
                query: {
                    expected_version
                },
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/health/alerts.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Alerts",
    ()=>Alerts
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class Alerts extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieve a retained notification owned by this project using an organization
     * Admin API key.
     *
     * @example
     * ```ts
     * const healthAlert =
     *   await client.admin.organization.projects.health.alerts.retrieve(
     *     'alert_id',
     *     { project_id: 'x' },
     *   );
     * ```
     */ retrieve(alertID, params, options) {
        const { project_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/health/alerts/${alertID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/health/health.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Health",
    ()=>Health
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$health$2f$alert$2d$rules$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/health/alert-rules.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$health$2f$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/health/alerts.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Health extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.alerts = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$health$2f$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Alerts"](this._client);
        this.alertRules = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$health$2f$alert$2d$rules$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AlertRules"](this._client);
    }
}
Health.Alerts = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$health$2f$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Alerts"];
Health.AlertRules = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$health$2f$alert$2d$rules$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AlertRules"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/hosted-tool-permissions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HostedToolPermissions",
    ()=>HostedToolPermissions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class HostedToolPermissions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Returns hosted tool permissions for a project.
     *
     * @example
     * ```ts
     * const projectHostedToolPermissions =
     *   await client.admin.organization.projects.hostedToolPermissions.retrieve(
     *     'project_id',
     *   );
     * ```
     */ retrieve(projectID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/hosted_tool_permissions`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates hosted tool permissions for a project.
     *
     * @example
     * ```ts
     * const projectHostedToolPermissions =
     *   await client.admin.organization.projects.hostedToolPermissions.update(
     *     'project_id',
     *   );
     * ```
     */ update(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/hosted_tool_permissions`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/model-permissions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ModelPermissions",
    ()=>ModelPermissions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class ModelPermissions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Returns model permissions for a project.
     *
     * @example
     * ```ts
     * const projectModelPermissions =
     *   await client.admin.organization.projects.modelPermissions.retrieve(
     *     'project_id',
     *   );
     * ```
     */ retrieve(projectID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/model_permissions`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates model permissions for a project.
     *
     * @example
     * ```ts
     * const projectModelPermissions =
     *   await client.admin.organization.projects.modelPermissions.update(
     *     'project_id',
     *     { mode: 'allow_list', model_ids: ['string'] },
     *   );
     * ```
     */ update(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/model_permissions`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes model permissions for a project.
     *
     * @example
     * ```ts
     * const projectModelPermissionsDeleted =
     *   await client.admin.organization.projects.modelPermissions.delete(
     *     'project_id',
     *   );
     * ```
     */ delete(projectID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/model_permissions`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/projects.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Projects",
    ()=>Projects
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$api$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/api-keys.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$certificates$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/certificates.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$data$2d$retention$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/data-retention.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$hosted$2d$tool$2d$permissions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/hosted-tool-permissions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$model$2d$permissions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/model-permissions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$rate$2d$limits$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/rate-limits.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/roles.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$service$2d$tier$2d$settings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/service-tier-settings.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$spend$2d$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/spend-alerts.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$spend$2d$limit$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/spend-limit.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$text$2d$watermarking$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/text-watermarking.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$groups$2f$groups$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/groups/groups.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$health$2f$health$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/health/health.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$service$2d$accounts$2f$service$2d$accounts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/service-accounts/service-accounts.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$users$2f$users$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/users/users.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
class Projects extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.users = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$users$2f$users$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Users"](this._client);
        this.serviceAccounts = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$service$2d$accounts$2f$service$2d$accounts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ServiceAccounts"](this._client);
        this.apiKeys = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$api$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIKeys"](this._client);
        this.rateLimits = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$rate$2d$limits$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["RateLimits"](this._client);
        this.modelPermissions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$model$2d$permissions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ModelPermissions"](this._client);
        this.serviceTierSettings = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$service$2d$tier$2d$settings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ServiceTierSettings"](this._client);
        this.hostedToolPermissions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$hosted$2d$tool$2d$permissions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["HostedToolPermissions"](this._client);
        this.groups = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$groups$2f$groups$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Groups"](this._client);
        this.roles = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"](this._client);
        this.dataRetention = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$data$2d$retention$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DataRetention"](this._client);
        this.spendLimit = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$spend$2d$limit$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SpendLimit"](this._client);
        this.spendAlerts = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$spend$2d$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SpendAlerts"](this._client);
        this.certificates = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$certificates$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Certificates"](this._client);
        this.health = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$health$2f$health$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Health"](this._client);
        this.textWatermarking = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$text$2d$watermarking$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TextWatermarking"](this._client);
    }
    /**
     * Create a new project in the organization. Projects can be created and archived,
     * but cannot be deleted.
     *
     * @example
     * ```ts
     * const project =
     *   await client.admin.organization.projects.create({
     *     name: 'name',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/organization/projects', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a project.
     *
     * @example
     * ```ts
     * const project =
     *   await client.admin.organization.projects.retrieve(
     *     'project_id',
     *   );
     * ```
     */ retrieve(projectID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Modifies a project in the organization.
     *
     * @example
     * ```ts
     * const project =
     *   await client.admin.organization.projects.update(
     *     'project_id',
     *   );
     * ```
     */ update(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'include_archived',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/projects', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Archives a project in the organization. Archived projects cannot be used or
     * updated.
     *
     * @example
     * ```ts
     * const project =
     *   await client.admin.organization.projects.archive(
     *     'project_id',
     *   );
     * ```
     */ archive(projectID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/archive`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
Projects.Users = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$users$2f$users$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Users"];
Projects.ServiceAccounts = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$service$2d$accounts$2f$service$2d$accounts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ServiceAccounts"];
Projects.APIKeys = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$api$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIKeys"];
Projects.RateLimits = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$rate$2d$limits$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["RateLimits"];
Projects.ModelPermissions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$model$2d$permissions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ModelPermissions"];
Projects.ServiceTierSettings = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$service$2d$tier$2d$settings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ServiceTierSettings"];
Projects.HostedToolPermissions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$hosted$2d$tool$2d$permissions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["HostedToolPermissions"];
Projects.Groups = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$groups$2f$groups$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Groups"];
Projects.Roles = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"];
Projects.DataRetention = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$data$2d$retention$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DataRetention"];
Projects.SpendLimit = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$spend$2d$limit$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SpendLimit"];
Projects.SpendAlerts = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$spend$2d$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SpendAlerts"];
Projects.Certificates = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$certificates$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Certificates"];
Projects.Health = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$health$2f$health$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Health"];
Projects.TextWatermarking = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$text$2d$watermarking$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TextWatermarking"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/rate-limits.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RateLimits",
    ()=>RateLimits
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class RateLimits extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    listRateLimits(projectID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'before',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/rate_limits`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates a project rate limit.
     *
     * @example
     * ```ts
     * const projectRateLimit =
     *   await client.admin.organization.projects.rateLimits.updateRateLimit(
     *     'rate_limit_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ updateRateLimit(rateLimitID, params, options) {
        const { project_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/rate_limits/${rateLimitID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/roles.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Roles",
    ()=>Roles
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Roles extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Creates a custom role for a project.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.projects.roles.create(
     *     'project_id',
     *     { permissions: ['string'], role_name: 'role_name' },
     *   );
     * ```
     */ create(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${projectID}/roles`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a project role.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.projects.roles.retrieve(
     *     'role_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ retrieve(roleID, params, options) {
        const { project_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates an existing project role.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.projects.roles.update(
     *     'role_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ update(roleID, params, options) {
        const { project_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(projectID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${projectID}/roles`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes a custom role from a project.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.projects.roles.delete(
     *     'role_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ delete(roleID, params, options) {
        const { project_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/service-accounts/api-keys.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "APIKeys",
    ()=>APIKeys
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class APIKeys extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Creates an API key for a service account in the project.
     *
     * @example
     * ```ts
     * const apiKey =
     *   await client.admin.organization.projects.serviceAccounts.apiKeys.create(
     *     'service_account_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ create(serviceAccountID, params, options) {
        const { project_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/service_accounts/${serviceAccountID}/api_keys`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/service-accounts/service-accounts.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ServiceAccounts",
    ()=>ServiceAccounts
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$service$2d$accounts$2f$api$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/service-accounts/api-keys.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class ServiceAccounts extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.apiKeys = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$service$2d$accounts$2f$api$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIKeys"](this._client);
    }
    /**
     * Creates a new service account in the project. By default, this also returns an
     * unredacted API key for the service account.
     *
     * @example
     * ```ts
     * const serviceAccount =
     *   await client.admin.organization.projects.serviceAccounts.create(
     *     'project_id',
     *     { name: 'name' },
     *   );
     * ```
     */ create(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/service_accounts`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a service account in the project.
     *
     * @example
     * ```ts
     * const projectServiceAccount =
     *   await client.admin.organization.projects.serviceAccounts.retrieve(
     *     'service_account_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ retrieve(serviceAccountID, params, options) {
        const { project_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/service_accounts/${serviceAccountID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates a service account in the project.
     *
     * @example
     * ```ts
     * const projectServiceAccount =
     *   await client.admin.organization.projects.serviceAccounts.update(
     *     'service_account_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ update(serviceAccountID, params, options) {
        const { project_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/service_accounts/${serviceAccountID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(projectID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/service_accounts`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes a service account from the project.
     *
     * Returns confirmation of service account deletion, or an error if the project is
     * archived (archived projects have no service accounts).
     *
     * @example
     * ```ts
     * const serviceAccount =
     *   await client.admin.organization.projects.serviceAccounts.delete(
     *     'service_account_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ delete(serviceAccountID, params, options) {
        const { project_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/service_accounts/${serviceAccountID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
ServiceAccounts.APIKeys = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$service$2d$accounts$2f$api$2d$keys$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIKeys"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/service-tier-settings.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ServiceTierSettings",
    ()=>ServiceTierSettings
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class ServiceTierSettings extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieve the configured default and enabled service tiers for a project.
     *
     * @example
     * ```ts
     * const projectServiceTierSettings =
     *   await client.admin.organization.projects.serviceTierSettings.retrieve(
     *     'project_id',
     *   );
     * ```
     */ retrieve(projectID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/service_tier_settings`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Update the default or enabled service tiers atomically. Supply at least one
     * field. Omitted fields keep their current values.
     *
     * @example
     * ```ts
     * const projectServiceTierSettings =
     *   await client.admin.organization.projects.serviceTierSettings.update(
     *     'project_id',
     *     { default: 'standard' },
     *   );
     * ```
     */ update(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/service_tier_settings`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/spend-alerts.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SpendAlerts",
    ()=>SpendAlerts
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class SpendAlerts extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Creates a project spend alert.
     *
     * @example
     * ```ts
     * const projectSpendAlert =
     *   await client.admin.organization.projects.spendAlerts.create(
     *     'project_id',
     *     {
     *       currency: 'USD',
     *       interval: 'month',
     *       notification_channel: {
     *         recipients: ['string'],
     *         type: 'email',
     *       },
     *       threshold_amount: 0,
     *     },
     *   );
     * ```
     */ create(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/spend_alerts`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a project spend alert.
     *
     * @example
     * ```ts
     * const projectSpendAlert =
     *   await client.admin.organization.projects.spendAlerts.retrieve(
     *     'alert_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ retrieve(alertID, params, options) {
        const { project_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/spend_alerts/${alertID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates a project spend alert.
     *
     * @example
     * ```ts
     * const projectSpendAlert =
     *   await client.admin.organization.projects.spendAlerts.update(
     *     'alert_id',
     *     {
     *       project_id: 'project_id',
     *       currency: 'USD',
     *       interval: 'month',
     *       notification_channel: {
     *         recipients: ['string'],
     *         type: 'email',
     *       },
     *       threshold_amount: 0,
     *     },
     *   );
     * ```
     */ update(alertID, params, options) {
        const { project_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/spend_alerts/${alertID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(projectID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'before',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/spend_alerts`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes a project spend alert.
     *
     * @example
     * ```ts
     * const projectSpendAlertDeleted =
     *   await client.admin.organization.projects.spendAlerts.delete(
     *     'alert_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ delete(alertID, params, options) {
        const { project_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/spend_alerts/${alertID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/spend-limit.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SpendLimit",
    ()=>SpendLimit
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class SpendLimit extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Get a project's hard spend limit.
     *
     * @example
     * ```ts
     * const projectSpendLimit =
     *   await client.admin.organization.projects.spendLimit.retrieve(
     *     'proj_123',
     *   );
     * ```
     */ retrieve(projectID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/spend_limit`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Create or replace a project's hard spend limit.
     *
     * @example
     * ```ts
     * const projectSpendLimit =
     *   await client.admin.organization.projects.spendLimit.update(
     *     'proj_123',
     *     {
     *       currency: 'USD',
     *       interval: 'month',
     *       threshold_amount: 1,
     *     },
     *   );
     * ```
     */ update(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/spend_limit`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Delete a project's hard spend limit.
     *
     * @example
     * ```ts
     * const projectSpendLimitDeleted =
     *   await client.admin.organization.projects.spendLimit.delete(
     *     'proj_123',
     *   );
     * ```
     */ delete(projectID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/spend_limit`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/text-watermarking.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TextWatermarking",
    ()=>TextWatermarking
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class TextWatermarking extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Get a project's effective text watermarking model selection. If the project
     * cannot see all selected fine-tuned models, the read fails with HTTP 409 and
     * `error.code` set to `text_watermarking_selection_incomplete`. Restore access to
     * read the full list. The saved selection stays intact. Available only to
     * organizations enabled for text watermarking. Otherwise, returns HTTP 403 with
     * code text_watermarking_unavailable, even with a valid Admin API key.
     *
     * @example
     * ```ts
     * const projectTextWatermarking =
     *   await client.admin.organization.projects.textWatermarking.retrieve(
     *     'proj_123',
     *   );
     * ```
     */ retrieve(projectID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/text_watermarking`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Replace a project's text watermarking selection or restore the organization
     * default. The bare model ID covers every `service_tier` except `ultrafast`,
     * including `default`, `flex`, `fast`, and `priority`. For `auto`, the resolved
     * tier determines the selection. To enable both regular and ultrafast requests
     * where supported, send
     * `{"enabled_model_ids": ["gpt-6.2-sol", "gpt-6.2-sol (ultrafast)"]}`. Use the
     * suffix only in watermarking settings. Keep the bare model ID in generation
     * requests. An empty object reads the current settings without changing them. If
     * the project cannot see all selected fine-tuned models, the read fails with HTTP
     * 409 and `error.code` set to `text_watermarking_selection_incomplete`. Restore
     * access to read the full list. The saved selection stays intact. A concurrent
     * write can also return HTTP 409 with a null error code. In that case, read the
     * latest settings and retry. Available only to organizations enabled for text
     * watermarking. Otherwise, returns HTTP 403 with code
     * text_watermarking_unavailable, even with a valid Admin API key.
     *
     * @example
     * ```ts
     * const projectTextWatermarking =
     *   await client.admin.organization.projects.textWatermarking.update(
     *     'proj_123',
     *     {
     *       enabled_model_ids: ['model-id'],
     *       source: 'project_override',
     *     },
     *   );
     * ```
     */ update(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/text_watermarking`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/users/roles.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Roles",
    ()=>Roles
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Roles extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Assigns a project role to a user within a project.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.projects.users.roles.create(
     *     'user_id',
     *     { project_id: 'project_id', role_id: 'role_id' },
     *   );
     * ```
     */ create(userID, params, options) {
        const { project_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/users/${userID}/roles`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a project role assigned to a user.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.projects.users.roles.retrieve(
     *     'role_id',
     *     { project_id: 'project_id', user_id: 'user_id' },
     *   );
     * ```
     */ retrieve(roleID, params, options) {
        const { project_id, user_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/users/${user_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Lists the project roles assigned to a user within a project.
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const roleListResponse of client.admin.organization.projects.users.roles.list(
     *   'user_id',
     *   { project_id: 'project_id' },
     * )) {
     *   // ...
     * }
     * ```
     */ list(userID, params, options) {
        const { project_id, ...query } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/users/${userID}/roles`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Unassigns a project role from a user within a project.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.projects.users.roles.delete(
     *     'role_id',
     *     { project_id: 'project_id', user_id: 'user_id' },
     *   );
     * ```
     */ delete(roleID, params, options) {
        const { project_id, user_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/projects/${project_id}/users/${user_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/users/users.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Users",
    ()=>Users
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$users$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/projects/users/roles.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class Users extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.roles = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$users$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"](this._client);
    }
    /**
     * Adds a user to the project. Users must already be members of the organization to
     * be added to a project.
     *
     * @example
     * ```ts
     * const projectUser =
     *   await client.admin.organization.projects.users.create(
     *     'project_id',
     *     { role: 'role' },
     *   );
     * ```
     */ create(projectID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/users`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a user in the project.
     *
     * @example
     * ```ts
     * const projectUser =
     *   await client.admin.organization.projects.users.retrieve(
     *     'user_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ retrieve(userID, params, options) {
        const { project_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/users/${userID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Modifies a user's role in the project.
     *
     * @example
     * ```ts
     * const projectUser =
     *   await client.admin.organization.projects.users.update(
     *     'user_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ update(userID, params, options) {
        const { project_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/users/${userID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(projectID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${projectID}/users`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes a user from the project.
     *
     * Returns confirmation of project user deletion, or an error if the project is
     * archived (archived projects have no users).
     *
     * @example
     * ```ts
     * const user =
     *   await client.admin.organization.projects.users.delete(
     *     'user_id',
     *     { project_id: 'project_id' },
     *   );
     * ```
     */ delete(userID, params, options) {
        const { project_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/projects/${project_id}/users/${userID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
Users.Roles = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$projects$2f$users$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/roles.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Roles",
    ()=>Roles
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Roles extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Creates a custom role for the organization.
     *
     * @example
     * ```ts
     * const role = await client.admin.organization.roles.create({
     *   permissions: ['string'],
     *   role_name: 'role_name',
     * });
     * ```
     */ create(body, options) {
        return this._client.post('/organization/roles', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves an organization role.
     *
     * @example
     * ```ts
     * const role = await client.admin.organization.roles.retrieve(
     *   'role_id',
     * );
     * ```
     */ retrieve(roleID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates an existing organization role.
     *
     * @example
     * ```ts
     * const role = await client.admin.organization.roles.update(
     *   'role_id',
     * );
     * ```
     */ update(roleID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/roles', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes a custom role from the organization.
     *
     * @example
     * ```ts
     * const role = await client.admin.organization.roles.delete(
     *   'role_id',
     * );
     * ```
     */ delete(roleID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/service-tier-settings.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ServiceTierSettings",
    ()=>ServiceTierSettings
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class ServiceTierSettings extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieve the enabled tiers for the organization bound to the Admin API key.
     *
     * @example
     * ```ts
     * const organizationServiceTierSettings =
     *   await client.admin.organization.serviceTierSettings.retrieve();
     * ```
     */ retrieve(options) {
        return this._client.get('/organization/service_tier_settings', Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Choose which service tiers requests in this organization can use. Requires
     * organization.read and organization.write. See
     * [`service_tier` in the Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create).
     *
     * @example
     * ```ts
     * const organizationServiceTierSettings =
     *   await client.admin.organization.serviceTierSettings.update(
     *     { enabled_tiers: 'all' },
     *   );
     * ```
     */ update(body, options) {
        return this._client.post('/organization/service_tier_settings', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/spend-alerts.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SpendAlerts",
    ()=>SpendAlerts
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class SpendAlerts extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Creates an organization spend alert.
     *
     * @example
     * ```ts
     * const organizationSpendAlert =
     *   await client.admin.organization.spendAlerts.create({
     *     currency: 'USD',
     *     interval: 'month',
     *     notification_channel: {
     *       recipients: ['string'],
     *       type: 'email',
     *     },
     *     threshold_amount: 0,
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/organization/spend_alerts', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves an organization spend alert.
     *
     * @example
     * ```ts
     * const organizationSpendAlert =
     *   await client.admin.organization.spendAlerts.retrieve(
     *     'alert_id',
     *   );
     * ```
     */ retrieve(alertID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/spend_alerts/${alertID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates an organization spend alert.
     *
     * @example
     * ```ts
     * const organizationSpendAlert =
     *   await client.admin.organization.spendAlerts.update(
     *     'alert_id',
     *     {
     *       currency: 'USD',
     *       interval: 'month',
     *       notification_channel: {
     *         recipients: ['string'],
     *         type: 'email',
     *       },
     *       threshold_amount: 0,
     *     },
     *   );
     * ```
     */ update(alertID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/spend_alerts/${alertID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'before',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/spend_alerts', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes an organization spend alert.
     *
     * @example
     * ```ts
     * const organizationSpendAlertDeleted =
     *   await client.admin.organization.spendAlerts.delete(
     *     'alert_id',
     *   );
     * ```
     */ delete(alertID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/spend_alerts/${alertID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/spend-limit.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SpendLimit",
    ()=>SpendLimit
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class SpendLimit extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Get the organization's hard spend limit.
     *
     * @example
     * ```ts
     * const organizationSpendLimit =
     *   await client.admin.organization.spendLimit.retrieve();
     * ```
     */ retrieve(options) {
        return this._client.get('/organization/spend_limit', Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Create or replace the organization's hard spend limit.
     *
     * @example
     * ```ts
     * const organizationSpendLimit =
     *   await client.admin.organization.spendLimit.update({
     *     currency: 'USD',
     *     interval: 'month',
     *     threshold_amount: 1,
     *   });
     * ```
     */ update(body, options) {
        return this._client.post('/organization/spend_limit', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Delete the organization's hard spend limit.
     *
     * @example
     * ```ts
     * const organizationSpendLimitDeleted =
     *   await client.admin.organization.spendLimit.delete();
     * ```
     */ delete(options) {
        return this._client.delete('/organization/spend_limit', Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/text-watermarking.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TextWatermarking",
    ()=>TextWatermarking
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class TextWatermarking extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Get the organization's default text watermarking model selection. Available only
     * to organizations enabled for text watermarking. Otherwise, returns HTTP 403 with
     * code text_watermarking_unavailable, even with a valid Admin API key.
     *
     * @example
     * ```ts
     * const organizationTextWatermarking =
     *   await client.admin.organization.textWatermarking.retrieve();
     * ```
     */ retrieve(options) {
        return this._client.get('/organization/text_watermarking', Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Replace the organization's default text watermarking model selection. The bare
     * model ID covers every `service_tier` except `ultrafast`, including `default`,
     * `flex`, `fast`, and `priority`. For `auto`, the resolved tier determines the
     * selection. To enable both regular and ultrafast requests where supported, send
     * `{"enabled_model_ids": ["gpt-6.2-sol", "gpt-6.2-sol (ultrafast)"]}`. Use the
     * suffix only in watermarking settings. Keep the bare model ID in generation
     * requests. Available only to organizations enabled for text watermarking.
     * Otherwise, returns HTTP 403 with code text_watermarking_unavailable, even with a
     * valid Admin API key.
     *
     * @example
     * ```ts
     * const organizationTextWatermarking =
     *   await client.admin.organization.textWatermarking.update();
     * ```
     */ update(body, options) {
        return this._client.post('/organization/text_watermarking', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/usage.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Usage",
    ()=>Usage
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class Usage extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Get audio speeches usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.audioSpeeches({
     *     start_time: 0,
     *   });
     * ```
     */ audioSpeeches(query, options) {
        return this._client.get('/organization/usage/audio_speeches', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get audio transcriptions usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.audioTranscriptions(
     *     { start_time: 0 },
     *   );
     * ```
     */ audioTranscriptions(query, options) {
        return this._client.get('/organization/usage/audio_transcriptions', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get code interpreter sessions usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.codeInterpreterSessions(
     *     { start_time: 0 },
     *   );
     * ```
     */ codeInterpreterSessions(query, options) {
        return this._client.get('/organization/usage/code_interpreter_sessions', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get completions usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.completions({
     *     start_time: 0,
     *   });
     * ```
     */ completions(query, options) {
        return this._client.get('/organization/usage/completions', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get costs details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.costs({
     *     start_time: 1796256000,
     *   });
     * ```
     */ costs(query, options) {
        return this._client.get('/organization/costs', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get Decisions API usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.decisions({
     *     start_time: 0,
     *   });
     * ```
     */ decisions(query, options) {
        return this._client.get('/organization/usage/decisions', Promise.resolve(options).then((options)=>({
                query: Object.fromEntries(Object.entries(query).filter(([, value])=>value !== null)),
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get embeddings usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.embeddings({
     *     start_time: 0,
     *   });
     * ```
     */ embeddings(query, options) {
        return this._client.get('/organization/usage/embeddings', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get file search calls usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.fileSearchCalls({
     *     start_time: 0,
     *   });
     * ```
     */ fileSearchCalls(query, options) {
        return this._client.get('/organization/usage/file_search_calls', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get images usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.images({
     *     start_time: 0,
     *   });
     * ```
     */ images(query, options) {
        return this._client.get('/organization/usage/images', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get moderations usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.moderations({
     *     start_time: 0,
     *   });
     * ```
     */ moderations(query, options) {
        return this._client.get('/organization/usage/moderations', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get vector stores usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.vectorStores({
     *     start_time: 0,
     *   });
     * ```
     */ vectorStores(query, options) {
        return this._client.get('/organization/usage/vector_stores', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Get web search calls usage details for the organization.
     *
     * @example
     * ```ts
     * const response =
     *   await client.admin.organization.usage.webSearchCalls({
     *     start_time: 0,
     *   });
     * ```
     */ webSearchCalls(query, options) {
        return this._client.get('/organization/usage/web_search_calls', Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/users/roles.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Roles",
    ()=>Roles
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Roles extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Assigns an organization role to a user within the organization.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.users.roles.create(
     *     'user_id',
     *     { role_id: 'role_id' },
     *   );
     * ```
     */ create(userID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/users/${userID}/roles`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves an organization role assigned to a user.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.users.roles.retrieve(
     *     'role_id',
     *     { user_id: 'user_id' },
     *   );
     * ```
     */ retrieve(roleID, params, options) {
        const { user_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/users/${user_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(userID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/users/${userID}/roles`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Unassigns an organization role from a user within the organization.
     *
     * @example
     * ```ts
     * const role =
     *   await client.admin.organization.users.roles.delete(
     *     'role_id',
     *     { user_id: 'user_id' },
     *   );
     * ```
     */ delete(roleID, params, options) {
        const { user_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/users/${user_id}/roles/${roleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/users/users.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Users",
    ()=>Users
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$users$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/users/roles.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class Users extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.roles = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$users$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"](this._client);
    }
    /**
     * Retrieves a user by their identifier.
     *
     * @example
     * ```ts
     * const organizationUser =
     *   await client.admin.organization.users.retrieve('user_id');
     * ```
     */ retrieve(userID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/users/${userID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Modifies a user's role in the organization.
     *
     * @example
     * ```ts
     * const organizationUser =
     *   await client.admin.organization.users.update('user_id');
     * ```
     */ update(userID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/users/${userID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'emails',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/users', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes a user from the organization.
     *
     * @example
     * ```ts
     * const user = await client.admin.organization.users.delete(
     *   'user_id',
     * );
     * ```
     */ delete(userID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/users/${userID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
Users.Roles = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$users$2f$roles$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Roles"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/webhooks/event-types.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EventTypes",
    ()=>EventTypes
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class EventTypes extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Returns webhook event types visible to the authenticated organization.
     *
     * @example
     * ```ts
     * const organizationWebhookEventTypeList =
     *   await client.admin.organization.webhooks.eventTypes.list();
     * ```
     */ list(options) {
        return this._client.get('/organization/webhook_event_types', Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/webhooks/webhooks.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Webhooks",
    ()=>Webhooks
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$webhooks$2f$event$2d$types$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/webhooks/event-types.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class Webhooks extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.eventTypes = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$webhooks$2f$event$2d$types$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EventTypes"](this._client);
    }
    /**
     * Creates a webhook endpoint and returns its signing secret once. If a retry
     * reports that the URL already exists after a lost response, list the endpoints
     * and rotate the matching endpoint's secret.
     *
     * @example
     * ```ts
     * const organizationWebhookEndpointWithSecret =
     *   await client.admin.organization.webhooks.create({
     *     event_types: ['safety.warning_issued'],
     *     name: 'Safety warnings',
     *     url: 'https://example.com/openai/webhooks',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/organization/webhook_endpoints', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                maxRetries: options?.maxRetries ?? 0,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieves a webhook endpoint for the authenticated organization.
     *
     * @example
     * ```ts
     * const organizationWebhookEndpoint =
     *   await client.admin.organization.webhooks.retrieve(
     *     'whe_123',
     *   );
     * ```
     */ retrieve(webhookEndpointID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/webhook_endpoints/${webhookEndpointID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Updates a webhook endpoint for the authenticated organization.
     *
     * @example
     * ```ts
     * const organizationWebhookEndpoint =
     *   await client.admin.organization.webhooks.update(
     *     'whe_123',
     *     {
     *       event_types: ['safety.warning_issued'],
     *       name: 'Operations warnings',
     *       url: 'https://example.com/openai/webhooks',
     *     },
     *   );
     * ```
     */ update(webhookEndpointID, body = {}, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/webhook_endpoints/${webhookEndpointID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/webhook_endpoints', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Deletes a webhook endpoint for the authenticated organization.
     *
     * @example
     * ```ts
     * const organizationWebhookDeletion =
     *   await client.admin.organization.webhooks.delete(
     *     'whe_123',
     *   );
     * ```
     */ delete(webhookEndpointID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/webhook_endpoints/${webhookEndpointID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Rotates the signing secret for a webhook endpoint in the authenticated
     * organization.
     *
     * @example
     * ```ts
     * const organizationWebhookEndpointWithSecret =
     *   await client.admin.organization.webhooks.rotateSecret(
     *     'whe_123',
     *     { keep_old_secret_active_for_24_hours: true },
     *   );
     * ```
     */ rotateSecret(webhookEndpointID, body = {}, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/webhook_endpoints/${webhookEndpointID}/rotate_secret`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                maxRetries: options?.maxRetries ?? 0,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Sends a sample event to a webhook endpoint for the authenticated organization.
     *
     * @example
     * ```ts
     * const organizationWebhookTestResult =
     *   await client.admin.organization.webhooks.test('whe_123', {
     *     event_type: 'safety.warning_issued',
     *   });
     * ```
     */ test(webhookEndpointID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/webhook_endpoints/${webhookEndpointID}/test`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                maxRetries: options?.maxRetries ?? 0,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
Webhooks.EventTypes = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$webhooks$2f$event$2d$types$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EventTypes"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/workload-identity-providers/federation-rules.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FederationRules",
    ()=>FederationRules
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class FederationRules extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Bind verified token attributes to an existing project service account.
     *
     * @example
     * ```ts
     * const federationRule =
     *   await client.admin.organization.workloadIdentityProviders.federationRules.create(
     *     'x',
     *     {
     *       attribute_matchers: { foo: 'string' },
     *       project_id: 'x',
     *       service_account_id: 'x',
     *     },
     *   );
     * ```
     */ create(workloadIdentityProviderID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/workload_identity_providers/${workloadIdentityProviderID}/federation_rules`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieve a federation rule owned by the authenticated organization and provider.
     *
     * @example
     * ```ts
     * const federationRule =
     *   await client.admin.organization.workloadIdentityProviders.federationRules.retrieve(
     *     'x',
     *     { workload_identity_provider_id: 'x' },
     *   );
     * ```
     */ retrieve(workloadIdentityFederationRuleID, params, options) {
        const { workload_identity_provider_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/workload_identity_providers/${workload_identity_provider_id}/federation_rules/${workloadIdentityFederationRuleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Update supplied matcher, permission, metadata, or enabled fields.
     *
     * @example
     * ```ts
     * const federationRule =
     *   await client.admin.organization.workloadIdentityProviders.federationRules.update(
     *     'x',
     *     { workload_identity_provider_id: 'x' },
     *   );
     * ```
     */ update(workloadIdentityFederationRuleID, params, options) {
        const { workload_identity_provider_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/workload_identity_providers/${workload_identity_provider_id}/federation_rules/${workloadIdentityFederationRuleID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(workloadIdentityProviderID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order',
            'service_account_id'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/workload_identity_providers/${workloadIdentityProviderID}/federation_rules`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Delete a federation rule to a project service account.
     *
     * @example
     * ```ts
     * const federationRuleDeleted =
     *   await client.admin.organization.workloadIdentityProviders.federationRules.delete(
     *     'x',
     *     { workload_identity_provider_id: 'x' },
     *   );
     * ```
     */ delete(workloadIdentityFederationRuleID, params, options) {
        const { workload_identity_provider_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/workload_identity_providers/${workload_identity_provider_id}/federation_rules/${workloadIdentityFederationRuleID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/workload-identity-providers/workload-identity-providers.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WorkloadIdentityProviders",
    ()=>WorkloadIdentityProviders
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$workload$2d$identity$2d$providers$2f$federation$2d$rules$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/organization/workload-identity-providers/federation-rules.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class WorkloadIdentityProviders extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.federationRules = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$workload$2d$identity$2d$providers$2f$federation$2d$rules$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["FederationRules"](this._client);
    }
    /**
     * Register an OIDC provider for keyless project service-account authentication.
     *
     * @example
     * ```ts
     * const workloadIdentityProvider =
     *   await client.admin.organization.workloadIdentityProviders.create(
     *     {
     *       audience: 'x',
     *       issuer: 'x',
     *       name: 'x',
     *       type: 'oidc',
     *     },
     *   );
     * ```
     */ create(body, options) {
        return this._client.post('/organization/workload_identity_providers', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Retrieve an OIDC provider in the authenticated organization.
     *
     * @example
     * ```ts
     * const workloadIdentityProvider =
     *   await client.admin.organization.workloadIdentityProviders.retrieve(
     *     'x',
     *   );
     * ```
     */ retrieve(workloadIdentityProviderID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/workload_identity_providers/${workloadIdentityProviderID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Update supplied provider fields, preserving omitted fields.
     *
     * @example
     * ```ts
     * const workloadIdentityProvider =
     *   await client.admin.organization.workloadIdentityProviders.update(
     *     'x',
     *   );
     * ```
     */ update(workloadIdentityProviderID, body = {}, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/workload_identity_providers/${workloadIdentityProviderID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/organization/workload_identity_providers', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * Delete a provider after deleting all its federation rules.
     *
     * @example
     * ```ts
     * const workloadIdentityProviderDeleted =
     *   await client.admin.organization.workloadIdentityProviders.delete(
     *     'x',
     *   );
     * ```
     */ delete(workloadIdentityProviderID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/organization/workload_identity_providers/${workloadIdentityProviderID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
WorkloadIdentityProviders.FederationRules = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$organization$2f$workload$2d$identity$2d$providers$2f$federation$2d$rules$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["FederationRules"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/audio.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Audio",
    ()=>Audio
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$speech$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/speech.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$transcriptions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/transcriptions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$translations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/translations.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$voice$2d$consents$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/voice-consents.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$voices$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/voices.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
class Audio extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.transcriptions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$transcriptions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Transcriptions"](this._client);
        this.translations = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$translations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Translations"](this._client);
        this.speech = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$speech$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Speech"](this._client);
        this.voices = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$voices$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Voices"](this._client);
        this.voiceConsents = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$voice$2d$consents$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["VoiceConsents"](this._client);
    }
}
Audio.Transcriptions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$transcriptions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Transcriptions"];
Audio.Translations = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$translations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Translations"];
Audio.Speech = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$speech$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Speech"];
Audio.Voices = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$voices$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Voices"];
Audio.VoiceConsents = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$voice$2d$consents$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["VoiceConsents"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/speech.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Speech",
    ()=>Speech
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
;
;
class Speech extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Generates audio from the input text.
     *
     * Returns the audio file content, or a stream of audio events.
     *
     * The `tts-1`, `tts-1-hd`, `gpt-4o-mini-tts`, `gpt-4o-mini-tts-2025-03-20`, and
     * `gpt-4o-mini-tts-2025-12-15` models are deprecated and scheduled to shut down on
     * January 6, 2027. These examples use the existing Speech API; for new
     * integrations, migrate to `gpt-realtime-2.1-mini` through the
     * [Realtime API](https://developers.openai.com/api/docs/guides/realtime). See the
     * [deprecation schedule](https://developers.openai.com/api/docs/deprecations) for
     * migration details.
     *
     * @example
     * ```ts
     * const speech = await client.audio.speech.create({
     *   input: 'input',
     *   model: 'gpt-4o-mini-tts',
     *   voice: 'ash',
     * });
     *
     * const content = await speech.blob();
     * console.log(content);
     * ```
     */ create(body, options) {
        return this._client.post('/audio/speech', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: 'application/octet-stream'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                },
                __binaryResponse: true
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/transcriptions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Transcriptions",
    ()=>Transcriptions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Transcriptions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    create(body, options) {
        return this._client.post('/audio/transcriptions', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])(withBodyFinalization(((request)=>({
                    ...request,
                    __metadata: {
                        model: body.model
                    }
                }))({
                body,
                ...options,
                stream: body.stream ?? false,
                __security: {
                    bearerAuth: true
                }
            }), {
                streamFromBody: true
            }), this._client)));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/translations.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Translations",
    ()=>Translations
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
;
;
class Translations extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    create(body, options) {
        return this._client.post('/audio/translations', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])(((request)=>({
                    ...request,
                    __metadata: {
                        model: body.model
                    }
                }))({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }), this._client)));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/voice-consents.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VoiceConsents",
    ()=>VoiceConsents
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class VoiceConsents extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Upload a voice consent recording.
     *
     * @example
     * ```ts
     * const voiceConsent =
     *   await client.audio.voiceConsents.create({
     *     language: 'language',
     *     name: 'name',
     *     recording: fs.createReadStream('path/to/file'),
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/audio/voice_consents', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, this._client)));
    }
    /**
     * Retrieves a voice consent recording.
     *
     * @example
     * ```ts
     * const voiceConsent =
     *   await client.audio.voiceConsents.retrieve('consent_id');
     * ```
     */ retrieve(consentID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/audio/voice_consents/${consentID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Updates a voice consent recording (metadata only).
     *
     * @example
     * ```ts
     * const voiceConsent =
     *   await client.audio.voiceConsents.update(
     *     'consent_id',
     *     { name: 'name' },
     *   );
     * ```
     */ update(consentID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/audio/voice_consents/${consentID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/audio/voice_consents', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Deletes a voice consent recording.
     *
     * @example
     * ```ts
     * const voiceConsentDeleted =
     *   await client.audio.voiceConsents.delete('consent_id');
     * ```
     */ delete(consentID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/audio/voice_consents/${consentID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/voices.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Voices",
    ()=>Voices
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Voices extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Creates a voice from a text prompt or from a consent recording and an audio
     * sample.
     *
     * For prompt-based creation, send `type: "prompt"` with a `name` and `prompt` as
     * JSON or multipart form data. For creation from an audio sample, send
     * `type: "audio_sample"` with a `name`, `audio_sample`, and `consent` recording ID
     * as multipart form data. The type defaults to `audio_sample` when omitted.
     *
     * Returns the saved voice's metadata. Voices created from text prompts are
     * supported only in Live, not in Realtime or the speech endpoint. The response
     * does not include preview audio.
     *
     * @example
     * ```ts
     * const voice = await client.audio.voices.create({
     *   audio_sample: fs.createReadStream('path/to/file'),
     *   consent: 'consent',
     *   name: 'x',
     * });
     * ```
     */ create(body, options) {
        return this._client.post('/audio/voices', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, this._client)));
    }
    /**
     * Deletes a voice created from a text prompt or an audio sample.
     *
     * Requires voice write permission and access to the voice's project. Access to
     * voices created from recordings is limited to eligible customers. See the
     * [custom voices guide](https://developers.openai.com/api/docs/guides/custom-voices).
     *
     * Deleting a voice does not delete its consent recording. Deleting an already
     * deleted voice returns a 404 error.
     *
     * @example
     * ```ts
     * const voiceDeleted = await client.audio.voices.delete(
     *   'voice_id',
     * );
     * ```
     */ delete(voiceID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/audio/voices/${voiceID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/batches.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Batches",
    ()=>Batches
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Batches extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Creates and executes a batch from an uploaded file of requests
     */ create(body, options) {
        return this._client.post('/batches', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves a batch.
     */ retrieve(batchID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/batches/${batchID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/batches', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Cancels an in-progress batch. The batch will be in status `cancelling` for up to
     * 10 minutes, before changing to `cancelled`, where it will have partial results
     * (if any) available in the output file.
     */ cancel(batchID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/batches/${batchID}/cancel`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/agents.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Agents",
    ()=>Agents
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$automations$2f$automations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/automations/automations.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$environments$2f$environments$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/environments/environments.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$history$2d$stores$2f$history$2d$stores$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/history-stores/history-stores.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$memory$2d$stores$2f$memory$2d$stores$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/memory-stores/memory-stores.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/sessions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$vaults$2f$vaults$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/vaults/vaults.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
class Agents extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.automations = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$automations$2f$automations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Automations"](this._client);
        this.environments = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$environments$2f$environments$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Environments"](this._client);
        this.vaults = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$vaults$2f$vaults$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Vaults"](this._client);
        this.sessions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sessions"](this._client);
        this.historyStores = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$history$2d$stores$2f$history$2d$stores$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["HistoryStores"](this._client);
        this.memoryStores = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$memory$2d$stores$2f$memory$2d$stores$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MemoryStores"](this._client);
    }
    /**
     * Creates a reusable agent without storing credentials. See
     * [agent configuration](https://developers.openai.com/api/docs/guides/agents-api/configuration).
     *
     * @example
     * ```ts
     * const agent = await client.beta.agents.create({
     *   model: 'model',
     * });
     * ```
     */ create(body, options) {
        return this._client.post('/agents', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves a reusable agent by ID. See
     * [agent configuration](https://developers.openai.com/api/docs/guides/agents-api/configuration).
     *
     * @example
     * ```ts
     * const agent = await client.beta.agents.retrieve('agent_id');
     * ```
     */ retrieve(agentID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/${agentID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Updates a reusable agent. See
     * [agent configuration](https://developers.openai.com/api/docs/guides/agents-api/configuration).
     *
     * @example
     * ```ts
     * const agent = await client.beta.agents.update('agent_id');
     * ```
     */ update(agentID, body = {}, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/${agentID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/agents', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Deletes a reusable agent. See
     * [agent configuration](https://developers.openai.com/api/docs/guides/agents-api/configuration).
     *
     * @example
     * ```ts
     * const agentDeleted = await client.beta.agents.delete(
     *   'agent_id',
     * );
     * ```
     */ delete(agentID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/${agentID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Agents.Automations = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$automations$2f$automations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Automations"];
Agents.Environments = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$environments$2f$environments$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Environments"];
Agents.Vaults = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$vaults$2f$vaults$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Vaults"];
Agents.Sessions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sessions"];
Agents.HistoryStores = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$history$2d$stores$2f$history$2d$stores$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["HistoryStores"];
Agents.MemoryStores = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$memory$2d$stores$2f$memory$2d$stores$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MemoryStores"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/automations/automations.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Automations",
    ()=>Automations
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$automations$2f$invocations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/automations/invocations.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
class Automations extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.invocations = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$automations$2f$invocations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Invocations"](this._client);
    }
    /**
     * Saves an active automation without invoking it immediately.
     *
     * @example
     * ```ts
     * const automation =
     *   await client.beta.agents.automations.create({
     *     expression: 'x',
     *     name: 'x',
     *     target: {
     *       environment: { type: 'none' },
     *       input: [
     *         {
     *           content: [{ text: 'text', type: 'input_text' }],
     *           role: 'user',
     *         },
     *       ],
     *       type: 'new_session',
     *     },
     *     timezone: 'x',
     *     type: 'periodic',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/agents/automations', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves a project-owned automation.
     *
     * @example
     * ```ts
     * const automation =
     *   await client.beta.agents.automations.retrieve(
     *     'automation_id',
     *   );
     * ```
     */ retrieve(automationID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/automations/${automationID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Updates supplied fields; target and metadata replace the whole field.
     *
     * @example
     * ```ts
     * const automation =
     *   await client.beta.agents.automations.update(
     *     'automation_id',
     *   );
     * ```
     */ update(automationID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/automations/${automationID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order',
            'session_id'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/agents/automations', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Deletes the automation and prevents future invocations without deleting its
     * target session.
     *
     * @example
     * ```ts
     * const automationDeleted =
     *   await client.beta.agents.automations.delete(
     *     'automation_id',
     *   );
     * ```
     */ delete(automationID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/automations/${automationID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Pauses future scheduled delivery without stopping an active session.
     *
     * @example
     * ```ts
     * const automation =
     *   await client.beta.agents.automations.pause(
     *     'automation_id',
     *   );
     * ```
     */ pause(automationID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/automations/${automationID}/pause`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Resumes scheduled delivery; one-time automations without a pending invocation
     * require a future run_at.
     *
     * @example
     * ```ts
     * const automation =
     *   await client.beta.agents.automations.resume(
     *     'automation_id',
     *   );
     * ```
     */ resume(automationID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/automations/${automationID}/resume`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Automations.Invocations = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$automations$2f$invocations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Invocations"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/automations/invocations.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Invocations",
    ()=>Invocations
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Invocations extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Queues a manual delivery without changing the saved schedule.
     *
     * @example
     * ```ts
     * const automationInvocation =
     *   await client.beta.agents.automations.invocations.create(
     *     'automation_id',
     *   );
     * ```
     */ create(automationID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/automations/${automationID}/invocations`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves a delivery record for a project-owned automation.
     *
     * @example
     * ```ts
     * const automationInvocation =
     *   await client.beta.agents.automations.invocations.retrieve(
     *     'invocation_id',
     *     { automation_id: 'automation_id' },
     *   );
     * ```
     */ retrieve(invocationID, params, options) {
        const { automation_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/automations/${automation_id}/invocations/${invocationID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(automationID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/automations/${automationID}/invocations`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/environments/environments.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EnvironmentInfosPage",
    ()=>EnvironmentInfosPage,
    "Environments",
    ()=>Environments
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$environments$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/environments/files.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$environments$2f$templates$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/environments/templates.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
class Environments extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.files = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$environments$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Files"](this._client);
        this.templates = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$environments$2f$templates$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Templates"](this._client);
    }
    /**
     * Creates an OpenAI-hosted environment before creating a session. Requires access
     * to the prewarming beta.
     *
     * @example
     * ```ts
     * const environmentInfo =
     *   await client.beta.agents.environments.create({
     *     environment: { type: 'openai_hosted' },
     *   });
     * ```
     */ create(params, options) {
        const { 'Idempotency-Key': idempotencyKey, ...body } = params;
        return this._client.post('/agents/environments', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1',
                        ...idempotencyKey != null ? {
                            'Idempotency-Key': idempotencyKey
                        } : undefined
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves an execution environment's connection status and safe installed
     * metadata. See
     * [environment lifecycle](https://developers.openai.com/api/docs/guides/agents-api/environments/lifecycle).
     *
     * @example
     * ```ts
     * const environmentInfo =
     *   await client.beta.agents.environments.retrieve(
     *     'environment_id',
     *   );
     * ```
     */ retrieve(environmentID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/environments/${environmentID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order',
            'type'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/agents/environments', EnvironmentInfosPage, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
class EnvironmentInfosPage extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"] {
    constructor(client, response, body, options){
        super(client, response, body, options);
        this.object = body.object;
        this.first_id = body.first_id;
        this.last_id = body.last_id;
    }
}
Environments.Files = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$environments$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Files"];
Environments.Templates = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$environments$2f$templates$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Templates"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/environments/files.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Files",
    ()=>Files
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$beta$2f$agents$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/beta/agents/files.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Files extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Writes inline bytes or a Files API file, replacing an existing regular file at
     * the same path. Uploading wakes a suspended session-owned sandbox that supports
     * restore. Early in that restore, uploads can return success once their files are
     * durably saved. Later uploads wait for the sandbox to connect. Upload between
     * turns and wait for all uploads to succeed before sending input. The next turn
     * waits for all accepted files to be installed. If installation fails after a
     * successful upload, the session fails and its error identifies the file. See
     * [environment files](https://developers.openai.com/api/docs/guides/agents-api/environments/files).
     *
     * @example
     * ```ts
     * const environmentFile =
     *   await client.beta.agents.environments.files.create(
     *     'environment_id',
     *     { file_id: 'x', path: 'x', type: 'file_id' },
     *   );
     * ```
     */ create(environmentID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/environments/${environmentID}/files`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Lists live files on a connected execution environment with optional directory
     * filtering and opaque cursor pagination. See
     * [environment files](https://developers.openai.com/api/docs/guides/agents-api/environments/files).
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const environmentFile of client.beta.agents.environments.files.list(
     *   'environment_id',
     * )) {
     *   // ...
     * }
     * ```
     */ list(environmentID, query = {}, options) {
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/environments/${environmentID}/files`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TokenPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /** Beta: prepare initial hosted file references; uploaded Files API objects remain caller-owned. */ prepare(files, options) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$beta$2f$agents$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prepareAgentFiles"])(this._client, files, options);
    }
    /** Beta: upload one local file and stage its reference in a live environment. */ upload(environmentID, params, options) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$beta$2f$agents$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["uploadAgentFile"])(this._client, this, environmentID, params, options);
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/environments/templates.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Templates",
    ()=>Templates
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Templates extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Creates reusable environment configuration without returning confidential setup
     * commands or environment values. See
     * [reusing a hosted setup](https://developers.openai.com/api/docs/guides/agents-api/tools#reuse-a-hosted-plugin-setup).
     *
     * @example
     * ```ts
     * const environmentTemplate =
     *   await client.beta.agents.environments.templates.create();
     * ```
     */ create(body = {}, options) {
        return this._client.post('/agents/environments/templates', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves reusable environment configuration without returning confidential
     * values. See
     * [reusing a hosted setup](https://developers.openai.com/api/docs/guides/agents-api/tools#reuse-a-hosted-plugin-setup).
     *
     * @example
     * ```ts
     * const environmentTemplate =
     *   await client.beta.agents.environments.templates.retrieve(
     *     'environment_template_id',
     *   );
     * ```
     */ retrieve(environmentTemplateID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/environments/templates/${environmentTemplateID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Updates reusable environment configuration without returning confidential
     * values. See
     * [reusing a hosted setup](https://developers.openai.com/api/docs/guides/agents-api/tools#reuse-a-hosted-plugin-setup).
     *
     * @example
     * ```ts
     * const environmentTemplate =
     *   await client.beta.agents.environments.templates.update(
     *     'environment_template_id',
     *   );
     * ```
     */ update(environmentTemplateID, body = {}, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/environments/templates/${environmentTemplateID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/agents/environments/templates', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Deletes reusable environment configuration and all confidential template inputs.
     * See
     * [reusing a hosted setup](https://developers.openai.com/api/docs/guides/agents-api/tools#reuse-a-hosted-plugin-setup).
     *
     * @example
     * ```ts
     * const environmentTemplateDeleted =
     *   await client.beta.agents.environments.templates.delete(
     *     'environment_template_id',
     *   );
     * ```
     */ delete(environmentTemplateID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/environments/templates/${environmentTemplateID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/history-stores/history-stores.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HistoryStores",
    ()=>HistoryStores
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$history$2d$stores$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/history-stores/sessions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
class HistoryStores extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.sessions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$history$2d$stores$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sessions"](this._client);
    }
    /**
     * Create a history store.
     *
     * @example
     * ```ts
     * const historyStore =
     *   await client.beta.agents.historyStores.create({
     *     name: 'Customer support',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/agents/history_stores', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieve a history store.
     *
     * @example
     * ```ts
     * const historyStore =
     *   await client.beta.agents.historyStores.retrieve(
     *     'store_id',
     *   );
     * ```
     */ retrieve(storeID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/history_stores/${storeID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Update a history store name or metadata.
     *
     * @example
     * ```ts
     * const historyStore =
     *   await client.beta.agents.historyStores.update(
     *     'store_id',
     *     { name: 'Customer support' },
     *   );
     * ```
     */ update(storeID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/history_stores/${storeID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'limit',
            'page'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/agents/history_stores', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TokenPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a history store without deleting its source sessions.
     *
     * @example
     * ```ts
     * const historyStoreDeleted =
     *   await client.beta.agents.historyStores.delete('store_id');
     * ```
     */ delete(storeID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/history_stores/${storeID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
HistoryStores.Sessions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$history$2d$stores$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sessions"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/history-stores/sessions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sessions",
    ()=>Sessions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Sessions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    list(storeID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'limit',
            'page'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/history_stores/${storeID}/sessions`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TokenPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/memory-stores/memory-stores.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MemoryStores",
    ()=>MemoryStores
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$memory$2d$stores$2f$notes$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/memory-stores/notes.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
class MemoryStores extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.notes = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$memory$2d$stores$2f$notes$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Notes"](this._client);
    }
    /**
     * Create a memory store.
     *
     * @example
     * ```ts
     * const memoryStore =
     *   await client.beta.agents.memoryStores.create({
     *     name: 'Customer support',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/agents/memory_stores', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieve a memory store.
     *
     * @example
     * ```ts
     * const memoryStore =
     *   await client.beta.agents.memoryStores.retrieve(
     *     'store_id',
     *   );
     * ```
     */ retrieve(storeID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/memory_stores/${storeID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Update a memory store.
     *
     * @example
     * ```ts
     * const memoryStore =
     *   await client.beta.agents.memoryStores.update('store_id', {
     *     name: 'Customer support',
     *   });
     * ```
     */ update(storeID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/memory_stores/${storeID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'limit',
            'page'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/agents/memory_stores', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TokenPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
MemoryStores.Notes = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$memory$2d$stores$2f$notes$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Notes"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/memory-stores/notes.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Notes",
    ()=>Notes
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Notes extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create a memory note.
     *
     * @example
     * ```ts
     * const memoryNote =
     *   await client.beta.agents.memoryStores.notes.create(
     *     'store_id',
     *     { content: 'content', path: 'path' },
     *   );
     * ```
     */ create(storeID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/memory_stores/${storeID}/notes`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieve a memory note.
     *
     * @example
     * ```ts
     * const memoryNote =
     *   await client.beta.agents.memoryStores.notes.retrieve(
     *     'note_id',
     *     { store_id: 'store_id' },
     *   );
     * ```
     */ retrieve(noteID, params, options) {
        const { store_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/memory_stores/${store_id}/notes/${noteID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Update a memory note.
     *
     * @example
     * ```ts
     * const memoryNote =
     *   await client.beta.agents.memoryStores.notes.update(
     *     'note_id',
     *     {
     *       store_id: 'store_id',
     *       content: 'content',
     *       expected_revision: 0,
     *     },
     *   );
     * ```
     */ update(noteID, params, options) {
        const { store_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/memory_stores/${store_id}/notes/${noteID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(storeID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/memory_stores/${storeID}/notes`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a memory note.
     *
     * @example
     * ```ts
     * const memoryNoteDeleted =
     *   await client.beta.agents.memoryStores.notes.delete(
     *     'note_id',
     *     { store_id: 'store_id', expected_revision: 0 },
     *   );
     * ```
     */ delete(noteID, params, options) {
        const { store_id, expected_revision } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/memory_stores/${store_id}/notes/${noteID}`, Promise.resolve(options).then((options)=>({
                query: {
                    expected_revision
                },
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/artifacts.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Artifacts",
    ()=>Artifacts
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$beta$2f$agents$2f$result$2d$artifacts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/beta/agents/result-artifacts.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class Artifacts extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieves immutable metadata for one durable session artifact. See
     * [session artifacts](https://developers.openai.com/api/docs/guides/agents-api/environments/files#openai-hosted-artifacts).
     *
     * @example
     * ```ts
     * const sessionArtifact =
     *   await client.beta.agents.sessions.artifacts.retrieve(
     *     'artifact_id',
     *     { session_id: 'session_id' },
     *   );
     * ```
     */ retrieve(artifactID, params, options) {
        const { session_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/artifacts/${artifactID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(sessionID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'environment_id',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${sessionID}/artifacts`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Deletes an immutable session artifact without deleting its live environment file
     * or original Files API object. See
     * [session artifacts](https://developers.openai.com/api/docs/guides/agents-api/environments/files#openai-hosted-artifacts).
     *
     * @example
     * ```ts
     * const sessionArtifactDeleted =
     *   await client.beta.agents.sessions.artifacts.delete(
     *     'artifact_id',
     *     { session_id: 'session_id' },
     *   );
     * ```
     */ delete(artifactID, params, options) {
        const { session_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/artifacts/${artifactID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Downloads immutable session artifact bytes after the execution environment
     * expires. See
     * [session artifacts](https://developers.openai.com/api/docs/guides/agents-api/environments/files#openai-hosted-artifacts).
     *
     * @example
     * ```ts
     * const response =
     *   await client.beta.agents.sessions.artifacts.content(
     *     'artifact_id',
     *     { session_id: 'session_id' },
     *   );
     *
     * const content = await response.blob();
     * console.log(content);
     * ```
     */ content(artifactID, params, options) {
        const { session_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/artifacts/${artifactID}/content`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1',
                        Accept: 'application/octet-stream'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                },
                __binaryResponse: true
            })));
    }
    /** Beta: bind artifact lookup and downloads to a completed result's exact session and turn. */ forResult(result) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$beta$2f$agents$2f$result$2d$artifacts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AgentResultArtifacts"](this, result);
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/events.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Events",
    ()=>Events
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Events extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Submits message, cancellation, tool-result, or computer-use approval-response
     * events to a managed agent session. Cancellation can recover a still-open turn
     * whose backend execution has ended by marking it cancelled and abandoning
     * unpublished outputs. Saved results, published files, and existing terminal
     * outcomes are preserved. HTTP 202 confirms acceptance, not durable completion.
     * See
     * [session events](https://developers.openai.com/api/docs/guides/agents-api/sessions/events).
     *
     * @example
     * ```ts
     * await client.beta.agents.sessions.events.create(
     *   'session_id',
     *   {
     *     events: [
     *       {
     *         outcome: {
     *           input: 'string',
     *           max_iterations: 0,
     *           model: 'model',
     *         },
     *         type: 'agent.session.input.set_outcome',
     *       },
     *     ],
     *   },
     * );
     * ```
     */ create(sessionID, params, options) {
        const { 'Idempotency-Key': idempotencyKey, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${sessionID}/events`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1',
                        Accept: '*/*',
                        ...idempotencyKey != null ? {
                            'Idempotency-Key': idempotencyKey
                        } : undefined
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    stream(sessionID, query = {}, options) {
        if (arguments.length < 3) {
            options = query;
            query = {};
        }
        query = query;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${sessionID}/events`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1',
                        Accept: 'text/event-stream'
                    },
                    options?.headers
                ]),
                stream: true,
                __streamMode: 'events',
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/items.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Items",
    ()=>Items
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Items extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    list(sessionID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${sessionID}/items`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/outcome-evaluations.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OutcomeEvaluations",
    ()=>OutcomeEvaluations
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
;
class OutcomeEvaluations extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Returns one evaluation and its latest status.
     *
     * @example
     * ```ts
     * const outcomeEvaluation =
     *   await client.beta.agents.sessions.outcomeEvaluations.retrieve(
     *     'evaluation_id',
     *     { session_id: 'session_id', outcome_id: 'outcome_id' },
     *   );
     * ```
     */ retrieve(evaluationID, params, options) {
        const { session_id, outcome_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/outcomes/${outcome_id}/evaluations/${evaluationID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Lists evaluations in turn order, including pending evaluations.
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const outcomeEvaluation of client.beta.agents.sessions.outcomeEvaluations.list(
     *   'outcome_id',
     *   { session_id: 'session_id' },
     * )) {
     *   // ...
     * }
     * ```
     */ list(outcomeID, params, options) {
        const { session_id, ...query } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/outcomes/${outcomeID}/evaluations`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/sessions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sessions",
    ()=>Sessions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$artifacts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/artifacts.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$events$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/events.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/items.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$outcome$2d$evaluations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/outcome-evaluations.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$traces$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/traces.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$subagents$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/subagents/subagents.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$turns$2f$turns$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/turns/turns.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$agents$2f$agent$2d$session$2d$stream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/agents/agent-session-stream.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$beta$2f$agents$2f$agent$2d$session$2d$create$2d$stream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/beta/agents/agent-session-create-stream.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$beta$2f$agents$2f$parse$2d$result$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/beta/agents/parse-result.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Sessions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.subagents = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$subagents$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Subagents"](this._client);
        this.artifacts = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$artifacts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Artifacts"](this._client);
        this.items = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Items"](this._client);
        this.events = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$events$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Events"](this._client);
        this.traces = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$traces$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Traces"](this._client);
        this.turns = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$turns$2f$turns$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Turns"](this._client);
        this.outcomeEvaluations = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$outcome$2d$evaluations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OutcomeEvaluations"](this._client);
    }
    create(body, options) {
        const creation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$beta$2f$agents$2f$agent$2d$session$2d$create$2d$stream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["captureCreationTools"])(body, options);
        const output = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$beta$2f$agents$2f$parse$2d$result$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["captureAgentOutput"])(creation.body, creation.options);
        const request = (body, options)=>this._client.post('/agents/sessions', Promise.resolve(options).then((options)=>withBodyFinalization({
                    body,
                    ...options,
                    headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                        {
                            'OpenAI-Beta': 'agents=v1'
                        },
                        options?.headers
                    ]),
                    stream: body.stream ?? false,
                    __streamMode: 'events',
                    __security: {
                        bearerAuth: true
                    }
                }, {
                    streamFromBody: true
                })));
        return request(output.body, output.options)._thenUnwrap((data, { options })=>// SAFETY: defaultParseResponse uses this same resolved flag to return the configured stream instance.
            options.stream ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$beta$2f$agents$2f$agent$2d$session$2d$create$2d$stream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withAgentTurnResult"])(data, output.format, creation.handlers ? {
                sessions: this,
                handlers: creation.handlers,
                options: output.options
            } : undefined) : data);
    }
    /**
     * Retrieves the current state of a managed agent session. See
     * [managing sessions](https://developers.openai.com/api/docs/guides/agents-api/sessions/manage).
     *
     * @example
     * ```ts
     * const agentSession =
     *   await client.beta.agents.sessions.retrieve('session_id');
     * ```
     */ retrieve(sessionID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${sessionID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Updates session tools, vaults, metadata, model, reasoning effort, service tier,
     * or the default prompt cache lifetime. Model settings apply to subsequent turns.
     * Omitted fields are unchanged. See
     * [managing sessions](https://developers.openai.com/api/docs/guides/agents-api/sessions/manage).
     *
     * @example
     * ```ts
     * const agentSession =
     *   await client.beta.agents.sessions.update('session_id');
     * ```
     */ update(sessionID, body = {}, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${sessionID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'agent_id',
            'fleet_id',
            'limit',
            'metadata',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/agents/sessions', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Removes a managed agent session from the public API and returns a deletion
     * confirmation. If backend execution has ended, deletion can cancel a still-open
     * public turn and abandon unpublished outputs. Deletion may stop an active turn.
     * If an active turn prevents deletion, cancel it or wait for it to finish, then
     * retry. Physical cleanup may continue asynchronously. See
     * [managing sessions](https://developers.openai.com/api/docs/guides/agents-api/sessions/manage).
     *
     * @example
     * ```ts
     * const agentSessionDeleted =
     *   await client.beta.agents.sessions.delete('session_id');
     * ```
     */ delete(sessionID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${sessionID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /** Stream one turn on an idle session with a single input writer. See AgentSessionStream for lifecycle and tool handling. */ stream(sessionID, params, options) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$agents$2f$agent$2d$session$2d$stream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AgentSessionStream"](this, sessionID, params, options);
    }
}
Sessions.Subagents = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$subagents$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Subagents"];
Sessions.Artifacts = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$artifacts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Artifacts"];
Sessions.Items = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Items"];
Sessions.Events = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$events$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Events"];
Sessions.Traces = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$traces$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Traces"];
Sessions.Turns = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$turns$2f$turns$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Turns"];
Sessions.OutcomeEvaluations = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$outcome$2d$evaluations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OutcomeEvaluations"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/subagents/items.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Items",
    ()=>Items
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
;
class Items extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Lists this subagent's own items across all of its turns. See
     * [subagent workflows](https://developers.openai.com/api/docs/guides/agents-api/multi-agent).
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const agentSessionItem of client.beta.agents.sessions.subagents.items.list(
     *   'subagent_id',
     *   { session_id: 'session_id' },
     * )) {
     *   // ...
     * }
     * ```
     */ list(subagentID, params, options) {
        const { session_id, ...query } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/subagents/${subagentID}/items`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/subagents/subagents.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Subagents",
    ()=>Subagents
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/subagents/items.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$turns$2f$turns$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/subagents/turns/turns.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
class Subagents extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.items = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Items"](this._client);
        this.turns = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$turns$2f$turns$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Turns"](this._client);
    }
    /**
     * Retrieves a subagent belonging to this session. See
     * [subagent workflows](https://developers.openai.com/api/docs/guides/agents-api/multi-agent).
     *
     * @example
     * ```ts
     * const subagent =
     *   await client.beta.agents.sessions.subagents.retrieve(
     *     'subagent_id',
     *     { session_id: 'session_id' },
     *   );
     * ```
     */ retrieve(subagentID, params, options) {
        const { session_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/subagents/${subagentID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(sessionID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${sessionID}/subagents`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Subagents.Items = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Items"];
Subagents.Turns = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$turns$2f$turns$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Turns"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/subagents/turns/items.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Items",
    ()=>Items
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
;
class Items extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Lists items belonging to one turn of this subagent. See
     * [subagent workflows](https://developers.openai.com/api/docs/guides/agents-api/multi-agent).
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const agentSessionItem of client.beta.agents.sessions.subagents.turns.items.list(
     *   'turn_id',
     *   { session_id: 'session_id', subagent_id: 'subagent_id' },
     * )) {
     *   // ...
     * }
     * ```
     */ list(turnID, params, options) {
        const { session_id, subagent_id, ...query } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/subagents/${subagent_id}/turns/${turnID}/items`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/subagents/turns/turns.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Turns",
    ()=>Turns
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$turns$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/subagents/turns/items.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class Turns extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.items = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$turns$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Items"](this._client);
    }
    /**
     * Retrieves a turn belonging to this subagent. See
     * [subagent workflows](https://developers.openai.com/api/docs/guides/agents-api/multi-agent).
     *
     * @example
     * ```ts
     * const turn =
     *   await client.beta.agents.sessions.subagents.turns.retrieve(
     *     'turn_id',
     *     {
     *       session_id: 'session_id',
     *       subagent_id: 'subagent_id',
     *     },
     *   );
     * ```
     */ retrieve(turnID, params, options) {
        const { session_id, subagent_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/subagents/${subagent_id}/turns/${turnID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Lists all turns of this subagent, including turns after a resume. See
     * [subagent workflows](https://developers.openai.com/api/docs/guides/agents-api/multi-agent).
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const turn of client.beta.agents.sessions.subagents.turns.list(
     *   'subagent_id',
     *   { session_id: 'session_id' },
     * )) {
     *   // ...
     * }
     * ```
     */ list(subagentID, params, options) {
        const { session_id, ...query } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/subagents/${subagentID}/turns`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Turns.Items = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$subagents$2f$turns$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Items"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/traces.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Traces",
    ()=>Traces
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Traces extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    list(sessionID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${sessionID}/traces`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/turns/items.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Items",
    ()=>Items
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
;
class Items extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Lists items belonging to one root-agent turn, including its interactions with
     * subagents. See
     * [inspecting agent output](https://developers.openai.com/api/docs/guides/agents-api/observability).
     *
     * @example
     * ```ts
     * // Automatically fetches more pages as needed.
     * for await (const agentSessionItem of client.beta.agents.sessions.turns.items.list(
     *   'turn_id',
     *   { session_id: 'session_id' },
     * )) {
     *   // ...
     * }
     * ```
     */ list(turnID, params, options) {
        const { session_id, ...query } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/turns/${turnID}/items`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/turns/turns.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Turns",
    ()=>Turns
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$turns$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/sessions/turns/items.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
class Turns extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.items = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$turns$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Items"](this._client);
    }
    /**
     * Retrieves a turn's current status, timestamps, usage, and error. Returns 404 if
     * the turn does not belong to the session. See
     * [session turns](https://developers.openai.com/api/docs/guides/agents-api/sessions/manage#inspect-session-turns).
     *
     * @example
     * ```ts
     * const turn =
     *   await client.beta.agents.sessions.turns.retrieve(
     *     'turn_id',
     *     { session_id: 'session_id' },
     *   );
     * ```
     */ retrieve(turnID, params, options) {
        const { session_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${session_id}/turns/${turnID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(sessionID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/agents/sessions/${sessionID}/turns`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Turns.Items = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$sessions$2f$turns$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Items"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/vaults/credentials.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Credentials",
    ()=>Credentials
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Credentials extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Creates a vault credential. Secret values are write-only and are never returned.
     * See
     * [vaults](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults).
     *
     * @example
     * ```ts
     * const credential =
     *   await client.beta.agents.vaults.credentials.create(
     *     'vault_id',
     *     {
     *       auth: {
     *         access_token: 'access_token',
     *         mcp_server_url: 'mcp_server_url',
     *         type: 'mcp_oauth',
     *       },
     *       name: 'x',
     *     },
     *   );
     * ```
     */ create(vaultID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vaults/${vaultID}/credentials`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves vault credential metadata without returning secret values. See
     * [vaults](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults).
     *
     * @example
     * ```ts
     * const credential =
     *   await client.beta.agents.vaults.credentials.retrieve(
     *     'credential_id',
     *     { vault_id: 'vault_id' },
     *   );
     * ```
     */ retrieve(credentialID, params, options) {
        const { vault_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vaults/${vault_id}/credentials/${credentialID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Updates credential metadata or rotates its write-only secret. See
     * [vaults](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults).
     *
     * @example
     * ```ts
     * const credential =
     *   await client.beta.agents.vaults.credentials.update(
     *     'credential_id',
     *     {
     *       vault_id: 'vault_id',
     *       metadata: { environment: 'staging' },
     *     },
     *   );
     * ```
     */ update(credentialID, params, options) {
        const { vault_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vaults/${vault_id}/credentials/${credentialID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(vaultID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'metadata',
            'order',
            'status'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vaults/${vaultID}/credentials`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Deletes a vault credential. See
     * [vaults](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults).
     *
     * @example
     * ```ts
     * const credentialDeleted =
     *   await client.beta.agents.vaults.credentials.delete(
     *     'credential_id',
     *     { vault_id: 'vault_id' },
     *   );
     * ```
     */ delete(credentialID, params, options) {
        const { vault_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vaults/${vault_id}/credentials/${credentialID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/vaults/vaults.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Vaults",
    ()=>Vaults
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$vaults$2f$credentials$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/vaults/credentials.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
class Vaults extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.credentials = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$vaults$2f$credentials$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Credentials"](this._client);
    }
    /**
     * Creates a vault for the current project. See
     * [vaults](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults).
     *
     * @example
     * ```ts
     * const vault = await client.beta.agents.vaults.create();
     * ```
     */ create(body = {}, options) {
        return this._client.post('/vaults', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves a vault by its ID. See
     * [vaults](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults).
     *
     * @example
     * ```ts
     * const vault = await client.beta.agents.vaults.retrieve(
     *   'vault_id',
     * );
     * ```
     */ retrieve(vaultID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vaults/${vaultID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Updates the name or metadata of an active vault. Omitted fields remain
     * unchanged. See
     * [vaults](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults).
     *
     * @example
     * ```ts
     * const vault = await client.beta.agents.vaults.update(
     *   'vault_id',
     *   { name: 'Research vault' },
     * );
     * ```
     */ update(vaultID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vaults/${vaultID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'metadata',
            'order',
            'status'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/vaults', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Deletes a vault and all its credentials. See
     * [vaults](https://developers.openai.com/api/docs/guides/agents-api/tools/vaults).
     *
     * @example
     * ```ts
     * const vaultDeleted = await client.beta.agents.vaults.delete(
     *   'vault_id',
     * );
     * ```
     */ delete(vaultID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vaults/${vaultID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'agents=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Vaults.Credentials = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$vaults$2f$credentials$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Credentials"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/assistants.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Assistants",
    ()=>Assistants
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Assistants extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Create an assistant with a model and instructions.
     *
     * @deprecated
     */ create(body, options) {
        return this._client.post('/assistants', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Retrieves an assistant.
     *
     * @deprecated
     */ retrieve(assistantID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/assistants/${assistantID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Modifies an assistant.
     *
     * @deprecated
     */ update(assistantID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/assistants/${assistantID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'before',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/assistants', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Delete an assistant.
     *
     * @deprecated
     */ delete(assistantID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/assistants/${assistantID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/beta.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Beta",
    ()=>Beta
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$assistants$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/assistants.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$agents$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/agents/agents.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$chatkit$2f$chatkit$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/chatkit/chatkit.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$responses$2f$responses$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/responses/responses.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$threads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/threads/threads.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$realtime$2f$realtime$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/realtime/realtime.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
class Beta extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.realtime = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$realtime$2f$realtime$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Realtime"](this._client);
        this.agents = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$agents$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Agents"](this._client);
        this.responses = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$responses$2f$responses$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Responses"](this._client);
        this.chatkit = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$chatkit$2f$chatkit$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ChatKit"](this._client);
        this.assistants = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$assistants$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Assistants"](this._client);
        this.threads = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$threads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Threads"](this._client);
    }
}
// Frozen legacy SDK namespace contract; the model definitions remain at their existing owner.
Beta.Realtime = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$realtime$2f$realtime$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Realtime"];
Beta.Agents = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$agents$2f$agents$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Agents"];
Beta.Responses = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$responses$2f$responses$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Responses"];
Beta.ChatKit = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$chatkit$2f$chatkit$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ChatKit"];
Beta.Assistants = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$assistants$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Assistants"];
Beta.Threads = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$threads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Threads"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/chatkit/chatkit.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChatKit",
    ()=>ChatKit
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$chatkit$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/chatkit/sessions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$chatkit$2f$threads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/chatkit/threads.mjs [app-route] (ecmascript)");
;
;
;
;
;
class ChatKit extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.sessions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$chatkit$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sessions"](this._client);
        this.threads = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$chatkit$2f$threads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Threads"](this._client);
    }
}
ChatKit.Sessions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$chatkit$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sessions"];
ChatKit.Threads = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$chatkit$2f$threads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Threads"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/chatkit/sessions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sessions",
    ()=>Sessions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Sessions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create a ChatKit session.
     *
     * @example
     * ```ts
     * const chatSession =
     *   await client.beta.chatkit.sessions.create({
     *     user: 'x',
     *     workflow: { id: 'id' },
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/chatkit/sessions', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'chatkit_beta=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Cancel an active ChatKit session and return its most recent metadata.
     *
     * Cancelling prevents new requests from using the issued client secret.
     *
     * @example
     * ```ts
     * const chatSession =
     *   await client.beta.chatkit.sessions.cancel('cksess_123');
     * ```
     */ cancel(sessionID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/chatkit/sessions/${sessionID}/cancel`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'chatkit_beta=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/chatkit/threads.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Threads",
    ()=>Threads
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Threads extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieve a ChatKit thread by its identifier.
     *
     * @example
     * ```ts
     * const chatkitThread =
     *   await client.beta.chatkit.threads.retrieve('cthr_123');
     * ```
     */ retrieve(threadID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/chatkit/threads/${threadID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'chatkit_beta=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'before',
            'limit',
            'order',
            'user'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/chatkit/threads', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'chatkit_beta=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a ChatKit thread along with its items and stored attachments.
     *
     * @example
     * ```ts
     * const thread = await client.beta.chatkit.threads.delete(
     *   'cthr_123',
     * );
     * ```
     */ delete(threadID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/chatkit/threads/${threadID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'chatkit_beta=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    listItems(threadID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'before',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/chatkit/threads/${threadID}/items`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'chatkit_beta=v1'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/realtime/realtime.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Realtime",
    ()=>Realtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$realtime$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/realtime/sessions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$realtime$2f$transcription$2d$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/realtime/transcription-sessions.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Realtime extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.sessions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$realtime$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sessions"](this._client);
        this.transcriptionSessions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$realtime$2f$transcription$2d$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TranscriptionSessions"](this._client);
    }
}
Realtime.Sessions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$realtime$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sessions"];
Realtime.TranscriptionSessions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$realtime$2f$transcription$2d$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TranscriptionSessions"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/realtime/sessions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sessions",
    ()=>Sessions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
;
;
class Sessions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create an ephemeral API token for use in client-side applications with the
     * Realtime API. Can be configured with the same session parameters as the
     * `session.update` client event.
     *
     * It responds with a session object, plus a `client_secret` key which contains a
     * usable ephemeral API token that can be used to authenticate browser clients for
     * the Realtime API.
     *
     * @example
     * ```ts
     * const session =
     *   await client.beta.realtime.sessions.create();
     * ```
     */ create(body, options) {
        return this._client.post('/realtime/sessions', {
            body,
            ...options,
            headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                {
                    'OpenAI-Beta': 'assistants=v2'
                },
                options?.headers
            ]),
            __security: {
                bearerAuth: true
            }
        });
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/realtime/transcription-sessions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TranscriptionSessions",
    ()=>TranscriptionSessions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
;
;
class TranscriptionSessions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create an ephemeral API token for use in client-side applications with the
     * Realtime API specifically for realtime transcriptions. Can be configured with
     * the same session parameters as the `transcription_session.update` client event.
     *
     * It responds with a session object, plus a `client_secret` key which contains a
     * usable ephemeral API token that can be used to authenticate browser clients for
     * the Realtime API.
     *
     * @example
     * ```ts
     * const transcriptionSession =
     *   await client.beta.realtime.transcriptionSessions.create();
     * ```
     */ create(body, options) {
        return this._client.post('/realtime/transcription_sessions', {
            body,
            ...options,
            headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                {
                    'OpenAI-Beta': 'assistants=v2'
                },
                options?.headers
            ]),
            __security: {
                bearerAuth: true
            }
        });
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/responses/input-items.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InputItems",
    ()=>InputItems
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class InputItems extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    list(responseID, params = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(params, [
            'after',
            'betas',
            'include',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            params = {};
        }
        params = params;
        const { betas, ...query } = params ?? {};
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/responses/${responseID}/input_items?beta=true`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        ...betas?.toString() != null ? {
                            'openai-beta': betas?.toString()
                        } : undefined
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/responses/input-tokens.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InputTokens",
    ()=>InputTokens
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
;
;
class InputTokens extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Returns input token counts of the request.
     *
     * Returns an object with `object` set to `response.input_tokens` and an
     * `input_tokens` count.
     *
     * @example
     * ```ts
     * const response =
     *   await client.beta.responses.inputTokens.count();
     * ```
     */ count(params = {}, options) {
        const { betas, ...body } = params ?? {};
        return this._client.post('/responses/input_tokens?beta=true', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        ...betas?.toString() != null ? {
                            'openai-beta': betas?.toString()
                        } : undefined
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/responses/responses.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Responses",
    ()=>Responses
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$responses$2f$input$2d$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/responses/input-items.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$responses$2f$input$2d$tokens$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/responses/input-tokens.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Responses extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.inputItems = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$responses$2f$input$2d$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["InputItems"](this._client);
        this.inputTokens = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$responses$2f$input$2d$tokens$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["InputTokens"](this._client);
    }
    create(params, options) {
        const { betas, ...body } = params;
        return this._client.post('/responses?beta=true', Promise.resolve(options).then((options)=>withBodyFinalization({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        ...betas?.toString() != null ? {
                            'openai-beta': betas?.toString()
                        } : undefined
                    },
                    options?.headers
                ]),
                stream: params.stream ?? false,
                __security: {
                    bearerAuth: true
                }
            }, {
                streamFromBody: true
            })));
    }
    retrieve(responseID, params = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(params, [
            'betas',
            'include',
            'include_obfuscation',
            'starting_after',
            'stream'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            params = {};
        }
        params = params;
        const { betas, ...query } = params ?? {};
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/responses/${responseID}?beta=true`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        ...betas?.toString() != null ? {
                            'openai-beta': betas?.toString()
                        } : undefined
                    },
                    options?.headers
                ]),
                stream: params?.stream ?? false,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Deletes a model response with the given ID.
     *
     * @example
     * ```ts
     * await client.beta.responses.delete(
     *   'resp_677efb5139a88190b512bc3fef8e535d',
     * );
     * ```
     */ delete(responseID, params = {}, options) {
        const { betas } = params ?? {};
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/responses/${responseID}?beta=true`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*',
                        ...betas?.toString() != null ? {
                            'openai-beta': betas?.toString()
                        } : undefined
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Cancels a model response with the given ID. Only responses created with the
     * `background` parameter set to `true` can be cancelled.
     * [Learn more](https://developers.openai.com/api/docs/guides/background).
     *
     * @example
     * ```ts
     * const betaResponse = await client.beta.responses.cancel(
     *   'resp_677efb5139a88190b512bc3fef8e535d',
     * );
     * ```
     */ cancel(responseID, params = {}, options) {
        const { betas } = params ?? {};
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/responses/${responseID}/cancel?beta=true`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        ...betas?.toString() != null ? {
                            'openai-beta': betas?.toString()
                        } : undefined
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Compact a conversation. Returns a compacted response object.
     *
     * Learn when and how to compact long-running conversations in the
     * [conversation state guide](https://developers.openai.com/api/docs/guides/conversation-state#managing-the-context-window).
     * For ZDR-compatible compaction details, see
     * [Compaction (advanced)](https://developers.openai.com/api/docs/guides/conversation-state#compaction-advanced).
     *
     * @example
     * ```ts
     * const betaCompactedResponse =
     *   await client.beta.responses.compact({
     *     model: 'gpt-6.2-sol',
     *   });
     * ```
     */ compact(params, options) {
        const { betas, ...body } = params;
        return this._client.post('/responses/compact?beta=true', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        ...betas?.toString() != null ? {
                            'openai-beta': betas?.toString()
                        } : undefined
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Responses.InputItems = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$responses$2f$input$2d$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["InputItems"];
Responses.InputTokens = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$responses$2f$input$2d$tokens$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["InputTokens"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/threads/messages.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Messages",
    ()=>Messages
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Messages extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Create a message.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ create(threadID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${threadID}/messages`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Retrieve a message.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ retrieve(messageID, params, options) {
        const { thread_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${thread_id}/messages/${messageID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Modifies a message.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ update(messageID, params, options) {
        const { thread_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${thread_id}/messages/${messageID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(threadID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'before',
            'limit',
            'order',
            'run_id'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${threadID}/messages`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Deletes a message.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ delete(messageID, params, options) {
        const { thread_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${thread_id}/messages/${messageID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/threads/runs/runs.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Runs",
    ()=>Runs
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$runs$2f$steps$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/threads/runs/steps.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$assistant$2d$run$2d$polling$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/assistant-run-polling.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$AssistantStream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/AssistantStream.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Runs extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.steps = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$runs$2f$steps$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Steps"](this._client);
    }
    create(threadID, params, options) {
        const { include, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${threadID}/runs`, Promise.resolve(options).then((options)=>withBodyFinalization({
                query: {
                    include
                },
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                stream: params.stream ?? false,
                __synthesizeEventData: true,
                __security: {
                    bearerAuth: true
                }
            }, {
                streamFromBody: true
            })));
    }
    /**
     * A helper to create a run and poll until it reaches a terminal state.
     */ async createAndPoll(threadId, body, options) {
        const created = await this.create(threadId, body, options);
        return await this.poll(created.id, {
            thread_id: threadId
        }, options);
    }
    /**
     * Create a Run stream
     *
     * @deprecated use `stream` instead
     */ createAndStream(threadId, body, options) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$AssistantStream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AssistantStream"].createAssistantStream(threadId, this._client.beta.threads.runs, body, options);
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Retrieves a run.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ retrieve(runID, params, options) {
        const { thread_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${thread_id}/runs/${runID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Modifies a run.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ update(runID, params, options) {
        const { thread_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${thread_id}/runs/${runID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(threadID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'before',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${threadID}/runs`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Cancels a run that is `in_progress`.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ cancel(runID, params, options) {
        const { thread_id } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${thread_id}/runs/${runID}/cancel`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * A helper to poll a run status until it reaches a terminal state. More
     * information on Run lifecycles can be found here:
     * https://platform.openai.com/docs/assistants/how-it-works/runs-and-run-steps
     */ async poll(runId, params, options) {
        return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$assistant$2d$run$2d$polling$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pollAssistantRun"])(this, runId, params, options);
    }
    /**
     * Create a Run stream
     */ stream(threadId, body, options) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$AssistantStream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AssistantStream"].createAssistantStream(threadId, this._client.beta.threads.runs, body, options);
    }
    submitToolOutputs(runID, params, options) {
        const { thread_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${thread_id}/runs/${runID}/submit_tool_outputs`, Promise.resolve(options).then((options)=>withBodyFinalization({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                stream: params.stream ?? false,
                __synthesizeEventData: true,
                __security: {
                    bearerAuth: true
                }
            }, {
                streamFromBody: true
            })));
    }
    /**
     * A helper to submit tool outputs and poll the run to a terminal state.
     */ async submitToolOutputsAndPoll(runId, params, options) {
        const completed = await this.submitToolOutputs(runId, params, options);
        return await this.poll(completed.id, params, options);
    }
    /**
     * Submit the tool outputs from a previous run and stream the run to a terminal
     * state. More information on Run lifecycles can be found here:
     * https://platform.openai.com/docs/assistants/how-it-works/runs-and-run-steps
     */ submitToolOutputsStream(runId, params, options) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$AssistantStream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AssistantStream"].createToolAssistantStream(runId, this._client.beta.threads.runs, params, options);
    }
}
Runs.Steps = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$runs$2f$steps$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Steps"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/threads/runs/steps.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Steps",
    ()=>Steps
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
;
class Steps extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Retrieves a run step.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ retrieve(stepID, params, options) {
        const { thread_id, run_id, ...query } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${thread_id}/runs/${run_id}/steps/${stepID}`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Returns a list of run steps belonging to a run.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ list(runID, params, options) {
        const { thread_id, ...query } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${thread_id}/runs/${runID}/steps`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/threads/threads.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Threads",
    ()=>Threads
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$messages$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/threads/messages.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$runs$2f$runs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/threads/runs/runs.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$AssistantStream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/AssistantStream.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Threads extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.runs = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$runs$2f$runs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Runs"](this._client);
        this.messages = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$messages$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Messages"](this._client);
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Create a thread.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ create(body = {}, options) {
        return this._client.post('/threads', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Retrieves a thread.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ retrieve(threadID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${threadID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Modifies a thread.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ update(threadID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${threadID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * The Assistants API shut down on August 26, 2026.
     * [Migrate to Responses and Conversations](https://developers.openai.com/api/docs/assistants/migration).
     *
     * Historical operation — Delete a thread.
     *
     * @deprecated The Assistants API is deprecated in favor of the Responses API
     */ delete(threadID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/threads/${threadID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    createAndRun(body, options) {
        return this._client.post('/threads/runs', Promise.resolve(options).then((options)=>withBodyFinalization({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                stream: body.stream ?? false,
                __synthesizeEventData: true,
                __security: {
                    bearerAuth: true
                }
            }, {
                streamFromBody: true
            })));
    }
    /**
     * A helper to create a thread, start a run and then poll for a terminal state.
     * More information on Run lifecycles can be found here:
     * https://platform.openai.com/docs/assistants/how-it-works/runs-and-run-steps
     */ async createAndRunPoll(body, options) {
        const run = await this.createAndRun(body, options);
        return await this.runs.poll(run.id, {
            thread_id: run.thread_id
        }, options);
    }
    /**
     * Create a thread and stream the run back
     */ createAndRunStream(body, options) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$AssistantStream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AssistantStream"].createThreadAssistantStream(body, this._client.beta.threads, options);
    }
}
Threads.Runs = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$runs$2f$runs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Runs"];
Threads.Messages = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$threads$2f$messages$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Messages"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/chat.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Chat",
    ()=>Chat
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$completions$2f$completions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/completions/completions.mjs [app-route] (ecmascript) <locals>");
;
;
;
class Chat extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.completions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$completions$2f$completions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Completions"](this._client);
    }
}
Chat.Completions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$completions$2f$completions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Completions"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/completions/completions.mjs [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Completions",
    ()=>Completions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$completions$2f$messages$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/completions/messages.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ChatCompletionRunner$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/ChatCompletionRunner.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ChatCompletionStreamingRunner$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/ChatCompletionStreamingRunner.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ChatCompletionStream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/ChatCompletionStream.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$parser$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/parser.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$chat$2d$completions$2f$streaming$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/chat-completions/streaming.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Completions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.messages = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$completions$2f$messages$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Messages"](this._client);
    }
    create(body, options) {
        return this._client.post('/chat/completions', Promise.resolve(options).then((options)=>withBodyFinalization({
                body,
                ...options,
                stream: body.stream ?? false,
                __security: {
                    bearerAuth: true
                }
            }, {
                streamFromBody: true
            })))._thenUnwrap((result, props)=>props.options.stream ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$chat$2d$completions$2f$streaming$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeChatCompletionStream"])(result) : result);
    }
    /**
     * Get a chat completion stored with `store: true` or by default through your
     * project's
     * [API call logging setting](https://developers.openai.com/api/docs/guides/your-data#v1chatcompletions).
     *
     * @example
     * ```ts
     * const chatCompletion =
     *   await client.chat.completions.retrieve('completion_id');
     * ```
     */ retrieve(completionID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/chat/completions/${completionID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Update the `metadata` field of a stored chat completion. This is the only field
     * you can modify.
     *
     * @example
     * ```ts
     * const chatCompletion = await client.chat.completions.update(
     *   'completion_id',
     *   { metadata: { foo: 'string' } },
     * );
     * ```
     */ update(completionID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/chat/completions/${completionID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'metadata',
            'model',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/chat/completions', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a stored chat completion.
     *
     * @example
     * ```ts
     * const chatCompletionDeleted =
     *   await client.chat.completions.delete('completion_id');
     * ```
     */ delete(completionID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/chat/completions/${completionID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    parse(body, options) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$parser$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateInputTools"])(body.tools);
        return this._client.chat.completions.create(body, {
            ...options,
            __metadata: {
                ...options?.__metadata,
                helperMethod: 'chat.completions.parse'
            }
        })._thenUnwrap((completion)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$parser$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseChatCompletion"])(completion, body));
    }
    runTools(body, options) {
        if (body.stream) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ChatCompletionStreamingRunner$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ChatCompletionStreamingRunner"].runTools(this._client, body, options);
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ChatCompletionRunner$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ChatCompletionRunner"].runTools(this._client, body, options);
    }
    /**
     * Creates a chat completion stream
     */ stream(body, options) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ChatCompletionStream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ChatCompletionStream"].createChatCompletion(this._client, body, options);
    }
}
;
;
;
;
Completions.Messages = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$completions$2f$messages$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Messages"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/completions/index.mjs [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$completions$2f$completions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/completions/completions.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$completions$2f$messages$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/completions/messages.mjs [app-route] (ecmascript)");
;
;
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/completions/messages.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Messages",
    ()=>Messages
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Messages extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    list(completionID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/chat/completions/${completionID}/messages`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/index.mjs [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$chat$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/chat.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$completions$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/completions/index.mjs [app-route] (ecmascript) <locals>");
;
;
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/completions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Completions",
    ()=>Completions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Completions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    create(body, options) {
        return this._client.post('/completions', Promise.resolve(options).then((options)=>withBodyFinalization({
                body,
                ...options,
                stream: body.stream ?? false,
                __security: {
                    bearerAuth: true
                }
            }, {
                streamFromBody: true
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/containers/containers.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Containers",
    ()=>Containers
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$containers$2f$files$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/containers/files/files.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
class Containers extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.files = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$containers$2f$files$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Files"](this._client);
    }
    /**
     * Create Container
     */ create(body, options) {
        return this._client.post('/containers', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieve Container
     */ retrieve(containerID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/containers/${containerID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'name',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/containers', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete Container
     */ delete(containerID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/containers/${containerID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Containers.Files = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$containers$2f$files$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Files"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/containers/files/content.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Content",
    ()=>Content
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Content extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieve Container File Content
     */ retrieve(fileID, params, options) {
        const { container_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/containers/${container_id}/files/${fileID}/content`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: 'application/binary'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                },
                __binaryResponse: true
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/containers/files/files.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Files",
    ()=>Files
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$containers$2f$files$2f$content$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/containers/files/content.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Files extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.content = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$containers$2f$files$2f$content$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Content"](this._client);
    }
    /**
     * Create a Container File
     *
     * You can send either a multipart/form-data request with the raw file content, or
     * a JSON request with a file ID.
     */ create(containerID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/containers/${containerID}/files`, Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["maybeMultipartFormRequestOptions"])(withBodyFinalization({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, {
                finalizeMultipart: true
            }), this._client)));
    }
    /**
     * Retrieve Container File
     */ retrieve(fileID, params, options) {
        const { container_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/containers/${container_id}/files/${fileID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(containerID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/containers/${containerID}/files`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete Container File
     */ delete(fileID, params, options) {
        const { container_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/containers/${container_id}/files/${fileID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Files.Content = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$containers$2f$files$2f$content$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Content"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/content-provenance-checks.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ContentProvenanceChecks",
    ()=>ContentProvenanceChecks
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
;
;
class ContentProvenanceChecks extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Check whether an image or audio file contains known OpenAI provenance signals.
     * [Learn more about content provenance](https://developers.openai.com/api/docs/guides/content-provenance).
     *
     * If `not_detected`, it means the tool did not find supported signals in the
     * uploaded file. The content could still have been generated by OpenAI if the
     * metadata was stripped or has evidence of tampering, the watermark was degraded,
     * it comes from a legacy generation model, or it was created before provenance
     * signals were available. Content could also still be AI-generated by another
     * company's model, which the tool currently does not detect.
     */ create(body, options) {
        return this._client.post('/content_provenance_checks', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, this._client)));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/conversations/conversations.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Conversations",
    ()=>Conversations
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$conversations$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/conversations/items.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
;
class Conversations extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.items = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$conversations$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Items"](this._client);
    }
    /**
     * Create a conversation.
     */ create(body = {}, options) {
        return this._client.post('/conversations', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Get a conversation
     */ retrieve(conversationID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/conversations/${conversationID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Update a conversation
     */ update(conversationID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/conversations/${conversationID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a conversation. Items in the conversation will not be deleted.
     */ delete(conversationID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/conversations/${conversationID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Conversations.Items = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$conversations$2f$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Items"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/conversations/items.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Items",
    ()=>Items
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Items extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create items in a conversation with the given ID.
     */ create(conversationID, params, options) {
        const { include, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/conversations/${conversationID}/items`, Promise.resolve(options).then((options)=>({
                query: {
                    include
                },
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Get a single item from a conversation with the given IDs.
     */ retrieve(itemID, params, options) {
        const { conversation_id, ...query } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/conversations/${conversation_id}/items/${itemID}`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(conversationID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'include',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/conversations/${conversationID}/items`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete an item from a conversation with the given IDs.
     */ delete(itemID, params, options) {
        const { conversation_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/conversations/${conversation_id}/items/${itemID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/decisions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Decisions",
    ()=>Decisions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class Decisions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Use this endpoint to quickly answer classification or scoring questions about
     * some input. You can ask multiple questions in one request.
     */ create(body, options) {
        return this._client.post('/decisions', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/embeddings.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Embeddings",
    ()=>Embeddings
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$embeddings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/embeddings.mjs [app-route] (ecmascript)");
;
;
class Embeddings extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    create(body, options) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$embeddings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createEmbedding"])(this._client, body, options);
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/evals/evals.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Evals",
    ()=>Evals
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$evals$2f$runs$2f$runs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/evals/runs/runs.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class Evals extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.runs = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$evals$2f$runs$2f$runs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Runs"](this._client);
    }
    /**
     * Create the structure of an evaluation that can be used to test a model's
     * performance. An evaluation is a set of testing criteria and the config for a
     * data source, which dictates the schema of the data used in the evaluation. After
     * creating an evaluation, you can run it on different models and model parameters.
     * We support several types of graders and datasources. For more information, see
     * the [Evals guide](https://developers.openai.com/api/docs/guides/evals).
     *
     * The Evals API shut down on November 30, 2026.
     * [Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
     *
     * @deprecated The Evals API is deprecated. OpenAI scheduled its shutdown for November 30, 2026. Use Promptfoo instead.
     */ create(body, options) {
        return this._client.post('/evals', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Get an evaluation by ID.
     *
     * The Evals API shut down on November 30, 2026.
     * [Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
     *
     * @deprecated The Evals API is deprecated. OpenAI scheduled its shutdown for November 30, 2026. Use Promptfoo instead.
     */ retrieve(evalID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/evals/${evalID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Update certain properties of an evaluation.
     *
     * The Evals API shut down on November 30, 2026.
     * [Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
     *
     * @deprecated The Evals API is deprecated. OpenAI scheduled its shutdown for November 30, 2026. Use Promptfoo instead.
     */ update(evalID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/evals/${evalID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order',
            'order_by'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/evals', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete an evaluation.
     *
     * The Evals API shut down on November 30, 2026.
     * [Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
     *
     * @deprecated The Evals API is deprecated. OpenAI scheduled its shutdown for November 30, 2026. Use Promptfoo instead.
     */ delete(evalID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/evals/${evalID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Evals.Runs = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$evals$2f$runs$2f$runs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Runs"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/evals/runs/output-items.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OutputItems",
    ()=>OutputItems
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class OutputItems extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Get an evaluation run output item by ID.
     *
     * The Evals API shut down on November 30, 2026.
     * [Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
     *
     * @deprecated The Evals API is deprecated. OpenAI scheduled its shutdown for November 30, 2026. Use Promptfoo instead.
     */ retrieve(outputItemID, params, options) {
        const { eval_id, run_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/evals/${eval_id}/runs/${run_id}/output_items/${outputItemID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Get a list of output items for an evaluation run.
     *
     * The Evals API shut down on November 30, 2026.
     * [Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
     *
     * @deprecated The Evals API is deprecated. OpenAI scheduled its shutdown for November 30, 2026. Use Promptfoo instead.
     */ list(runID, params, options) {
        const { eval_id, ...query } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/evals/${eval_id}/runs/${runID}/output_items`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/evals/runs/runs.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Runs",
    ()=>Runs
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$evals$2f$runs$2f$output$2d$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/evals/runs/output-items.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class Runs extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.outputItems = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$evals$2f$runs$2f$output$2d$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OutputItems"](this._client);
    }
    /**
     * Kicks off a new run for a given evaluation, specifying the data source, and what
     * model configuration to use to test. The datasource will be validated against the
     * schema specified in the config of the evaluation.
     *
     * The Evals API shut down on November 30, 2026.
     * [Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
     *
     * @deprecated The Evals API is deprecated. OpenAI scheduled its shutdown for November 30, 2026. Use Promptfoo instead.
     */ create(evalID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/evals/${evalID}/runs`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Get an evaluation run by ID.
     *
     * The Evals API shut down on November 30, 2026.
     * [Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
     *
     * @deprecated The Evals API is deprecated. OpenAI scheduled its shutdown for November 30, 2026. Use Promptfoo instead.
     */ retrieve(runID, params, options) {
        const { eval_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/evals/${eval_id}/runs/${runID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(evalID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order',
            'status'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/evals/${evalID}/runs`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete an eval run.
     *
     * The Evals API shut down on November 30, 2026.
     * [Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
     *
     * @deprecated The Evals API is deprecated. OpenAI scheduled its shutdown for November 30, 2026. Use Promptfoo instead.
     */ delete(runID, params, options) {
        const { eval_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/evals/${eval_id}/runs/${runID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Cancel an ongoing evaluation run.
     *
     * The Evals API shut down on November 30, 2026.
     * [Migrate to Promptfoo](https://developers.openai.com/cookbook/examples/evaluation/moving-from-openai-evals-to-promptfoo).
     *
     * @deprecated The Evals API is deprecated. OpenAI scheduled its shutdown for November 30, 2026. Use Promptfoo instead.
     */ cancel(runID, params, options) {
        const { eval_id } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/evals/${eval_id}/runs/${runID}/cancel`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Runs.OutputItems = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$evals$2f$runs$2f$output$2d$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OutputItems"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/files.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Files",
    ()=>Files
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$file$2d$processing$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/file-processing.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
class Files extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Upload a file that can be used across various endpoints. Individual files can be
     * up to 512 MB, and each project can store up to 2.5 TB of files in total. There
     * is no organization-wide storage limit. Uploads to this endpoint are rate-limited
     * to 1,000 requests per minute per authenticated user.
     *
     * - The Assistants API supports files up to 2 million tokens and of specific file
     *   types. See the
     *   [Assistants Tools guide](https://developers.openai.com/api/docs/guides/tools)
     *   for details.
     * - The Fine-tuning API only supports `.jsonl` files. The input also has certain
     *   required formats for fine-tuning
     *   [chat](https://developers.openai.com/api/docs/guides/supervised-fine-tuning#formatting-your-data)
     *   or
     *   [completions](https://developers.openai.com/api/docs/guides/supervised-fine-tuning#formatting-your-data)
     *   models.
     * - The Batch API only supports `.jsonl` files up to 200 MB in size. The input
     *   also has a specific required
     *   [format](https://developers.openai.com/api/docs/guides/batch#1-prepare-your-batch-file).
     * - For Retrieval or `file_search` ingestion, upload files here first. If you need
     *   to attach multiple uploaded files to the same vector store, use
     *   [`/vector_stores/{vector_store_id}/file_batches`](https://developers.openai.com/api/reference/resources/vector_stores/subresources/file_batches/methods/create)
     *   instead of attaching them one by one. Vector store attachment has separate
     *   limits from file upload, including 2,000 attached files per minute per
     *   organization.
     *
     * Please [contact us](https://help.openai.com/) if you need to increase these
     * storage limits.
     */ create(body, options) {
        return this._client.post('/files', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, this._client)));
    }
    /**
     * Returns information about a specific file.
     */ retrieve(fileID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/files/${fileID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order',
            'purpose'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/files', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a file and remove it from all vector stores.
     */ delete(fileID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/files/${fileID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Returns a response containing the contents of the specified file.
     */ content(fileID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/files/${fileID}/content`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: 'application/binary'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                },
                __binaryResponse: true
            })));
    }
    /**
     * Waits for the given file to be processed, default timeout is 30 mins.
     */ async waitForProcessing(id, { pollInterval = 5000, maxWait = 30 * 60 * 1000 } = {}) {
        return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$file$2d$processing$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["waitForFileProcessing"])(this, id, pollInterval, maxWait);
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/alpha/alpha.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Alpha",
    ()=>Alpha
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$alpha$2f$graders$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/alpha/graders.mjs [app-route] (ecmascript)");
;
;
;
class Alpha extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.graders = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$alpha$2f$graders$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Graders"](this._client);
    }
}
Alpha.Graders = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$alpha$2f$graders$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Graders"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/alpha/graders.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Graders",
    ()=>Graders
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class Graders extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * This operation shut down for self-serve fine-tuning on December 15, 2026.
     * Existing fine-tuned models can serve requests until their base model shuts down.
     * See the
     * [fine-tuning deprecation notice](https://developers.openai.com/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).
     *
     * Run a grader.
     *
     * @deprecated
     */ run(body, options) {
        return this._client.post('/fine_tuning/alpha/graders/run', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * This operation shut down for self-serve fine-tuning on December 15, 2026.
     * Existing fine-tuned models can serve requests until their base model shuts down.
     * See the
     * [fine-tuning deprecation notice](https://developers.openai.com/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).
     *
     * Validate a grader.
     *
     * @deprecated
     */ validate(body, options) {
        return this._client.post('/fine_tuning/alpha/graders/validate', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/checkpoints/checkpoints.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Checkpoints",
    ()=>Checkpoints
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$checkpoints$2f$permissions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/checkpoints/permissions.mjs [app-route] (ecmascript)");
;
;
;
class Checkpoints extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.permissions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$checkpoints$2f$permissions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Permissions"](this._client);
    }
}
Checkpoints.Permissions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$checkpoints$2f$permissions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Permissions"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/checkpoints/permissions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Permissions",
    ()=>Permissions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Permissions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * This operation shut down for self-serve fine-tuning on December 15, 2026.
     * Existing fine-tuned models can serve requests until their base model shuts down.
     * See the
     * [fine-tuning deprecation notice](https://developers.openai.com/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).
     *
     * **NOTE:** Calling this endpoint requires an
     * [admin API key](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/admin_api_keys).
     *
     * This enables organization owners to share fine-tuned models with other projects
     * in their organization.
     *
     * @deprecated
     */ create(fineTunedModelCheckpoint, body, options) {
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/fine_tuning/checkpoints/${fineTunedModelCheckpoint}/permissions`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Page"], Promise.resolve(options).then((options)=>({
                body,
                method: 'post',
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    retrieve(fineTunedModelCheckpoint, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order',
            'project_id'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/fine_tuning/checkpoints/${fineTunedModelCheckpoint}/permissions`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    list(fineTunedModelCheckpoint, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order',
            'project_id'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/fine_tuning/checkpoints/${fineTunedModelCheckpoint}/permissions`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
    /**
     * This operation shut down for self-serve fine-tuning on December 15, 2026.
     * Existing fine-tuned models can serve requests until their base model shuts down.
     * See the
     * [fine-tuning deprecation notice](https://developers.openai.com/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).
     *
     * **NOTE:** This endpoint requires an
     * [admin API key](https://developers.openai.com/api/reference/resources/admin/subresources/organization/subresources/admin_api_keys).
     *
     * Organization owners can use this endpoint to delete a permission for a
     * fine-tuned model checkpoint.
     *
     * @deprecated
     */ delete(permissionID, params, options) {
        const { fine_tuned_model_checkpoint } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/fine_tuning/checkpoints/${fine_tuned_model_checkpoint}/permissions/${permissionID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    adminAPIKeyAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/fine-tuning.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FineTuning",
    ()=>FineTuning
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$methods$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/methods.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$alpha$2f$alpha$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/alpha/alpha.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$checkpoints$2f$checkpoints$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/checkpoints/checkpoints.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$jobs$2f$jobs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/jobs/jobs.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
class FineTuning extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.methods = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$methods$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Methods"](this._client);
        this.jobs = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$jobs$2f$jobs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Jobs"](this._client);
        this.checkpoints = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$checkpoints$2f$checkpoints$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Checkpoints"](this._client);
        this.alpha = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$alpha$2f$alpha$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Alpha"](this._client);
    }
}
FineTuning.Methods = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$methods$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Methods"];
FineTuning.Jobs = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$jobs$2f$jobs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Jobs"];
FineTuning.Checkpoints = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$checkpoints$2f$checkpoints$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Checkpoints"];
FineTuning.Alpha = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$alpha$2f$alpha$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Alpha"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/jobs/checkpoints.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Checkpoints",
    ()=>Checkpoints
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class Checkpoints extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    list(fineTuningJobID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/fine_tuning/jobs/${fineTuningJobID}/checkpoints`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/jobs/jobs.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Jobs",
    ()=>Jobs
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$jobs$2f$checkpoints$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/jobs/checkpoints.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class Jobs extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.checkpoints = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$jobs$2f$checkpoints$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Checkpoints"](this._client);
    }
    /**
     * This operation shut down for self-serve fine-tuning on December 15, 2026.
     * Existing fine-tuned models can serve requests until their base model shuts down.
     * See the
     * [fine-tuning deprecation notice](https://developers.openai.com/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).
     *
     * Creates a fine-tuning job which begins the process of creating a new model from
     * a given dataset.
     *
     * Response includes details of the enqueued job including job status and the name
     * of the fine-tuned models once complete.
     *
     * [Learn more about fine-tuning](https://developers.openai.com/api/docs/guides/model-optimization)
     *
     * @deprecated
     */ create(body, options) {
        return this._client.post('/fine_tuning/jobs', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * This operation shut down for self-serve fine-tuning on December 15, 2026.
     * Existing fine-tuned models can serve requests until their base model shuts down.
     * See the
     * [fine-tuning deprecation notice](https://developers.openai.com/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).
     *
     * Get info about a fine-tuning job.
     *
     * [Learn more about fine-tuning](https://developers.openai.com/api/docs/guides/model-optimization)
     *
     * @deprecated
     */ retrieve(fineTuningJobID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/fine_tuning/jobs/${fineTuningJobID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'metadata'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/fine_tuning/jobs', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * This operation shut down for self-serve fine-tuning on December 15, 2026.
     * Existing fine-tuned models can serve requests until their base model shuts down.
     * See the
     * [fine-tuning deprecation notice](https://developers.openai.com/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).
     *
     * Immediately cancel a fine-tune job.
     *
     * @deprecated
     */ cancel(fineTuningJobID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/fine_tuning/jobs/${fineTuningJobID}/cancel`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    listEvents(fineTuningJobID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/fine_tuning/jobs/${fineTuningJobID}/events`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * This operation shut down for self-serve fine-tuning on December 15, 2026.
     * Existing fine-tuned models can serve requests until their base model shuts down.
     * See the
     * [fine-tuning deprecation notice](https://developers.openai.com/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).
     *
     * Pause a fine-tune job.
     *
     * @deprecated
     */ pause(fineTuningJobID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/fine_tuning/jobs/${fineTuningJobID}/pause`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * This operation shut down for self-serve fine-tuning on December 15, 2026.
     * Existing fine-tuned models can serve requests until their base model shuts down.
     * See the
     * [fine-tuning deprecation notice](https://developers.openai.com/api/docs/deprecations#update-to-openais-self-serve-fine-tuning).
     *
     * Resume a fine-tune job.
     *
     * @deprecated
     */ resume(fineTuningJobID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/fine_tuning/jobs/${fineTuningJobID}/resume`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Jobs.Checkpoints = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$jobs$2f$checkpoints$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Checkpoints"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/methods.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Methods",
    ()=>Methods
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class Methods extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/graders/grader-models.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GraderModels",
    ()=>GraderModels
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class GraderModels extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/graders/graders.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Graders",
    ()=>Graders
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$graders$2f$grader$2d$models$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/graders/grader-models.mjs [app-route] (ecmascript)");
;
;
;
class Graders extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.graderModels = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$graders$2f$grader$2d$models$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GraderModels"](this._client);
    }
}
Graders.GraderModels = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$graders$2f$grader$2d$models$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GraderModels"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/images.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Images",
    ()=>Images
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Images extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Image variations retired on May 12, 2026. Requests return HTTP 410. Use
     * [image edits](https://developers.openai.com/api/reference/resources/images/methods/edit)
     * with `gpt-image-2.6-flare`, a source image and a prompt describing the
     * variation. Decode `data[0].b64_json` to save the image. The schemas below
     * describe the historical contract.
     *
     * @deprecated
     */ createVariation(body, options) {
        return this._client.post('/images/variations', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, this._client)));
    }
    edit(body, options) {
        return this._client.post('/images/edits', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])(withBodyFinalization(((requestOptions)=>{
                const omitNulls = (value, paths)=>{
                    if (value === null || typeof value !== 'object' || Array.isArray(value)) return value;
                    return Object.fromEntries(Object.entries(value).map(([key, field])=>{
                        const selected = paths.filter((path)=>path[0] === key);
                        if (field === null && selected.some((path)=>path.length === 1)) return [
                            key,
                            undefined
                        ];
                        const children = selected.filter((path)=>path.length > 1).map((path)=>path.slice(1));
                        return [
                            key,
                            children.length === 0 ? field : omitNulls(field, children)
                        ];
                    }));
                };
                return {
                    ...requestOptions,
                    body: omitNulls(requestOptions.body ?? {}, [
                        [
                            'safety_identifier'
                        ],
                        [
                            'complexity'
                        ],
                        [
                            'frame_count'
                        ],
                        [
                            'frame_duration_ms'
                        ],
                        [
                            'svg'
                        ],
                        [
                            'svg',
                            'reasoning'
                        ]
                    ])
                };
            })({
                body,
                ...options,
                stream: body.stream ?? false,
                __metadata: {
                    ...options?.__metadata,
                    ...body.model == null ? {} : {
                        model: body.model
                    }
                },
                __security: {
                    bearerAuth: true
                }
            }), {
                streamFromBody: true
            }), this._client)));
    }
    generate(body, options) {
        return this._client.post('/images/generations', Promise.resolve(options).then((options)=>withBodyFinalization({
                body,
                ...options,
                stream: body.stream ?? false,
                __security: {
                    bearerAuth: true
                }
            }, {
                streamFromBody: true
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/index.mjs [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$chat$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/chat/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$admin$2f$admin$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/admin/admin.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$audio$2f$audio$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/audio/audio.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$batches$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/batches.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$beta$2f$beta$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/beta/beta.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$completions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/completions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$containers$2f$containers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/containers/containers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$content$2d$provenance$2d$checks$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/content-provenance-checks.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$conversations$2f$conversations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/conversations/conversations.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$decisions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/decisions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$embeddings$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/embeddings.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$evals$2f$evals$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/evals/evals.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/files.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$fine$2d$tuning$2f$fine$2d$tuning$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/fine-tuning/fine-tuning.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$graders$2f$graders$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/graders/graders.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$images$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/images.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$live$2f$live$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/live/live.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$models$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/models.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$moderations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/moderations.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$realtime$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/realtime/realtime.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$responses$2f$responses$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/responses/responses.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$safety$2f$safety$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/safety/safety.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$skills$2f$skills$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/skills/skills.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$uploads$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/uploads/uploads.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$vector$2d$stores$2f$vector$2d$stores$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/vector-stores/vector-stores.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$videos$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/videos.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$webhooks$2f$webhooks$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/webhooks/webhooks.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/live/forks/forks.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Forks",
    ()=>Forks
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class Forks extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/live/live.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Live",
    ()=>Live
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$live$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/live/sessions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$live$2f$forks$2f$forks$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/live/forks/forks.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$live$2f$sideband$2f$sideband$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/live/sideband/sideband.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
class Live extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.sideband = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$live$2f$sideband$2f$sideband$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sideband"](this._client);
        this.forks = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$live$2f$forks$2f$forks$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Forks"](this._client);
        this.sessions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$live$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sessions"](this._client);
    }
    /**
     * Create a Live WebRTC session. Start with the
     * [Live prompting guide](https://developers.openai.com/api/docs/guides/live-prompting).
     *
     * For video input on supported models, add a video track alongside audio on the
     * same WebRTC peer connection before calling `createOffer()`. Keep H.264 enabled
     * and pass the offer in `transport.sdp`. To start video later, negotiate a
     * `sendonly` video transceiver in the initial offer and attach the track with
     * `replaceTrack()`.
     *
     * @example
     * ```ts
     * const live = await client.live.create({
     *   session: { model: 'gpt-live-1.2' },
     *   transport: { sdp: 'x', type: 'webrtc' },
     * });
     * ```
     */ create(body, options) {
        return this._client.post('/live/sessions', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Live.Sideband = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$live$2f$sideband$2f$sideband$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sideband"];
Live.Forks = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$live$2f$forks$2f$forks$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Forks"];
Live.Sessions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$live$2f$sessions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Sessions"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/live/sessions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sessions",
    ()=>Sessions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Sessions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Accept an incoming SIP call. Supply session with type live, the model, and
     * startup configuration. Before accepting calls, follow the
     * [Live prompting guide](https://developers.openai.com/api/docs/guides/live-prompting)
     * to write frontend conversation instructions and a separate backend prompt. SIP
     * media format is negotiated; omit audio.format.
     *
     * @example
     * ```ts
     * await client.live.sessions.accept('session_id', {
     *   session: { model: 'gpt-live-1.2', type: 'live' },
     * });
     * ```
     */ accept(sessionID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/live/sessions/${sessionID}/accept`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Get Live session content
     *
     * @example
     * ```ts
     * const response =
     *   await client.live.sessions.downloadRecording('live_SQ');
     *
     * const content = await response.blob();
     * console.log(content);
     * ```
     */ downloadRecording(sessionID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/live/sessions/${sessionID}/content`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: 'application/binary'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                },
                __binaryResponse: true
            })));
    }
    /**
     * Fork a stored Live session onto a new WebRTC connection.
     *
     * @example
     * ```ts
     * const response = await client.live.sessions.fork(
     *   'session_id',
     *   { transport: { sdp: 'x', type: 'webrtc' } },
     * );
     * ```
     */ fork(sessionID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/live/sessions/${sessionID}/fork`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * End a SIP call identified by session_id.
     *
     * @example
     * ```ts
     * await client.live.sessions.hangup('session_id');
     * ```
     */ hangup(sessionID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/live/sessions/${sessionID}/hangup`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Transfer a SIP call to another destination. Supply a nonblank target_uri for the
     * SIP Refer-To header.
     *
     * @example
     * ```ts
     * await client.live.sessions.refer('session_id', {
     *   target_uri: 'tel:+14155550123',
     * });
     * ```
     */ refer(sessionID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/live/sessions/${sessionID}/refer`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Reject an incoming SIP call. Send a required SIP rejection status_code between
     * 300 and 699.
     *
     * @example
     * ```ts
     * await client.live.sessions.reject('session_id', {
     *   status_code: 486,
     * });
     * ```
     */ reject(sessionID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/live/sessions/${sessionID}/reject`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/live/sideband/sideband.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sideband",
    ()=>Sideband
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class Sideband extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/models.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Models",
    ()=>Models
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Models extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Retrieves a model instance, providing basic information about the model such as
     * the owner and permissioning.
     */ retrieve(model, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/models/${model}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Lists the currently available models, and provides basic information about each
     * one such as the owner and availability.
     */ list(options) {
        return this._client.getAPIList('/models', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Page"], Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a fine-tuned model. You must have the Owner role in your organization to
     * delete a model.
     */ delete(model, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/models/${model}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/moderations.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Moderations",
    ()=>Moderations
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class Moderations extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Classifies if text and/or image inputs are potentially harmful. Learn more in
     * the
     * [moderation guide](https://developers.openai.com/api/docs/guides/moderation).
     */ create(body, options) {
        return this._client.post('/moderations', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/realtime/calls.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Calls",
    ()=>Calls
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$multipart$2d$encoding$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/multipart-encoding.mjs [app-route] (ecmascript)");
;
;
;
;
class Calls extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create a new Realtime API call over WebRTC and receive the SDP answer needed to
     * complete the peer connection.
     *
     * The example uses manual turns for live transcription. After each turn, send
     * `input_audio_buffer.commit` and then `response.create` to trigger a reply. For
     * automatic replies, omit the optional input transcription and turn detection
     * settings.
     *
     * @example
     * ```ts
     * await client.realtime.calls.create({
     *   sdp: '<SDP offer from RTCPeerConnection.createOffer()>',
     *   session: {
     *     type: 'realtime',
     *     model: 'gpt-realtime-2.1',
     *     audio: {
     *       input: {
     *         transcription: {
     *           model: 'gpt-live-transcribe',
     *           languages: ['en'],
     *         },
     *         turn_detection: null,
     *       },
     *     },
     *   },
     * });
     * ```
     */ create(body, options) {
        return this._client.post('/realtime/calls', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$multipart$2d$encoding$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["encodedMultipartFormRequestOptions"])({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: 'application/sdp'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                },
                __binaryResponse: true
            }, this._client, {
                sdp: {
                    content_type: 'application/sdp',
                    json: false
                },
                session: {
                    content_type: 'application/json',
                    json: true
                }
            }, 'sdp')));
    }
    /**
     * Accept an incoming SIP call and configure the realtime session that will handle
     * it.
     *
     * The example uses manual turns for live transcription. Connect to the call over
     * the sideband WebSocket. After each turn, send `input_audio_buffer.commit` and
     * then `response.create` to trigger a reply. For automatic replies, omit the
     * optional input transcription and turn detection settings.
     *
     * @example
     * ```ts
     * await client.realtime.calls.accept('call_id', {
     *   type: 'realtime',
     *   audio: {
     *     input: {
     *       transcription: {
     *         model: 'gpt-live-transcribe',
     *         languages: ['en'],
     *       },
     *       turn_detection: null,
     *     },
     *   },
     *   model: 'gpt-realtime-2.1',
     * });
     * ```
     */ accept(callID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/realtime/calls/${callID}/accept`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * End an active Realtime API call, whether it was initiated over SIP or WebRTC.
     *
     * @example
     * ```ts
     * await client.realtime.calls.hangup('call_id');
     * ```
     */ hangup(callID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/realtime/calls/${callID}/hangup`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Transfer an active SIP call to a new destination using the SIP REFER verb.
     *
     * @example
     * ```ts
     * await client.realtime.calls.refer('call_id', {
     *   target_uri: 'tel:+14155550123',
     * });
     * ```
     */ refer(callID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/realtime/calls/${callID}/refer`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Decline an incoming SIP call by returning a SIP status code to the caller.
     *
     * @example
     * ```ts
     * await client.realtime.calls.reject('call_id');
     * ```
     */ reject(callID, body = {}, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/realtime/calls/${callID}/reject`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/realtime/client-secrets.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ClientSecrets",
    ()=>ClientSecrets
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class ClientSecrets extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create a Realtime client secret with an associated session configuration.
     *
     * Client secrets are short-lived tokens that can be passed to a client app, such
     * as a web frontend or mobile client, which grants access to the Realtime API
     * without leaking your main API key. You can configure a custom TTL for each
     * client secret.
     *
     * You can also attach session configuration options to the client secret, which
     * will be applied to any sessions created using that client secret, but these can
     * also be overridden by the client connection.
     *
     * [Learn more about authentication with client secrets over WebRTC](https://developers.openai.com/api/docs/guides/realtime-webrtc).
     *
     * Returns the created client secret and the effective session object. The client
     * secret is a string that looks like `ek_1234`.
     *
     * The example uses manual turns for live transcription. After each turn, send
     * `input_audio_buffer.commit` and then `response.create` to trigger a reply. For
     * automatic replies, omit the optional input transcription and turn detection
     * settings.
     *
     * @example
     * ```ts
     * const clientSecret =
     *   await client.realtime.clientSecrets.create({
     *     session: {
     *       type: 'realtime',
     *       model: 'gpt-realtime-2.1',
     *       audio: {
     *         input: {
     *           transcription: {
     *             model: 'gpt-live-transcribe',
     *             languages: ['en'],
     *           },
     *           turn_detection: null,
     *         },
     *       },
     *     },
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/realtime/client_secrets', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/realtime/realtime.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Realtime",
    ()=>Realtime
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$calls$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/realtime/calls.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$client$2d$secrets$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/realtime/client-secrets.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$translations$2f$translations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/realtime/translations/translations.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
class Realtime extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.clientSecrets = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$client$2d$secrets$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ClientSecrets"](this._client);
        this.calls = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$calls$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Calls"](this._client);
        this.translations = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$translations$2f$translations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Translations"](this._client);
    }
}
Realtime.ClientSecrets = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$client$2d$secrets$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ClientSecrets"];
Realtime.Calls = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$calls$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Calls"];
Realtime.Translations = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$translations$2f$translations$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Translations"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/realtime/translations/client-secrets.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ClientSecrets",
    ()=>ClientSecrets
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class ClientSecrets extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create a Realtime translation client secret with an associated translation
     * session configuration.
     *
     * Client secrets are short-lived tokens that can be passed to a client app, such
     * as a web frontend or mobile client, which grants access to the Realtime
     * Translation API without leaking your main API key. You can configure a custom
     * TTL for each client secret.
     *
     * Returns the created client secret and the effective translation session object.
     * The client secret is a string that looks like `ek_1234`.
     *
     * @example
     * ```ts
     * const realtimeTranslationClientSecretCreateResponse =
     *   await client.realtime.translations.clientSecrets.create(
     *     { session: { model: 'model' } },
     *   );
     * ```
     */ create(body, options) {
        return this._client.post('/realtime/translations/client_secrets', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/realtime/translations/translations.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Translations",
    ()=>Translations
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$translations$2f$client$2d$secrets$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/realtime/translations/client-secrets.mjs [app-route] (ecmascript)");
;
;
;
class Translations extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.clientSecrets = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$translations$2f$client$2d$secrets$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ClientSecrets"](this._client);
    }
}
Translations.ClientSecrets = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$realtime$2f$translations$2f$client$2d$secrets$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ClientSecrets"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/responses/input-items.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InputItems",
    ()=>InputItems
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
class InputItems extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    list(responseID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'include',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/responses/${responseID}/input_items`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/responses/input-tokens.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InputTokens",
    ()=>InputTokens
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class InputTokens extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Returns input token counts of the request.
     *
     * Returns an object with `object` set to `response.input_tokens` and an
     * `input_tokens` count.
     *
     * @example
     * ```ts
     * const response = await client.responses.inputTokens.count();
     * ```
     */ count(body = {}, options) {
        return this._client.post('/responses/input_tokens', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/responses/responses.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Responses",
    ()=>Responses
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$responses$2f$input$2d$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/responses/input-items.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$responses$2f$input$2d$tokens$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/responses/input-tokens.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ResponsesParser$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/ResponsesParser.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$responses$2f$ResponseStream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/responses/ResponseStream.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Responses extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.inputItems = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$responses$2f$input$2d$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["InputItems"](this._client);
        this.inputTokens = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$responses$2f$input$2d$tokens$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["InputTokens"](this._client);
    }
    create(body, options) {
        return this._client.post('/responses', Promise.resolve(options).then((options)=>withBodyFinalization({
                body,
                ...options,
                stream: body.stream ?? false,
                __security: {
                    bearerAuth: true
                }
            }, {
                streamFromBody: true
            })))._thenUnwrap((rsp)=>{
            if ('object' in rsp && rsp.object === 'response') {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ResponsesParser$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addOutputText"])(rsp);
            }
            return rsp;
        });
    }
    retrieve(responseID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'include',
            'include_obfuscation',
            'starting_after',
            'stream'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/responses/${responseID}`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                stream: query?.stream ?? false,
                __security: {
                    bearerAuth: true
                }
            })))._thenUnwrap((rsp)=>{
            if ('object' in rsp && rsp.object === 'response') {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ResponsesParser$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addOutputText"])(rsp);
            }
            return rsp;
        });
    }
    /**
     * Deletes a model response with the given ID.
     *
     * @example
     * ```ts
     * await client.responses.delete(
     *   'resp_677efb5139a88190b512bc3fef8e535d',
     * );
     * ```
     */ delete(responseID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/responses/${responseID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: '*/*'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Cancels a model response with the given ID. Only responses created with the
     * `background` parameter set to `true` can be cancelled.
     * [Learn more](https://developers.openai.com/api/docs/guides/background).
     *
     * @example
     * ```ts
     * const response = await client.responses.cancel(
     *   'resp_677efb5139a88190b512bc3fef8e535d',
     * );
     * ```
     */ cancel(responseID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/responses/${responseID}/cancel`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Compact a conversation. Returns a compacted response object.
     *
     * Learn when and how to compact long-running conversations in the
     * [conversation state guide](https://developers.openai.com/api/docs/guides/conversation-state#managing-the-context-window).
     * For ZDR-compatible compaction details, see
     * [Compaction (advanced)](https://developers.openai.com/api/docs/guides/conversation-state#compaction-advanced).
     *
     * @example
     * ```ts
     * const compactedResponse = await client.responses.compact({
     *   model: 'gpt-6.2-sol',
     * });
     * ```
     */ compact(body, options) {
        return this._client.post('/responses/compact', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /** Parses completed text using the last format update or the local `parseAs` option. */ parse(body, options) {
        const { getTextFormat, requestOptions } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ResponsesParser$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveResponseParseOptions"])(body, options);
        return this._client.responses.create(body, requestOptions)._thenUnwrap((response, { options: prepared })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$ResponsesParser$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseResponse"])(response, body, getTextFormat(prepared)));
    }
    /** Creates a response stream with the same local parsing options as `parse()`. */ stream(body, options) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$responses$2f$ResponseStream$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ResponseStream"].createResponse(this._client, body, options);
    }
}
Responses.InputItems = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$responses$2f$input$2d$items$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["InputItems"];
Responses.InputTokens = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$responses$2f$input$2d$tokens$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["InputTokens"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/safety/alerts.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Alerts",
    ()=>Alerts
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class Alerts extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Get a safety alert belonging to the authenticated API project.
     */ retrieve(id, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/safety/alerts/${id}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/safety/cases.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Cases",
    ()=>Cases
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
class Cases extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Get a safety case by ID.
     */ retrieve(id, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/safety/cases/${id}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/safety/safety.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Safety",
    ()=>Safety
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$safety$2f$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/safety/alerts.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$safety$2f$cases$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/safety/cases.mjs [app-route] (ecmascript)");
;
;
;
;
;
class Safety extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.cases = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$safety$2f$cases$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Cases"](this._client);
        this.alerts = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$safety$2f$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Alerts"](this._client);
    }
}
Safety.Cases = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$safety$2f$cases$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Cases"];
Safety.Alerts = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$safety$2f$alerts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Alerts"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/skills/content.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Content",
    ()=>Content
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Content extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Download a skill zip bundle by its ID.
     */ retrieve(skillID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/skills/${skillID}/content`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: 'application/binary'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                },
                __binaryResponse: true
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/skills/skills.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Skills",
    ()=>Skills
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$skills$2f$content$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/skills/content.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$skills$2f$versions$2f$versions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/skills/versions/versions.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Skills extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.content = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$skills$2f$content$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Content"](this._client);
        this.versions = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$skills$2f$versions$2f$versions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Versions"](this._client);
    }
    /**
     * Create a new skill.
     */ create(body = {}, options) {
        return this._client.post('/skills', (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["maybeMultipartFormRequestOptions"])(withBodyFinalization({
            body,
            ...options,
            __security: {
                bearerAuth: true
            }
        }, {
            finalizeMultipart: true
        }), this._client, {
            stripFilenames: false
        }));
    }
    /**
     * Get a skill by its ID.
     */ retrieve(skillID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/skills/${skillID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Update the default version pointer for a skill.
     */ update(skillID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/skills/${skillID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/skills', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a skill by its ID.
     */ delete(skillID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/skills/${skillID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Skills.Content = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$skills$2f$content$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Content"];
Skills.Versions = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$skills$2f$versions$2f$versions$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Versions"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/skills/versions/content.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Content",
    ()=>Content
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Content extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Download a skill version zip bundle.
     */ retrieve(version, params, options) {
        const { skill_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/skills/${skill_id}/versions/${version}/content`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: 'application/binary'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                },
                __binaryResponse: true
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/skills/versions/versions.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Versions",
    ()=>Versions
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$skills$2f$versions$2f$content$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/skills/versions/content.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Versions extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.content = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$skills$2f$versions$2f$content$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Content"](this._client);
    }
    /**
     * Create a new immutable skill version.
     */ create(skillID, body = {}, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/skills/${skillID}/versions`, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["maybeMultipartFormRequestOptions"])(withBodyFinalization({
            body,
            ...options,
            __security: {
                bearerAuth: true
            }
        }, {
            finalizeMultipart: true
        }), this._client, {
            stripFilenames: false
        }));
    }
    /**
     * Get a specific skill version.
     */ retrieve(version, params, options) {
        const { skill_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/skills/${skill_id}/versions/${version}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(skillID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/skills/${skillID}/versions`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a skill version.
     */ delete(version, params, options) {
        const { skill_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/skills/${skill_id}/versions/${version}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Versions.Content = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$skills$2f$versions$2f$content$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Content"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/uploads/parts.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Parts",
    ()=>Parts
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
class Parts extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Adds a
     * [Part](https://developers.openai.com/api/reference/resources/uploads/subresources/parts)
     * to an [Upload](https://developers.openai.com/api/reference/resources/uploads)
     * object. A Part represents a chunk of bytes from the file you are trying to
     * upload.
     *
     * Each Part can be at most 64 MB, and you can add Parts until you hit the Upload
     * maximum of 8 GB.
     *
     * It is possible to add multiple Parts in parallel. You can decide the intended
     * order of the Parts when you
     * [complete the Upload](https://developers.openai.com/api/reference/resources/uploads/methods/complete).
     */ create(uploadID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/uploads/${uploadID}/parts`, Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, this._client)));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/uploads/uploads.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Uploads",
    ()=>Uploads
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$uploads$2f$parts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/uploads/parts.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
;
;
;
;
class Uploads extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.parts = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$uploads$2f$parts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Parts"](this._client);
    }
    /**
     * Creates an intermediate
     * [Upload](https://developers.openai.com/api/reference/resources/uploads) object
     * that you can add
     * [Parts](https://developers.openai.com/api/reference/resources/uploads/subresources/parts)
     * to. Currently, an Upload can accept at most 8 GB in total and expires after an
     * hour after you create it.
     *
     * Once you complete the Upload, we will create a
     * [File](https://developers.openai.com/api/reference/resources/files) object that
     * contains all the parts you uploaded. This File is usable in the rest of our
     * platform as a regular File object.
     *
     * For certain `purpose` values, the correct `mime_type` must be specified. Please
     * refer to documentation for the
     * [supported MIME types for your use case](https://developers.openai.com/api/docs/guides/tools-file-search#supported-files).
     *
     * For guidance on the proper filename extensions for each purpose, please follow
     * the documentation on
     * [creating a File](https://developers.openai.com/api/reference/resources/files/methods/create).
     *
     * Returns the Upload object with status `pending`.
     */ create(body, options) {
        return this._client.post('/uploads', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Cancels the Upload. No Parts may be added after an Upload is cancelled.
     *
     * Returns the Upload object with status `cancelled`.
     */ cancel(uploadID, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/uploads/${uploadID}/cancel`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Completes the
     * [Upload](https://developers.openai.com/api/reference/resources/uploads).
     *
     * Within the returned Upload object, there is a nested
     * [File](https://developers.openai.com/api/reference/resources/files) object that
     * is ready to use in the rest of the platform.
     *
     * You can specify the order of the Parts by passing in an ordered list of the Part
     * IDs.
     *
     * The number of bytes uploaded upon completion must match the number of bytes
     * initially specified when creating the Upload object. No Parts may be added after
     * an Upload is completed. Returns the Upload object with status `completed`,
     * including an additional `file` property containing the created usable File
     * object.
     */ complete(uploadID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/uploads/${uploadID}/complete`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
Uploads.Parts = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$uploads$2f$parts$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Parts"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/vector-stores/file-batches.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FileBatches",
    ()=>FileBatches
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$vector$2d$store$2d$polling$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/vector-store-polling.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$vector$2d$store$2d$upload$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/vector-store-upload.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class FileBatches extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create a vector store file batch.
     */ create(vectorStoreID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vectorStoreID}/file_batches`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves a vector store file batch.
     */ retrieve(batchID, params, options) {
        const { vector_store_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vector_store_id}/file_batches/${batchID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Cancel a vector store file batch. This attempts to cancel the processing of
     * files in this batch as soon as possible.
     */ cancel(batchID, params, options) {
        const { vector_store_id } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vector_store_id}/file_batches/${batchID}/cancel`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Create a vector store batch and poll until all files have been processed.
     */ async createAndPoll(vectorStoreId, body, options) {
        const created = await this.create(vectorStoreId, body, options);
        return await this.poll(vectorStoreId, created.id, options);
    }
    /**
     * Returns a list of vector store files in a batch.
     */ listFiles(batchID, params, options) {
        const { vector_store_id, ...query } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vector_store_id}/file_batches/${batchID}/files`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Wait for the given file batch to be processed.
     *
     * Note: this will return even if one of the files failed to process, you need to
     * check batch.file_counts.failed_count to handle this case.
     */ async poll(vectorStoreID, batchID, options) {
        return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$vector$2d$store$2d$polling$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pollVectorStoreFileBatch"])(this, vectorStoreID, batchID, options);
    }
    /**
     * Uploads the given files concurrently and then creates a vector store file batch.
     *
     * The concurrency limit is configurable using the `maxConcurrency` parameter.
     */ async uploadAndPoll(vectorStoreId, { files, fileIds = [] }, options) {
        return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$vector$2d$store$2d$upload$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["uploadAndPollVectorStoreFileBatch"])(this, this._client, vectorStoreId, files, fileIds, options);
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/vector-stores/files.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Files",
    ()=>Files
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$vector$2d$store$2d$polling$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/vector-store-polling.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
class Files extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create a vector store file by attaching a
     * [File](https://developers.openai.com/api/reference/resources/files) to a
     * [vector store](https://developers.openai.com/api/reference/resources/vector_stores).
     */ create(vectorStoreID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vectorStoreID}/files`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves a vector store file.
     */ retrieve(fileID, params, options) {
        const { vector_store_id } = params;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vector_store_id}/files/${fileID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Update attributes on a vector store file.
     */ update(fileID, params, options) {
        const { vector_store_id, ...body } = params;
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vector_store_id}/files/${fileID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(vectorStoreID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'before',
            'filter',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vectorStoreID}/files`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a vector store file. This will remove the file from the vector store but
     * the file itself will not be deleted. To delete the file, use the
     * [delete file](https://developers.openai.com/api/reference/resources/files/methods/delete)
     * endpoint.
     */ delete(fileID, params, options) {
        const { vector_store_id } = params;
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vector_store_id}/files/${fileID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Attach a file to the given vector store and wait for it to be processed.
     */ async createAndPoll(vectorStoreId, body, options) {
        const created = await this.create(vectorStoreId, body, options);
        return await this.poll(vectorStoreId, created.id, options);
    }
    /**
     * Wait for the vector store file to finish processing.
     *
     * Note: this will return even if the file failed to process, you need to check
     * file.last_error and file.status to handle these cases
     */ async poll(vectorStoreID, fileID, options) {
        return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$vector$2d$store$2d$polling$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pollVectorStoreFile"])(this, vectorStoreID, fileID, options);
    }
    /**
     * Upload a file to the `files` API and then attach it to the given vector store.
     *
     * Note the file will be asynchronously processed (you can use the alternative
     * polling helper method to wait for processing to complete).
     */ async upload(vectorStoreId, file, options) {
        const fileInfo = await this._client.files.create({
            file: file,
            purpose: 'assistants'
        }, options);
        return this.create(vectorStoreId, {
            file_id: fileInfo.id
        }, options);
    }
    /**
     * Add a file to a vector store and poll until processing is complete.
     */ async uploadAndPoll(vectorStoreId, file, options) {
        const fileInfo = await this.upload(vectorStoreId, file, options);
        return await this.poll(vectorStoreId, fileInfo.id, options);
    }
    /**
     * Retrieve the parsed contents of a vector store file.
     */ content(fileID, params, options) {
        const { vector_store_id } = params;
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vector_store_id}/files/${fileID}/content`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Page"], Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/vector-stores/vector-stores.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VectorStores",
    ()=>VectorStores
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$vector$2d$stores$2f$file$2d$batches$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/vector-stores/file-batches.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$vector$2d$stores$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/vector-stores/files.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
class VectorStores extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        this.files = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$vector$2d$stores$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Files"](this._client);
        this.fileBatches = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$vector$2d$stores$2f$file$2d$batches$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["FileBatches"](this._client);
    }
    /**
     * Create a vector store.
     */ create(body, options) {
        return this._client.post('/vector_stores', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves a vector store.
     */ retrieve(vectorStoreID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vectorStoreID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Modifies a vector store.
     */ update(vectorStoreID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vectorStoreID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'before',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/vector_stores', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Delete a vector store.
     */ delete(vectorStoreID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vectorStoreID}`, Promise.resolve(options).then((options)=>({
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Search a vector store for relevant chunks based on a query and file attributes
     * filter.
     */ search(vectorStoreID, body, options) {
        return this._client.getAPIList(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/vector_stores/${vectorStoreID}/search`, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Page"], Promise.resolve(options).then((options)=>({
                body,
                method: 'post',
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        'OpenAI-Beta': 'assistants=v2'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
VectorStores.Files = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$vector$2d$stores$2f$files$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Files"];
VectorStores.FileBatches = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$vector$2d$stores$2f$file$2d$batches$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["FileBatches"];
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/videos.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Videos",
    ()=>Videos
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/uploads.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
;
;
;
;
;
;
function withBodyFinalization(options, finalization) {
    return {
        ...options,
        __metadata: {
            ...options.__metadata,
            ...finalization
        }
    };
}
class Videos extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Create a new video generation job from a prompt and optional reference assets.
     *
     * @deprecated The Sora API is scheduled to permanently shut down on September 24, 2026.
     */ create(body, options) {
        return this._client.post('/videos', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, this._client)));
    }
    /**
     * Fetch the latest metadata for a generated video.
     *
     * @deprecated The Sora API is scheduled to permanently shut down on September 24, 2026.
     */ retrieve(videoID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/videos/${videoID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit',
            'order'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/videos', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ConversationCursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Permanently delete a completed or failed video and its stored assets.
     *
     * @deprecated The Sora API is scheduled to permanently shut down on September 24, 2026.
     */ delete(videoID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/videos/${videoID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Create a character from an uploaded video.
     *
     * @deprecated The Sora API is scheduled to permanently shut down on September 24, 2026.
     */ createCharacter(body, options) {
        return this._client.post('/videos/characters', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, this._client)));
    }
    downloadContent(videoID, query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'variant'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/videos/${videoID}/content`, Promise.resolve(options).then((options)=>({
                query,
                ...options,
                headers: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
                    {
                        Accept: 'application/binary'
                    },
                    options?.headers
                ]),
                __security: {
                    bearerAuth: true
                },
                __binaryResponse: true
            })));
    }
    /**
     * Create a new video generation job by editing a source video or existing
     * generated video.
     *
     * @deprecated The Sora API is scheduled to permanently shut down on September 24, 2026.
     */ edit(body, options) {
        return this._client.post('/videos/edits', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, this._client)));
    }
    /**
     * Create an extension of a completed video.
     *
     * @deprecated The Sora API is scheduled to permanently shut down on September 24, 2026.
     */ extend(body, options) {
        return this._client.post('/videos/extensions', Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["multipartFormRequestOptions"])({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, this._client)));
    }
    /**
     * Fetch a character.
     *
     * @deprecated The Sora API is scheduled to permanently shut down on September 24, 2026.
     */ getCharacter(characterID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/videos/characters/${characterID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Create a remix of a completed video using a refreshed prompt.
     *
     * @deprecated The Sora API is scheduled to permanently shut down on September 24, 2026.
     */ remix(videoID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/videos/${videoID}/remix`, Promise.resolve(options).then((options)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$uploads$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["maybeMultipartFormRequestOptions"])(withBodyFinalization({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            }, {
                finalizeMultipart: true
            }), this._client)));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/webhooks/event-types.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EventTypes",
    ()=>EventTypes
]);
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
;
class EventTypes extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    /**
     * Returns webhook event types visible to the authenticated project.
     *
     * @example
     * ```ts
     * const webhookEventTypeList =
     *   await client.webhooks.eventTypes.list();
     * ```
     */ list(options) {
        return this._client.get('/webhook_event_types', Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
}
}),
"[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/webhooks/webhooks.mjs [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Webhooks",
    ()=>Webhooks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$tslib$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/tslib.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/resource.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$webhooks$2f$event$2d$types$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/resources/webhooks/event-types.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/core/pagination.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/utils/path.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/headers.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$webhook$2d$signature$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/lib/webhook-signature.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/openai@7.80.0_zod@4.6.7/node_modules/openai/internal/query-request-options.mjs [app-route] (ecmascript)");
// File generated from our OpenAPI spec by Castiron. See CONTRIBUTING.md for details.
var _Webhooks_instances, _Webhooks_validateSecret, _Webhooks_getRequiredHeader;
;
;
;
;
;
;
;
;
;
class Webhooks extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$resource$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["APIResource"] {
    constructor(){
        super(...arguments);
        _Webhooks_instances.add(this);
        this.eventTypes = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$webhooks$2f$event$2d$types$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EventTypes"](this._client);
    }
    /**
     * Creates a webhook endpoint for the authenticated project.
     *
     * @example
     * ```ts
     * const webhookEndpointWithSecret =
     *   await client.webhooks.create({
     *     event_types: ['health.alert.triggered'],
     *     name: 'x',
     *     url: 'https://',
     *   });
     * ```
     */ create(body, options) {
        return this._client.post('/webhook_endpoints', Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Retrieves a webhook endpoint for the authenticated project.
     *
     * @example
     * ```ts
     * const webhookEndpoint = await client.webhooks.retrieve(
     *   'whe_123',
     * );
     * ```
     */ retrieve(webhookEndpointID, options) {
        return this._client.get(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/webhook_endpoints/${webhookEndpointID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Updates a webhook endpoint for the authenticated project.
     *
     * @example
     * ```ts
     * const webhookEndpoint = await client.webhooks.update('whe_123');
     * ```
     */ update(webhookEndpointID, body = {}, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/webhook_endpoints/${webhookEndpointID}`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    list(query = {}, options) {
        const normalizedOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$query$2d$request$2d$options$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeRequestOptionsForQuery"])(query, [
            'after',
            'limit'
        ], options);
        if (normalizedOptions !== undefined) {
            options = normalizedOptions;
            query = {};
        }
        query = query;
        return this._client.getAPIList('/webhook_endpoints', __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$core$2f$pagination$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CursorPage"], Promise.resolve(options).then((options)=>({
                query,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Deletes a webhook endpoint for the authenticated project.
     *
     * @example
     * ```ts
     * const deletedWebhookEndpoint = await client.webhooks.delete(
     *   'whe_123',
     * );
     * ```
     */ delete(webhookEndpointID, options) {
        return this._client.delete(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/webhook_endpoints/${webhookEndpointID}`, Promise.resolve(options).then((options)=>({
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Rotates the signing secret for a webhook endpoint in the authenticated project.
     *
     * @example
     * ```ts
     * const webhookEndpointWithSecret =
     *   await client.webhooks.rotateSecret('whe_123');
     * ```
     */ rotateSecret(webhookEndpointID, body = {}, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/webhook_endpoints/${webhookEndpointID}/rotate_secret`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Sends a sample event to a webhook endpoint for the authenticated project.
     *
     * @example
     * ```ts
     * const webhookEndpointTestResult =
     *   await client.webhooks.test('whe_123', {
     *     event_type: 'health.alert.triggered',
     *   });
     * ```
     */ test(webhookEndpointID, body, options) {
        return this._client.post(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$utils$2f$path$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["path"]`/webhook_endpoints/${webhookEndpointID}/test`, Promise.resolve(options).then((options)=>({
                body,
                ...options,
                __security: {
                    bearerAuth: true
                }
            })));
    }
    /**
     * Validates that the given payload was sent by OpenAI and parses the payload.
     */ async unwrap(payload, headers, secret = this._client.webhookSecret, tolerance = 300) {
        await this.verifySignature(payload, headers, secret, tolerance);
        return JSON.parse(payload);
    }
    /**
     * Validates whether or not the webhook payload was sent by OpenAI.
     *
     * An error will be raised if the webhook payload was not sent by OpenAI.
     *
     * @param payload - The webhook payload
     * @param headers - The webhook headers
     * @param secret - The webhook secret (optional, will use client secret if not provided)
     * @param tolerance - Maximum age of the webhook in seconds (default: 300 = 5 minutes)
     */ async verifySignature(payload, headers, secret = this._client.webhookSecret, tolerance = 300) {
        if (typeof crypto === 'undefined' || typeof crypto.subtle?.importKey !== 'function' || typeof crypto.subtle.verify !== 'function') {
            throw new Error('Webhook signature verification is only supported when the `crypto` global is defined');
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$tslib$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["__classPrivateFieldGet"])(this, _Webhooks_instances, "m", _Webhooks_validateSecret).call(this, secret);
        const headersObj = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$headers$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildHeaders"])([
            headers
        ]).values;
        const signatureHeader = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$tslib$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["__classPrivateFieldGet"])(this, _Webhooks_instances, "m", _Webhooks_getRequiredHeader).call(this, headersObj, 'webhook-signature');
        const timestamp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$tslib$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["__classPrivateFieldGet"])(this, _Webhooks_instances, "m", _Webhooks_getRequiredHeader).call(this, headersObj, 'webhook-timestamp');
        const webhookId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$internal$2f$tslib$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["__classPrivateFieldGet"])(this, _Webhooks_instances, "m", _Webhooks_getRequiredHeader).call(this, headersObj, 'webhook-id');
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$webhook$2d$signature$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["webhookSignatureRequiresSigning"])(signatureHeader) && typeof crypto.subtle.sign !== 'function') {
            throw new Error('Webhook signature verification is only supported when the `crypto` global is defined');
        }
        return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$lib$2f$webhook$2d$signature$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["verifyWebhookSignature"])(payload, signatureHeader, timestamp, webhookId, secret, tolerance);
    }
}
_Webhooks_instances = new WeakSet(), _Webhooks_validateSecret = function _Webhooks_validateSecret(secret) {
    if (typeof secret !== 'string' || secret.length === 0) {
        throw new Error(`The webhook secret must either be set using the env var, OPENAI_WEBHOOK_SECRET, on the client class, OpenAI({ webhookSecret: '123' }), or passed to this function`);
    }
}, _Webhooks_getRequiredHeader = function _Webhooks_getRequiredHeader(headers, name) {
    if (!headers) {
        throw new Error(`Headers are required`);
    }
    const value = headers.get(name);
    if (value === null || value === undefined) {
        throw new Error(`Missing required header: ${name}`);
    }
    return value;
};
Webhooks.EventTypes = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$openai$40$7$2e$80$2e$0_zod$40$4$2e$6$2e$7$2f$node_modules$2f$openai$2f$resources$2f$webhooks$2f$event$2d$types$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EventTypes"];
}),
];

//# sourceMappingURL=0ab9_openai_resources_0u2s8_un7qmi1._.js.map