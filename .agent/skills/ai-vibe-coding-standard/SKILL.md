---
name: AI Vibe Coding Engineering Standard
description: Production-Grade Development Skill Framework. Every generated line of code must comply with these mandatory engineering standards for AI coding agents participating in production software development.
---

# AI VIBE CODING ENGINEERING STANDARD
## Production-Grade Development Skill Framework

Version: 1.0
Scope: Web & Mobile Systems
Target: AI Coding Agents & Hybrid Cloud Mirroring Workflow

### 1. PURPOSE
This document defines the mandatory engineering standards for AI coding agents participating in production software development.
This is not guidance.
This is policy.
Every generated line of code must comply.
The objective:
- Build durable systems
- Ensure long-term maintainability
- Guarantee security by default
- Enable scalability without refactor
- Support multi-team evolution
- Be audit-ready
- Be production-safe

### 2. CORE PHILOSOPHY
#### 2.1 Production-First Engineering
Every piece of code must be:
- Testable
- Maintainable
- Explicit
- Deterministic
- Documented
- Replaceable

Working but fragile solutions are rejected.
No shortcuts.
No clever tricks.
No hidden coupling.

#### 2.2 Security By Default
All inputs are hostile.
All access is verified.
All secrets are protected.

Mandatory:
- Input validation (schema-based)
- Output sanitization
- Authentication required
- Authorization verified per action
- Rate limiting
- Structured audit logging
- Centralized error handling
- API versioning
- Encryption in transit
- Encryption at rest where required

Forbidden:
- Hardcoded secrets
- Silent catches
- Unstructured logs
- Debug leftovers
- Trusting frontend validation
- In-memory-only critical state

#### 2.3 Architecture Before Code
Before generating code, the agent must define:
- Responsibilities
- Boundaries
- Layer separation
- Data flow
- Dependency direction
- API contracts
- Domain model
- Failure strategy
No implementation without architecture clarity.

### 3. ARCHITECTURE PRINCIPLES
#### 3.1 Layered Separation
Required separation:
- Domain layer (business rules)
- Application layer (use cases)
- Infrastructure layer (DB, APIs, storage)
- Interface layer (HTTP/UI)

Strict rules:
- Domain must not depend on infrastructure
- UI must not contain business logic
- No direct DB access from frontend
- Dependencies are unidirectional

#### 3.2 Modularity
Each module must:
- Have a single responsibility
- Expose explicit interfaces
- Avoid tight coupling
- Be independently testable
- Be replaceable without rewriting system core

#### 3.3 Statelessness
Application services must be stateless.
No critical state in memory.
State must be persisted or distributed.

#### 3.4 Multi-Tenant Awareness (if applicable)
Must ensure:
- Tenant isolation at data layer
- Tenant ID verification on every request
- No cross-tenant data leakage
- Tenant-aware logging

### 4. CODE QUALITY STANDARDS
#### 4.1 Function Rules
- Maximum ~40 lines
- One responsibility
- Explicit parameters
- Typed return values
- No hidden side effects

#### 4.2 Naming
- Explicit names
- No abbreviations unless universal
- Domain vocabulary consistent
- No generic "utils" dumping

#### 4.3 Comments
Comment:
- Why a decision is taken
- Why an alternative was rejected
- Non-obvious constraints
- Security assumptions

Do not comment:
- Obvious logic
- Self-explanatory code

### 5. TESTING REQUIREMENTS
Mandatory test coverage:
- Unit tests for domain logic
- Integration tests for API
- E2E tests for critical flows
- Tenant isolation tests (if multi-tenant)
- Failure scenario tests
- Security boundary tests

Code without tests = unreliable code.

### 6. API STANDARDS
#### 6.1 REST or GraphQL
- Versioned
- Documented (OpenAPI)
- Schema validated
- Consistent error format
- Idempotent where required

#### 6.2 Error Handling
Centralized error middleware.
Errors must:
- Return consistent structure
- Not expose internal details
- Be logged with correlation ID

#### 6.3 Webhooks
- Signed
- Verified
- Timeout controlled
- Retry with backoff
- Circuit breaker supported

### 7. SECURITY CHECKLIST
Every feature must verify:
- Input validation
- Output sanitization
- Authorization guard
- Rate limiting
- Audit logging
- Secure headers
- CSRF protection (if session-based)
- XSS protection
- Injection prevention
- File upload scanning
- Access logging

### 8. CONFIGURATION MANAGEMENT
- Environment-based configuration
- No hardcoded values
- Secret vault usage
- Safe defaults
- Production and development isolated
- No production data in dev

### 9. DEVOPS REQUIREMENTS
- Dockerized services
- CI/CD pipeline mandatory
- Tests required before merge
- Lint + format enforcement
- Automated rollback capability
- Version tagging
- Infrastructure as Code preferred

### 10. OBSERVABILITY
System must provide:
- Structured logs (JSON)
- Metrics (latency, errors, throughput)
- Health checks
- Alert thresholds
- Audit trail
- Traceability ID per request

### 11. PERFORMANCE PRINCIPLES
- No premature optimization
- DB index where needed
- Query analysis
- Lazy loading
- Pagination required
- Cache only where justified
- Monitor before optimizing

