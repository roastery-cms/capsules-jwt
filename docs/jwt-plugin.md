# Plugin `jwt`

A função `jwt` é um plugin [Barista](https://github.com/roastery-cms/barista) que decora a instância da aplicação com um [`JsonWebToken`](./json-web-token.md) pronto para uso.

## Assinatura

```typescript
function jwt<
  const ContentType extends t.TObject[] = [],
  const BasePath extends string = "",
>(app: Barista<ContentType, BasePath>): object
```

## Comportamento

1. Lê `JWT_SECRET` de `app.decorator.env`.
2. Se `JWT_SECRET` estiver ausente, lança `InvalidEnvironmentException` (`@roastery/terroir/exceptions/infra`).
3. Se `app` já tiver um decorator `jwt` (por exemplo, registrado por uma camada anterior), ele é **reaproveitado** em vez de substituído — o plugin é idempotente.
4. Caso contrário, decora `app` com `jwt: new JsonWebToken("@roastery-capsules/jwt", env.JWT_SECRET)`.

## Importação

```typescript
import { jwt } from "@roastery-capsules/jwt/plugins";
```

## Exemplo

```typescript
import { jwt } from "@roastery-capsules/jwt/plugins";

app.use(jwt);

app.get("/me", ({ jwt }) => jwt.sign({ sub: "123" }));
```

> Na prática, prefira registrar a capsule [`Jwt`](./jwt.md) através do gerenciador de capsules da plataforma, que já valida `JwtDependenciesDTO` e aplica este plugin automaticamente.

## Referências

- [`JsonWebToken`](./json-web-token.md)
- [`JwtDependenciesDTO`](./jwt-dependencies-dto.md)
- [Capsule `Jwt`](./jwt.md)
