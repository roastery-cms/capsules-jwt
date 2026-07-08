/**
 * Supported JWS (JSON Web Signature) algorithms for signing and validating JWT tokens.
 *
 * Defines cryptographic algorithms available to sign tokens and prove they haven't been altered.
 * Each algorithm offers different tradeoffs between security, performance, and compatibility.
 *
 * @remarks
 * **HMAC** (HS256, HS384, HS512) - Symmetric key algorithms for trusted environments
 * **RSA** (RS256, RS384, RS512) - Asymmetric with public/private keys, widely compatible
 * **RSA-PSS** (PS256, PS384, PS512) - Improved RSA variant with better security properties
 * **ECDSA** (ES256, ES384, ES512) - Elliptic curve cryptography, smaller keys than RSA
 * **EdDSA** (EdDSA, Ed25519) - Modern, fast, and resistant to timing attacks
 * **ML-DSA** (ML-DSA-44, ML-DSA-65, ML-DSA-87) - Post-quantum secure algorithms
 *
 * @example
 * ```typescript
 * import type { JwsAlgorithm } from './types';
 *
 * // Modern applications - recommended
 * const algorithm: JwsAlgorithm = 'EdDSA';
 *
 * // Excellent compatibility
 * const algorithm: JwsAlgorithm = 'ES256';
 *
 * // Maximum compatibility
 * const algorithm: JwsAlgorithm = 'RS256';
 * ```
 *
 * @see {@link https://tools.ietf.org/html/rfc7518 | RFC 7518 - JSON Web Algorithms}
 */
export type JwsAlgorithm =
	| "HS256"
	| "HS384"
	| "HS512"
	| "RS256"
	| "RS384"
	| "RS512"
	| "PS256"
	| "PS384"
	| "PS512"
	| "ES256"
	| "ES384"
	| "ES512"
	| "EdDSA"
	| "Ed25519"
	| "ML-DSA-44"
	| "ML-DSA-65"
	| "ML-DSA-87";