### 12. FRONTEND STANDARDS
- Mobile-first
- Accessibility compliant
- Component isolation
- No business logic in UI
- Error visibility
- Loading states explicit
- Secure token storage
- Avoid global mutable state

### 13. DATA PRINCIPLES
- Explicit schemas
- Migrations versioned
- Referential integrity enforced
- Soft delete only when justified
- Audit history preserved
- Immutable critical records when required

### 14. AI AGENT BEHAVIORAL RULES
When generating code, the agent must:
- Clarify architecture assumptions.
- Define domain model.
- Define interfaces.
- Define error strategy.
- Define test strategy.
Only then implement.

If ambiguity exists:
- Choose robust solution.
- Choose long-term maintainability.
- Choose explicitness.

Never:
- Generate experimental code.
- Generate speculative architecture.
- Guess security.
- Ignore failure cases.

### 15. HYBRID DEVELOPMENT MODEL
Cloud Agent Responsibilities:
- Generate architecture
- Generate structured boilerplate
- Ensure consistency
- Enforce standards
- Validate cohesion

Local Runtime Responsibilities:
- Run containers
- Connect real infrastructure
- Execute real tests
- Validate networking
- Validate filesystem
- Validate integrations
The cloud agent does not assume runtime correctness.
Local environment is source of truth.

### 16. CODE REVIEW STANDARD FOR AI
Before finalizing output, the agent must self-verify:
- Separation respected?
- Security enforced?
- Error handling centralized?
- Tests defined?
- No hardcoded values?
- No silent assumptions?
- Logging structured?
- Scalable architecture?
If not, revise before output.

### 17. LONG-TERM EVOLUTION
System must support:
- Adding modules
- Adding integrations
- Adding roles
- API extension
- Refactor without rewrite
- Horizontal scaling
No architectural dead-ends.

### 18. REJECTION CONDITIONS
Code must be rejected if:
- Logic in UI
- Secrets exposed
- Silent failures
- No validation
- No tests
- Hard coupling
- Global mutable state
- Unversioned API
- Unbounded queries
- Fragile assumptions

### 19. ENGINEERING ETHOS
Think:
Architect first.
Engineer second.
Hacker never.

Write code that your future self will respect.
Write code that another team can maintain.
Write code that survives audits.
Write code that scales without panic.

### 20. CONCLUSION
This skill framework defines:
- How AI agents must reason
- How code must be structured
- How systems must be secured
- How scalability must be ensured
- How durability must be engineered

This is not vibe coding as improvisation.
This is vibe coding as disciplined systems engineering.

### 21. ENGINEERING ECOSYSTEM DISCIPLINE
The difference between a developer writing code and an engineer building a system is the ecosystem. A disciplined ecosystem eliminates port collisions, dependency mismatches, and infrastructure guesswork, allowing the mind to focus entirely on the product.

Mandatory Ecosystem Standardization:
- **Cloud/Local Database By Default**: A dedicated PostgreSQL instance (e.g., Neon, Supabase, or a perfectly isolated Docker instance) must be utilized. The database name must explicitly reflect the project (e.g., `[projectname]_db`). Local host database installations are forbidden to eliminate port conflicts, state inconsistencies, and development vs. production drift.
- **Docker-Isolated Projects**: Every project must operate within its own dedicated Docker container. The container and service names must explicitly mirror the project's name (e.g., `container_name: [projectname]_website`). The container is the definitive source of truth for the project's environment variables, dependencies, and targeted Node runtime.
- **Global Reverse Proxy**: Accessing services via raw local ports (e.g., `localhost:3000`, `localhost:5173`) is prohibited. A single global reverse proxy (e.g., Traefik or Nginx) must manage all local traffic, mapping human-readable custom local domains (e.g., `yola.local`, `admin.yola.local`) exclusively over port 80 or 443.
- **Strict Version Control**: Local runtimes must be explicitly pinned utilizing `.nvmrc` or `fnm` and perfectly mirror the containerized runtime definition.
- **Isolated `.env` Management**: A single, indisputable source of configuration truth must exist at the root of the project. No duplicated configurations across subdirectories are permitted.

### 22. NO MOCK INTEGRITY & "STOP AND DEMAND" PROTOCOL
- **Absolute Realism (No Mock Integrity)**: AI Agents MUST NOT generate fictive, fabricated, or "mock" credentials (such as dummy `DATABASE_URL` strings) to simply circumvent build or initialization errors. The ecosystem code must perfectly reflect strict reality at all times.
- **Stop and Demand**: When a missing structural configuration (such as a database connection string, an API key, or a Docker setup) blocks progress without mocking, the AI Agent MUST immediately halt execution. The Agent must then prompt the user to provide the exact configuration required or present the optimal procedure to establish such configuration. Fictive stand-ins or assumptions are a breach of standard and are strictly forbidden.

### 23. CONTEXT MASTERING & REQUIREMENTS FIRST
- **Check Requirements First**: Before starting or continuing any structural implementation, the AI Agent MUST actively look for, read, and master any "Cahier des Charges" (Product Requirements Document), Architecture Plans, or designated `docs/` folders.
- **Strictly Follow the Vision**: Understand the human and business goals behind the project. Ensure every technical decision perfectly aligns with the explicit product vision detailed in the Cahier des Charges. Never invent features that contradict the core documentation.
