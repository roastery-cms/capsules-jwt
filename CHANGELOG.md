# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.2] - 2026-07-13

### Added

- `@packageDocumentation` summary on the root entry point (`src/index.ts`) and `@module` summaries on the `dtos`, `plugins`, and `types` barrels, completing TSDoc coverage per the monorepo's documentation convention.

### Changed

- `@roastery/blend` dependency range widened from a pinned `0.0.3` to `^0.0.3`, matching the other `0.x` dependencies.
- Bumped the `Jwt` capsule manifest's `version` field to `0.0.2` to match the package version.

## [0.0.1] - 2026-07-07

### Added

- `JsonWebToken` — signs and verifies HMAC JWTs via [jose](https://github.com/panva/jose), normalizing failures into `@roastery/terroir` application exceptions (`UnableToSignPayloadException`, `InvalidJWTException`).
- `jwt` — a [Barista](https://github.com/roastery-cms/barista) plugin that decorates an app with a `JsonWebToken` sourced from the `JWT_SECRET` environment variable, throwing `InvalidEnvironmentException` when it's missing. Idempotent against an already-decorated app.
- `Jwt` — the `@roastery/blend` capsule manifest registering the `jwt` plugin and its `JwtDependenciesDTO` environment requirements with the Roastery CMS platform.
- `JwtDependenciesDTO` — runtime (TypeBox) schema requiring `JWT_SECRET`.
- `JwsAlgorithm` and `JwtProtectedHeader` types for typed JWS protected headers.

[0.0.2]: https://github.com/roastery-cms/capsules-jwt/releases/tag/v0.0.2
[0.0.1]: https://github.com/roastery-cms/capsules-jwt/releases/tag/v0.0.1
