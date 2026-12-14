# Security Policy — ZiloreMiniMap

## Supported Versions

| Version | Supported |
| --- | --- |
| `v0.0.23` (Current GA) | Yes |
| `< v0.0.23` | No (please upgrade) |

## Security Architecture & Guarantees

- **100% EAC-Safe (Zero Memory Access):** ZiloreMiniMap never reads, writes, hooks, or injects into SCUM process memory (`ReadProcessMemory`, `WriteProcessMemory`, `CreateRemoteThread`, `OpenProcess` are blocked by static CI security gates).
- **Cryptographic Signing & Supply Chain:** Official Windows releases are signed with Authenticode (`SHA-256 + DigiCert TSA`) and detached CMS `.p7s` signatures, accompanied by CycloneDX SBOM and SLSA provenance attestations.
- **Zero-Trust License Verification:** Offline ECDSA P-256 signed keys (`ZLR-POI-...`) with signed Certificate Revocation Lists (`ZLR-CRL-V1`) and DPAPI `CurrentUser` secret protection.
- **Hardened Infrastructure:** Relay, Web-SSH, License Bot, and Cloudflare Workers enforce TLS 1.2/1.3, SHA-256 constant-time token comparison, DNS-pinned Anti-SSRF, strict CSP, and bounded request bodies.

## Reporting a Vulnerability

Please report suspected security vulnerabilities privately via email:

- **Email:** `support@zilore.app`
- **Canonical `security.txt`:** `https://minimap.zilore.app/.well-known/security.txt`

Do not open public GitHub issues for undisclosed vulnerabilities. We aim to acknowledge reports within 48 hours and publish coordinated fixes with credit where requested.
