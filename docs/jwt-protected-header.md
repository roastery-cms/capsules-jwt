# JwtProtectedHeader

`JwtProtectedHeader` é o tipo do cabeçalho JWS aceito por [`JsonWebToken.sign`](./json-web-token.md). Ele estreita o campo `alg` de `JWTHeaderParameters` (do `jose`, tipado como `string` genérico) para a união fechada [`JwsAlgorithm`](./jws-algorithm.md), mantendo disponíveis os demais parâmetros padrão de cabeçalho (`kid`, `typ`, `cty`, etc.).

## Definição

```typescript
type JwtProtectedHeader = {
  alg?: JwsAlgorithm;
} & JWTHeaderParameters;
```

## Importação

```typescript
import type { JwtProtectedHeader } from "@roastery-capsules/jwt/types";
```

## Exemplo

```typescript
const header: JwtProtectedHeader = { alg: "HS256", typ: "JWT" };

await jwt.sign(payload, undefined, header);
```

## Referências

- [`JwsAlgorithm`](./jws-algorithm.md)
- [`JsonWebToken`](./json-web-token.md)
- [jose — JWTHeaderParameters](https://github.com/panva/jose/blob/main/docs/interfaces/types.JWTHeaderParameters.md)
