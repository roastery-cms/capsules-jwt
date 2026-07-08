# JwsAlgorithm

O tipo `JwsAlgorithm` define os algoritmos de assinatura suportados para criar e validar JSON Web Signatures (JWS). Cada algoritmo oferece diferentes níveis de segurança, desempenho e compatibilidade.

## Algoritmos Suportados

### HMAC (Hash-based Message Authentication Code)

Algoritmos que usam uma chave compartilhada simétrica para assinar e validar tokens.

| Algoritmo | Tamanho de Hash | Chave Recomendada | Uso                                              |
|-----------|-----------------|-------------------|--------------------------------------------------|
| **HS256** | 256 bits        | ≥ 32 bytes        | Assinatura com SHA-256; para ambientes de confiança |
| **HS384** | 384 bits        | ≥ 48 bytes        | Assinatura com SHA-384; melhor segurança que HS256 |
| **HS512** | 512 bits        | ≥ 64 bytes        | Assinatura com SHA-512; máxima segurança HMAC    |

**⚠️ Aviso**: HMAC requer que cliente e servidor compartilhem a chave. Ideal para microserviços internos ou APIs entre sistemas de confiança.

### RSA (Rivest-Shamir-Adleman)

Algoritmos baseados em criptografia assimétrica com RSA (chave pública/privada).

| Algoritmo | Tamanho de Hash | Tamanho Mínimo de Chave | Compatibilidade | Desempenho |
|-----------|-----------------|------------------------|-----------------|------------|
| **RS256** | SHA-256         | 2048 bits               | Excelente       | Bom        |
| **RS384** | SHA-384         | 2048 bits               | Boa             | Bom        |
| **RS512** | SHA-512         | 2048 bits               | Boa             | Bom        |

**✓ Vantagens**:
- Chave privada mantida em sigilo; chave pública pode ser compartilhada
- Ideal para sistemas distribuídos onde o cliente só valida tokens
- Amplamente suportado por bibliotecas e plataformas

**Exemplo de uso**: Emissão de tokens por um servidor central com validação em múltiplas aplicações.

### RSASSA-PSS (RSA Signature Scheme with Appendix - Probabilistic Signature Scheme)

Variante mais segura de RSA usando Probabilistic Signature Scheme.

| Algoritmo | Tamanho de Hash | Tamanho Mínimo de Chave | Segurança |
|-----------|-----------------|------------------------|-----------|
| **PS256** | SHA-256         | 2048 bits               | Maior     |
| **PS384** | SHA-384         | 2048 bits               | Maior     |
| **PS512** | SHA-512         | 2048 bits               | Maior     |

**✓ Vantagens**:
- Mais resistente a ataques teóricos que RSA padrão
- Segurança matematicamente comprovada
- Recomendado para aplicações críticas

**⚠️ Nota**: Menos amplamente suportado que RS256, mas suporte cresce.

### ECDSA (Elliptic Curve Digital Signature Algorithm)

Algoritmos baseados em criptografia de curva elíptica, oferecendo segurança similar ao RSA com chaves menores.

| Algoritmo | Curva Elíptica | Tamanho de Assinatura | Desempenho | Segurança |
|-----------|----------------|----------------------|------------|-----------|
| **ES256** | P-256          | 64 bytes              | Excelente  | 128 bits  |
| **ES384** | P-384          | 96 bytes              | Muito Bom  | 192 bits  |
| **ES512** | P-521          | 132 bytes             | Bom        | 256 bits  |

**✓ Vantagens**:
- Chaves muito menores que RSA (256 bits ≈ 3072 bits RSA)
- Mais rápido para geração e validação de assinatura
- Excelente para dispositivos com recursos limitados
- Moderno e bem-suportado

**Exemplo de uso**: APIs mobiles, IoT, blockchains.

### EdDSA (Edwards-curve Digital Signature Algorithm)

Algoritmo moderno baseado em curvas elípticas, especialmente eficiente e seguro.

| Algoritmo | Curva      | Tamanho de Chave | Tamanho de Assinatura | Velocidade |
|-----------|------------|------------------|-----------------------|------------|
| **EdDSA** | Curve25519 | 256 bits         | 64 bytes              | Muito rápido |
| **Ed25519** | Curve25519 | 256 bits         | 64 bytes              | Muito rápido |

**✓ Vantagens**:
- Extremamente rápido e seguro
- Imune a timing attacks
- Design criptográfico moderno (2011)
- Chaves pequenas, sem necessidade de geradores de números aleatórios seguros

**⚠️ Suporte**: Suporte em crescimento, mas ainda não universal em plataformas antigas.

**Exemplo de uso**: Aplicações modernas, microsserviços, sistemas que priorizam performance.

### ML-DSA (Module-Lattice-Based Digital Signature Algorithm)

Algoritmos pós-quânticos baseados em redes (lattice-based cryptography), resistentes a ataques de computadores quânticos.

