# Architecture Rules For Agents (CLAUDE/CODEX)

The same rule set `horizon-dashboard` follows, applied to the game client:
group by feature, not by kind.

## Scope

- This rule set applies to `horizon-browser-game`.
- The sibling project it came from is `horizon-dashboard`.

# ARCHITECTURE_RULES

## Mandatory Pre-Work

All coding agents (Codex, Claude, or any automated contributor) **must read this file before making any code change**.

---

## 1) Scope

- These architecture rules are mandatory for this project.
- Any new feature, refactor, or file move must follow this document.
- If an exception is needed, document it explicitly in the implementation notes/PR.

---

## 2) State Management and Data Flow

- Use `Context + Provider` patterns to avoid prop-drilling.
- Do not pass shared state through multiple component levels unless it is strictly local UI state.
- Each domain should expose a provider and a typed access hook when needed.
- Keep business logic out of presentational components.

---

## 3) Models and Domain Design

- Define explicit, typed models for domain entities.
- Keep model definitions centralized and reusable.
- Avoid ad-hoc object shapes spread across components.
- Validate incoming external data (API/local storage/imported JSON) before using it in views.

---

## 4) Manager Classes + Provider Access

- Use manager classes to encapsulate domain operations/state transitions.
- Managers should be instantiated and exposed through providers.
- Components must consume managers/state through provider APIs, not through direct global singletons.
- Keep side effects and orchestration inside managers/providers, not in UI leaf components.

---

## 5) Styling Rules (Tailwind + Global Theme)

- Use **Tailwind CSS** for component styling (`className` utilities in components).
- Define theme tokens/variables in `global.css`.
- Global CSS should be minimal and design-token oriented (colors, spacing tokens, typography scales, etc.).
- Do not replace Tailwind utility usage with large component-level custom CSS unless there is a strong reason.

---

## 6) Folder Structure (Required)

Group by feature, not by kind. A feature owns its api client, its dtos, its
screens and its components, so everything one entity needs is in one folder and
deleting the entity means deleting one folder.

```txt
src/
  app/            # bootstrap, routing, and the screens no feature owns
    api/          # HorizonApiClient, the composition root of every client
    layouts/      # Auth, Game (header, footer, toolbar)
    providers/    # Api, Account, Game, Socket, ActionPanel, Notification
    views/        # Home, Account, Auth, NotFound, Game
    sitemap.tsx   # every route in one place
  features/       # one folder per domain entity
    <feature>/
      api/        # the entity's api client
      lib/        # the entity's dtos and types
      pages/      # the entity's screens (the game panels live here)
      components/ # components only this feature uses
      hooks/      # the entity's actions and queries
      index.ts    # the feature's public surface
  shared/         # everything used by more than one feature
    api/          # base clients, request plumbing, game basics
    components/
    hooks/
    lang/
    lib/          # base dtos, the game payload, session types
    partials/
    types/
    utils/
```

Rules:

- A feature may import from `shared/`. A feature must not import from another
  feature except through that feature's `index.ts`.
- `shared/` must not import from `features/`. If shared code needs a feature's
  type, the type belongs in `shared/lib`.
- Anything used by two features moves to `shared/`. Anything used by one moves
  into that feature.
- `app/` wires the application together and owns the screens that belong to no
  single entity.

Documented exceptions (section 1 requires naming these):

- Feature screens import `providers/*`, which lives under `app/`. The api
  client, the logged account, the socket and the game payload are all wired at
  the root, and a panel cannot render without them. Closing it means passing
  every provider value down as props. Until then, this is the one arrow
  pointing the wrong way.
- The `Game*Dto` payload types and `LoggedUserDto` live in `shared/lib`, not in
  a feature. Every feature reads the game basics, and the base api clients need
  the session token to sign a request; section 6 says a type shared code needs
  belongs in `shared/lib`.

## 11) Aliases

The tsconfig/vite aliases hide the physical folders, so an import never spells
out `../../..`:

| alias | resolves to |
| --- | --- |
| `config` | `src/config.ts` |
| `api`, `components`, `partials`, `lib`, `hooks`, `utils`, `lang`, `assets` | `src/shared/*` |
| `layouts`, `providers`, `pages` | `src/app/*` |
| `app`, `shared`, `features` | the three top level folders |

A feature is always imported by its folder (`features/buildings`), never by a
file inside it.

## 7) Feature-Level File Structure (Mandatory)

When creating or refactoring hooks/components, use this per-feature structure:

```txt
FeatureName/
  FeatureName.tsx|ts   # Only one component or one hook per file
  constants.ts         # Constants only
  utils.ts             # Reusable helper functions only
  types.ts             # Type aliases and interfaces only
  index.ts             # Public exports
```

Rules:

- One hook per file (`useSomething.ts`).
- One component per file (`Something.tsx`).
- Do not declare reusable helpers/constants/types inside component or hook files.
- Move helper functions to `utils.ts`.
- Move constants to `constants.ts`.
- Move interfaces/types to `types.ts`.
- Keep support files as siblings of the hook/component they support.
- If a hook/component grows, create its own folder and expose public API via `index.ts`.
- Preserve existing public imports by re-exporting from local `index.ts` files.

---

## 8) Routing Conventions (Mandatory)

- Centralize app routes in one shared file (for example: `src/lib/routes.ts`) using constant objects (`as const`).
- Do not hardcode route strings in `navigate(...)`, `<Link to=...>`, `<Route path=...>`, menu config, or sitemap config.
- For dynamic routes and query-based routes, expose helper functions (for example: `getShipRoute(id)`).
- Centralize query parameter keys in route constants (for example: `RouteQueryParam`) and reuse them consistently.

---

## 9) i18n Rules

- Store translation resources in `lang/`.
- Avoid hardcoded user-facing strings in reusable components when i18n is expected.
- Keep translation keys consistent and domain-oriented.

---

## 10) Implementation Discipline

- Prefer clear boundaries: UI layer, provider layer, domain logic layer.
- Prefer small, composable modules over monolithic files.
- Keep APIs typed and explicit.
- New features must follow these rules unless an exception is documented in the implementation notes/PR.
