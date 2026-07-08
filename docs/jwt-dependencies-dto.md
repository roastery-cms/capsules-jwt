# JwtDependenciesDTO

`JwtDependenciesDTO` é o schema de runtime (TypeBox, via `t` de `@roastery/terroir`) das variáveis de ambiente exigidas pelo [plugin `jwt`](./jwt-plugin.md). É atribuído a `Jwt.environmentNeeds` para que a plataforma Roastery CMS valide o ambiente da aplicação hospedeira antes de montar a capsule.

## Definição

```typescript
const JwtDependenciesDTO = t.Object({
  JWT_SECRET: t.String(),
});

type JwtDependenciesDTO = t.Static<typeof JwtDependenciesDTO>;
```

## Variáveis

| Variável | Obrigatória | Descrição |
|----------|--------------|-----------|
| `JWT_SECRET` | Sim | Segredo HMAC usado por [`JsonWebToken`](./json-web-token.md) para assinar e verificar tokens. |

## Importação

```typescript
import { JwtDependenciesDTO } from "@roastery-capsules/jwt/dtos";
import type { JwtDependenciesDTO } from "@roastery-capsules/jwt/dtos";
```

## Referências

- [Plugin `jwt`](./jwt-plugin.md)
- [`JsonWebToken`](./json-web-token.md)
