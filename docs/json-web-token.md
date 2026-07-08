# JsonWebToken

A classe `JsonWebToken` assina e verifica JSON Web Tokens para um único segredo, encapsulando `SignJWT` e `jwtVerify` da biblioteca [jose](https://github.com/panva/jose). Toda falha (de assinatura ou verificação) é convertida em uma exceção de aplicação do `@roastery/terroir`, em vez de vazar o erro interno do `jose`.

## Importação

```typescript
import { JsonWebToken } from "@roastery-capsules/jwt";
```

## Construtor

```typescript
new JsonWebToken(defaultLayerName: string, secret: string)
```

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `defaultLayerName` | `string` | Identificador usado nas exceções lançadas quando `sign`/`verify` não recebem seu próprio `layerName`. Normalmente o nome do serviço ou da capsule. |
| `secret` | `string` | Segredo HMAC bruto, codificado internamente em UTF-8. Deve ser o mesmo segredo usado para verificar os tokens emitidos por essa instância. |

## `sign`

```typescript
sign(
  content: JWTPayload,
  layerName?: string,
  protectedHeader: JwtProtectedHeader = { alg: "HS256" },
  expirationTime: keyof typeof CACHE_EXPIRATION_TIME = "SAFE",
): Promise<string>
```

Assina um payload e retorna o JWT em formato compacto. O token é emitido com `iat` preenchido automaticamente e `exp` derivado de `CACHE_EXPIRATION_TIME` (de `@roastery/pantry`):

| `expirationTime` | Duração |
|-------------------|---------|
| `SAFE` (padrão) | 1 hora |
| `LOW_UPDATES` | 24 horas |
| `HIGH_UPDATES` | 15 minutos |

**Lança:** `UnableToSignPayloadException` (`@roastery/terroir/exceptions/application`) se a assinatura falhar.

## `verify`

```typescript
verify<Output>(token: string, layerName?: string): Promise<JWTVerifyResult<Output>>
```

Verifica um JWT compacto e retorna o resultado de verificação do `jose`, cujo `payload` é tipado como `Output`.

**Lança:** `InvalidJWTException` (`@roastery/terroir/exceptions/application`) se a assinatura for inválida, o token estiver expirado, ou estiver malformado.

## Exemplo

```typescript
import { JsonWebToken } from "@roastery-capsules/jwt";

const jwt = new JsonWebToken("auth-service", process.env.JWT_SECRET!);

const token = await jwt.sign({ email: "user@example.com" });

const { payload } = await jwt.verify<{ email: string }>(token);
```

## Referências

- [`JwtProtectedHeader`](./jwt-protected-header.md)
- [`JwsAlgorithm`](./jws-algorithm.md)
- [jose — SignJWT](https://github.com/panva/jose/blob/main/docs/classes/jwt_sign.SignJWT.md)
- [jose — jwtVerify](https://github.com/panva/jose/blob/main/docs/functions/jwt_verify.jwtVerify.md)
