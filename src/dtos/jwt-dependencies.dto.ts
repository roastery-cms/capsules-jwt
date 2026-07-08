import { t } from "@roastery/terroir";

/**
 * Runtime schema for the environment variables the {@link jwt} plugin needs.
 *
 * @remarks
 * Assigned to {@link Jwt.environmentNeeds} so the Roastery CMS platform can
 * validate the host application's environment before mounting the capsule.
 * `JWT_SECRET` is read by {@link jwt} to construct the {@link JsonWebToken}
 * decorator.
 *
 * @see {@link JsonWebToken}
 */
export const JwtDependenciesDTO = t.Object({
	JWT_SECRET: t.String(),
});

/** Static type derived from {@link JwtDependenciesDTO}. */
export type JwtDependenciesDTO = t.Static<typeof JwtDependenciesDTO>;
