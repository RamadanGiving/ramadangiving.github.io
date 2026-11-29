/**
 * The private-preview gate.
 *
 * While SITE_SEALED is true, every page shows the gate until a visitor enters
 * the password, and search engines are asked not to index the site. The page
 * stores only this hash, never the password. It is a curtain, not a vault:
 * GitHub Pages serves static files, so for real access control put the domain
 * behind something like Cloudflare Access.
 *
 * To open the site to everyone, set SITE_SEALED to false and redeploy.
 * To change the password, replace GATE_HASH with the SHA-256 hex digest of
 * GATE_SALT + the new password, for example:
 *   printf 'rg-gate-v1:NEW-PASSWORD' | sha256sum
 */
export const SITE_SEALED = true;
export const GATE_SALT = "rg-gate-v1:";
export const GATE_HASH = "96a97a123de1691deaba5a8290dbd86abd10ad8b2bc53453cad28119417d5170";
export const GATE_KEY = "rg.gate";
