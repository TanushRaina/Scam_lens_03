/**
 * Rule registry.
 *
 * Adding a rule: drop a new file under rules/ exporting an array of `Rule`,
 * import it here, and push it onto `RULES`. Nothing else in the engine needs to
 * change — tests for the new rule belong in tests/engine.test.ts.
 *
 * To add a region, create rules/regionalXyz.ts exporting `regionalXyzRules` and
 * include it alongside regionalIndiaRules below.
 */
import { credentialRules } from './credentials.js';
import { urgencyRules } from './urgency.js';
import { financialLureRules } from './financialLure.js';
import { impersonationRules } from './impersonation.js';
import { paymentRules } from './payment.js';
import { contactRules } from './contact.js';
import { languageRules } from './language.js';
import { regionalIndiaRules } from './regionalIndia.js';
export const RULES = [
    ...credentialRules,
    ...urgencyRules,
    ...financialLureRules,
    ...impersonationRules,
    ...paymentRules,
    ...contactRules,
    ...languageRules,
    ...regionalIndiaRules,
];
export { credentialRules, urgencyRules, financialLureRules, impersonationRules, paymentRules, contactRules, languageRules, regionalIndiaRules, };
/** Total number of static rules, exposed for the About page. */
export const RULE_COUNT = RULES.length;
/** Every rule id, used by the engine self-check in tests. */
export const RULE_IDS = RULES.map((r) => r.id);
