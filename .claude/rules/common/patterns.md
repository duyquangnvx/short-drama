# Common Patterns

## Skeleton Projects

When implementing new functionality:
1. Search for battle-tested skeleton projects
2. Evaluate candidates on security, extensibility, and relevance
3. Clone best match as foundation
4. Iterate within proven structure

## Design Patterns

### Repository Pattern

Encapsulate data access behind a consistent interface:
- Define standard operations: findAll, findById, create, update, delete
- Concrete implementations handle storage details (database, API, file, etc.)
- Business logic depends on the abstract interface, not the storage mechanism
- Enables easy swapping of data sources and simplifies testing with mocks

### API Response Format

Use a consistent envelope for all API responses:
- Include a success/status indicator
- Include the data payload (nullable on error)
- Include an error message field (nullable on success)
- Include metadata for paginated responses (total, page, limit)

**Exception — statically typed RPC APIs** (e.g. tRPC): return the bare success payload and throw typed errors (`TRPCError`) for failures — the framework already discriminates success/error; a success flag or custom envelope only pollutes every inferred type. The structured error envelope `{ error: { code, message, details? } }` applies to raw (non-tRPC) REST endpoints, whose callers have no type safety.