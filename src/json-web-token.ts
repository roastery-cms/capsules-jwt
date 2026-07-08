import {
	InvalidJWTException,
	UnableToSignPayloadException,
} from "@roastery/terroir/exceptions/application";
import { CACHE_EXPIRATION_TIME } from "@roastery/pantry/constants";
import { type JWTPayload, jwtVerify, SignJWT } from "jose";
import type { JwtProtectedHeader } from "./types";

/**
 * Signs and verifies JSON Web Tokens on behalf of a single secret.
 *
 * @remarks
 * Thin, exception-safe wrapper around [jose](https://github.com/panva/jose)'s
 * `SignJWT` and `jwtVerify`. Every token is issued with `iat` set and an
 * expiration derived from {@link CACHE_EXPIRATION_TIME}, and every failure
 * (signing or verification) is normalized into a `@roastery/terroir`
 * application exception carrying a `layerName` for traceability instead of
 * leaking the underlying `jose` error.
 *
 * @example
 * ```ts
 * import { JsonWebToken } from "@roastery-capsules/jwt";
 *
 * const jwt = new JsonWebToken("auth-service", process.env.JWT_SECRET!);
 *
 * const token = await jwt.sign({ email: "user@example.com" });
 * const { payload } = await jwt.verify<{ email: string }>(token);
 * ```
 *
 * @see {@link JwtProtectedHeader}
 */
export class JsonWebToken {
	private readonly secret: Uint8Array;

	/**
	 * @param defaultLayerName - Identifier used in thrown exceptions when a
	 *   call to {@link sign} or {@link verify} doesn't supply its own
	 *   `layerName`. Typically the service or capsule name.
	 * @param secret - Raw HMAC secret, UTF-8 encoded internally. Must match
	 *   the secret used to verify tokens issued by this instance.
	 */
	constructor(
		private readonly defaultLayerName: string,
		secret: string,
	) {
		this.secret = new TextEncoder().encode(secret);
	}

	/**
	 * Signs a payload into a compact JWT string.
	 *
	 * @param content - Claims to embed in the token payload.
	 * @param layerName - Overrides {@link defaultLayerName} in the exception
	 *   thrown on failure.
	 * @param protectedHeader - JWS protected header; defaults to `{ alg: "HS256" }`.
	 * @param expirationTime - Key into {@link CACHE_EXPIRATION_TIME} controlling
	 *   `exp`; defaults to `"SAFE"` (1 hour).
	 * @returns The signed, compact JWT string.
	 * @throws {@link UnableToSignPayloadException} if signing fails.
	 */
	async sign(
		content: JWTPayload,
		layerName?: string,
		protectedHeader: JwtProtectedHeader = { alg: "HS256" },
		expirationTime: keyof typeof CACHE_EXPIRATION_TIME = "SAFE",
	) {
		try {
			return await new SignJWT(content)
				.setProtectedHeader(protectedHeader)
				.setIssuedAt()
				.setExpirationTime(`${CACHE_EXPIRATION_TIME[expirationTime]}s`)
				.sign(this.secret);
		} catch (_) {
			throw new UnableToSignPayloadException(
				layerName ?? this.defaultLayerName,
			);
		}
	}

	/**
	 * Verifies a compact JWT string and returns its decoded payload.
	 *
	 * @typeParam Output - Expected shape of the decoded payload.
	 * @param token - Compact JWT string produced by {@link sign} (or any
	 *   HS256-compatible issuer using the same secret).
	 * @param layerName - Overrides {@link defaultLayerName} in the exception
	 *   thrown on failure.
	 * @returns The `jose` verification result, whose `payload` is typed as `Output`.
	 * @throws {@link InvalidJWTException} if the signature is invalid, the
	 *   token is expired, or it is otherwise malformed.
	 */
	async verify<Output>(token: string, layerName?: string) {
		try {
			return await jwtVerify<Output>(token, this.secret);
		} catch (_) {
			throw new InvalidJWTException(layerName ?? this.defaultLayerName);
		}
	}
}
