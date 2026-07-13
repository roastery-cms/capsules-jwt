/**
 * HMAC JWT signing and verification capsule for the Roastery CMS ecosystem.
 *
 * @remarks
 * Exposes {@link JsonWebToken} for standalone signing/verification, the
 * {@link Jwt} `@roastery/blend` capsule manifest for platform registration,
 * and the `jwt` Barista plugin (via the `/plugins` subpath) that decorates
 * an app with a ready-to-use `JsonWebToken`. The `/dtos` subpath carries the
 * `JWT_SECRET` environment schema and `/types` carries the JWS protected
 * header and algorithm literals shared across the public API.
 *
 * @packageDocumentation
 */

import { Blend, type Owner, type Plugin, type Version } from "@roastery/blend";
import type { t } from "@roastery/terroir";
import { JwtDependenciesDTO } from "./dtos";
import { jwt } from "./plugins/jwt";
export { JsonWebToken } from "./json-web-token";

/**
 * Capsule manifest for `@roastery-capsules/jwt`.
 *
 * @remarks
 * Registers the {@link jwt} plugin with the Roastery CMS ecosystem via
 * {@link Blend}. Consuming applications register this class (not the plugin
 * directly) so the platform can validate `environmentNeeds` and enforce the
 * declared `version` before mounting the plugin on a {@link Barista} instance.
 *
 * @example
 * ```ts
 * import { Jwt } from "@roastery-capsules/jwt";
 *
 * const capsule = new Jwt();
 * app.use(capsule.plugin);
 * ```
 *
 * @see {@link JsonWebToken} — the decorator this capsule attaches to `app.decorator.jwt`
 * @see {@link jwt} — the underlying Barista plugin
 */
export class Jwt extends Blend {
	override name: string = "@roastery-capsules/jwt";
	override version: Version = "0.0.2";
	override owner: Owner = {
		email: "alanreisanjo@gmail.com",
		name: "Alan Reis Anjos",
		repository: "https://github.com/roastery-cms/capsules-jwt",
	};
	override license: string = "MIT";
	/** Requires `JWT_SECRET` in the environment. @see {@link JwtDependenciesDTO} */
	override environmentNeeds: t.TSchema = JwtDependenciesDTO;
	override plugin: Plugin = jwt;
	override dependencies: undefined;
	/** No routes of its own to group — the `jwt` plugin only decorates `app.decorator.jwt`. */
	override tag: undefined;
}
