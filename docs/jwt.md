# Jwt (capsule)

`Jwt` é o manifesto da capsule `@roastery-capsules/jwt`, estendendo `Blend` (`@roastery/blend`). É o que aplicações hospedeiras registram no ecossistema Roastery CMS — não o plugin diretamente — para que a plataforma valide `environmentNeeds` e a `version` declarada antes de montar o plugin em uma instância [`Barista`](https://github.com/roastery-cms/barista).

## Definição

```typescript
class Jwt extends Blend {
  readonly name = "@roastery-capsules/jwt";
  readonly version: Version = "0.0.1";
  readonly owner: Owner = { /* ... */ };
  readonly license = "MIT";
  readonly environmentNeeds: t.TSchema = JwtDependenciesDTO;
  readonly plugin: Plugin = jwt;
  readonly dependencies: undefined;
}
```

## Importação

```typescript
import { Jwt } from "@roastery-capsules/jwt";
```

## Exemplo

```typescript
import { Jwt } from "@roastery-capsules/jwt";

const capsule = new Jwt();

app.use(capsule.plugin);
```

## Referências

- [Plugin `jwt`](./jwt-plugin.md)
- [`JwtDependenciesDTO`](./jwt-dependencies-dto.md)
- [`JsonWebToken`](./json-web-token.md)
