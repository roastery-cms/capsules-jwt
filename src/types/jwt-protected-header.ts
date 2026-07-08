import type { JWTHeaderParameters } from "jose";
import type { JwsAlgorithm } from "./jws-algorithm";

/**
 * JWS protected header accepted by {@link JsonWebToken.sign}.
 *
 * @remarks
 * Narrows `jose`'s generic `JWTHeaderParameters.alg` (a bare `string`) to the
 * closed {@link JwsAlgorithm} union, so the signing algorithm is checked at
 * compile time while every other standard header parameter (`kid`, `typ`,
 * `cty`, ...) remains available.
 *
 * @example
 * ```ts
 * import type { JwtProtectedHeader } from "@roastery-capsules/jwt/types";
 *
 * const header: JwtProtectedHeader = { alg: "HS256", typ: "JWT" };
 * ```
 *
 * @see {@link JwsAlgorithm}
 */
export type JwtProtectedHeader = {
	alg?: JwsAlgorithm;
} & JWTHeaderParameters;