| Algoritmo | Tamanho de Chave | Tamanho de Assinatura | Segurança       |
|-----------|------------------|-----------------------|-----------------|
| **ML-DSA-44** | ~1.312 bytes  | ~2.420 bytes          | 128 bits (quântico) |
| **ML-DSA-65** | ~1.952 bytes  | ~3.293 bytes          | 192 bits (quântico) |
| **ML-DSA-87** | ~2.592 bytes  | ~4.595 bytes          | 256 bits (quântico) |

**✓ Vantagens**:
- Resistente a ataques de computadores quânticos
- Padronizado pelo NIST (FIPS 204, agosto de 2024)
- Futuro-proof para aplicações críticas

**⚠️ Considerações**:
- Ainda em fase de adoção
- Chaves e assinaturas maiores
- Suporte limitado em bibliotecas
- Para uso futuro em segurança de longo prazo

**Exemplo de uso**: Sistemas governamentais, infraestrutura crítica, proteção contra ameaças quânticas futuras.

## Guia de Seleção

### Por Caso de Uso

| Caso de Uso | Algoritmos Recomendados | Razão |
|-------------|-------------------------|-------|
| **Microserviços Internos** | HS256, HS384, HS512 | Ambiente controlado, chave compartilhada segura |
| **APIs Públicas** | RS256, ES256, EdDSA | Chave privada segura, pública pode ser exposta |
| **Aplicações Modernas** | ES256, EdDSA | Performance, segurança, chaves pequenas |
| **Segurança Crítica** | PS256, PS384, ES384 | Máxima segurança matemática comprovada |
| **Dispositivos IoT** | ES256, EdDSA | Chaves pequenas, processamento rápido |
| **Aplicações Futuro-Proof** | ML-DSA-65, ML-DSA-87 | Resistência a computadores quânticos |

### Por Compatibilidade

- **Máxima Compatibilidade**: RS256, HS256
- **Boa Compatibilidade**: ES256, EdDSA
- **Compatibilidade Emergente**: ML-DSA, PS256
- **Compatibilidade Limitada**: Sistemas legados podem não suportar EdDSA ou ML-DSA

### Por Performance

1. **Mais Rápido**: EdDSA, Ed25519
2. **Rápido**: ES256, ES384, ES512
3. **Moderado**: RS256, RS384, RS512
4. **Segurança sobre Performance**: ML-DSA, PS256, PS384, PS512
5. **Mais Lento**: HS512 (mais computação hash)

## Exemplos de Uso

### TypeScript

```typescript
import { sign, verify } from './jwt';
import type { JwsAlgorithm } from './types';

// Com EdDSA (recomendado para novo código)
const algorithm: JwsAlgorithm = 'EdDSA';
const token = sign(payload, privateKey, algorithm);
const verified = verify(token, publicKey, algorithm);

// Com ES256 (excelente compatibilidade)
const algorithm: JwsAlgorithm = 'ES256';
const token = sign(payload, privateKey, algorithm);

// Com RS256 (compatibilidade máxima)
const algorithm: JwsAlgorithm = 'RS256';
const token = sign(payload, privateKey, algorithm);
```

## Tamanhos Recomendados de Chave

| Algoritmo | Tamanho de Chave Recomendado |
|-----------|------------------------------|
| HS256, HS384, HS512 | 32, 48, 64 bytes (256, 384, 512 bits) |
| RS256, RS384, RS512 | 2048+ bits (4096 bits para máxima segurança) |
| PS256, PS384, PS512 | 2048+ bits (4096 bits para máxima segurança) |
| ES256 | P-256 (implícito no algoritmo) |
| ES384 | P-384 (implícito no algoritmo) |
| ES512 | P-521 (implícito no algoritmo) |
| EdDSA, Ed25519 | Curve25519 (256 bits, implícito) |
| ML-DSA-44, ML-DSA-65, ML-DSA-87 | Definido pelo algoritmo |

## Segurança e Boas Práticas

1. **Nunca exponha chaves privadas**, independentemente do algoritmo
2. **HMAC**: Compartilhe chaves apenas com sistemas de confiança
3. **Rotação de Chaves**: Implemente rotação periódica de chaves criptográficas
4. **Validação de Algoritmo**: Sempre especifique o algoritmo esperado ao validar
5. **Tamanho de Chave**: Use tamanhos mínimos recomendados (2048+ para RSA)
6. **Deprecation**: RS256, HS256 são legados; prefira ES256, EdDSA para novo código

## Referências

- [RFC 7518 - JSON Web Algorithms (JWA)](https://tools.ietf.org/html/rfc7518)
- [NIST FIPS 204 - ML-DSA](https://csrc.nist.gov/publications/detail/fips/204/final)
- [Curve25519 and Curve448 for ECDH and EdDSA](https://tools.ietf.org/html/rfc8037)
- [RSASSA-PSS and RSAES OAEP Algorithms](https://tools.ietf.org/html/rfc8017)
