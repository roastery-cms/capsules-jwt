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
	override version: Version = "0.0.1";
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
}
