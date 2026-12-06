/**
 * ScamLens engine type definitions.
 *
 * IMPORTANT: this module must stay framework-free. It must not import React,
 * or anything that reaches into the DOM. The UI imports these types from the
 * engine; the engine never imports back.
 */
/** Every category, in the stable order used for the chart and legend. */
export const CATEGORIES = [
    'credential_theft',
    'urgency',
    'financial_lure',
    'impersonation',
    'payment_redflag',
    'suspicious_link',
    'contact_pattern',
    'language_quality',
    'regional',
];
/** Human labels per category, used by the UI legend and charts. */
export const CATEGORY_LABEL = {
    credential_theft: 'Credential theft',
    urgency: 'Urgency pressure',
    financial_lure: 'Money lure',
    impersonation: 'Impersonation',
    payment_redflag: 'Payment red flag',
    suspicious_link: 'Suspicious link',
    contact_pattern: 'Contact pattern',
    language_quality: 'Language quality',
    regional: 'Region-specific (India)',
};
/** Stable colour per category. The UI uses this for the legend. */
export const CATEGORY_COLOR = {
    credential_theft: '#ef4444',
    urgency: '#f97316',
    financial_lure: '#eab308',
    impersonation: '#a855f7',
    payment_redflag: '#ec4899',
    suspicious_link: '#3b82f6',
    contact_pattern: '#14b8a6',
    language_quality: '#64748b',
    regional: '#22c55e',
};
