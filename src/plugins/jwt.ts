import type { JwtDependenciesDTO } from "@/dtos";
import { JsonWebToken } from "@/json-web-token";
import type { Barista } from "@roastery/barista";
import type { t } from "@roastery/terroir";
import { InvalidEnvironmentException } from "@roastery/terroir/exceptions/infra";

/**
 * Barista plugin that decorates `app` with a {@link JsonWebToken} instance.
 *
 * @remarks
 * Reads `JWT_SECRET` off `app.decorator.env` and exposes a ready-to-use
 * {@link JsonWebToken} at `app.decorator.jwt`. Idempotent: if a `jwt`
 * decorator already exists on `app` (e.g. this plugin was registered
 * upstream), it is reused instead of being replaced.
 *
 * @typeParam ContentType - Barista content-type schemas forwarded from `app`.
 * @typeParam BasePath - Barista base path forwarded from `app`.
 * @param app - {@link Barista} instance to decorate.
 * @returns `app` decorated with `jwt: JsonWebToken`.
 * @throws {@link InvalidEnvironmentException} if `JWT_SECRET` is missing.
 *
 * @example
 * ```ts
 * import { jwt } from "@roastery-capsules/jwt/plugins";
 *
 * app.use(jwt);
 * app.get("/me", ({ jwt }) => jwt.sign({ sub: "123" }));
 * ```
 *
 * @see {@link JsonWebToken}
 */
export function jwt<
	const ContentType extends t.TObject[] = [],
	const BasePath extends string = "",
>(app: Barista<ContentType, BasePath>): object {
	const env = app.decorator.env as unknown as JwtDependenciesDTO;
	const existing = (app.decorator as { jwt?: JsonWebToken }).jwt;

	if (!env.JWT_SECRET) {
		throw new InvalidEnvironmentException(
			"@roastery::capsules:jwt",
			"JWT was missing in environment file.",
		);
	}

	return app.decorate(
		"jwt",
		existing ?? new JsonWebToken("@roastery-capsules/jwt", env.JWT_SECRET),
	);
}
