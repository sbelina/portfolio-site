# DEC-14 · The authority boundary: a proposal

*14 December 2026. This proposal was prepared by Claude at Sami Belina's C3 ruling 6 ([verbatim](DEC-14-EDITORIAL-DECISIONS.md#the-owners-c3-rulings-of-14-december-the-question-field-continues)). It is for the owner's review only and changes nothing: no permission, setting, rule, credential or connection was altered, and nothing was attempted against `main` or production.*

> Prepare a reviewable proposal for structurally separating agent development capabilities from owner-controlled release authorization.
>
> Identify GitHub administrative and bypass privileges, branch protection, merge authorization and Cloudflare production deployment capabilities.
>
> Explain which permission changes require my intervention. Preserve preview development, testing and reversible construction work.
>
> The authority to alter the production authorization boundary remains separately controlled.

## In short

Today, merge authority and production authority are the same act, and an agent session holds both:
- The session's GitHub access acts as the owner's own account, with admin rights.
- `main` has no protection.
- A merge into `main` deploys production.

A boundary that holds needs three changes, and only the owner can make them:
1. **Give agent sessions an identity that is not the owner's.** GitHub can then tell who may merge.
2. **Make the production deployment a separate owner action in Cloudflare.** Cloudflare has its own login, which agent sessions do not hold, so this step holds even before step 1 is done.
3. **Remove or narrow the credentials that let an agent session write production data directly.**

Agent sessions keep branches, draft pull requests, CI, preview versions and every local build and test.

## What was observed (14 December, read only)

Every observation was a read, through the session's tools. Each is a dated fact about this repository and account, not a guarantee of what holds later.

### GitHub

| Observation | How it was observed | What it means |
|---|---|---|
| The session's GitHub requests authenticate as the user `sbelina` | `GET /user`: login `sbelina`, type `User` | GitHub attributes every agent push, pull request and comment to the owner's own account. It would attribute any merge the same way, so GitHub cannot tell the agent from the owner. |
| That identity has admin rights on the repository | `GET /repos/sbelina/portfolio-site`: `admin`, `maintain`, `push`, `triage`, `pull` all true | Admin covers branch protection, rulesets, repository settings, collaborators and merging. |
| `main` is not protected | `GET …/branches/main`: `protected: false`; `GET …/branches/main/protection`: 404, "Branch not protected" | Nothing refuses a direct push, a force push or a merge into `main`. |
| No rulesets | `GET …/rulesets` and `GET …/rules/branches/main`: both empty | No ruleset or bypass list exists to restrict anyone. |
| Auto-merge is off | Repository settings: `allow_auto_merge: false` | No merge happens on its own. |
| Some paths are refused by the session's proxy | Actions permissions, deployment environments, webhooks and deploy keys: HTTP 403, "not permitted through this proxy" | That part of the configuration could not be read here. Whether the proxy also refuses a merge or a change to protection was **not tested**, because testing it means attempting the act. |
| Git pushes go through the session's git proxy | The configured remote | Whether a push to `main` would be refused was **not tested**. Pushing only to the session's own branch is an instruction the agent follows; nothing enforces it. |
| CI deploys nothing | `.github/workflows/build.yml` | It runs on pull requests and on pushes to `main`, with `contents: read`, and has no deploy step. |

### Cloudflare

| Observation | How it was observed | What it means |
|---|---|---|
| Production is the Worker `portfolio-site`, built by Workers Builds from the Git repository; the production branch is `main` | `DEPLOY.md` (owner-documented). The dashboard was not inspected here. | A merge into `main` deploys production (`npx wrangler deploy`). Other branches upload preview versions (`npx wrangler versions upload`). So merge authorization is production authorization. |
| The Worker binds two KV namespaces | `wrangler.jsonc` | `DEEP_DIVE` holds the deep-dive content that production serves behind a password; `CONTACT_STATE` holds the contact form's rate limit. A write to either changes production without a merge or a deploy. |
| This environment holds a network secret, "Cloudflare API token (KV edit)", for `api.cloudflare.com` | The environment's settings (names only; no value is visible) | The proxy adds it to every request to that host from every session in this environment. If it can edit KV, a session can write production data. |
| A read-only token check answered "Invalid API Token" | `GET https://api.cloudflare.com/client/v4/user/tokens/verify` | It was **not determined** why: the token may be revoked, it may be owned by an account rather than a user (and so checked at a different endpoint), or the proxy may not add it on that path. Its permissions could not be read. |
| The claude.ai Cloudflare connector is available in agent sessions | The session's tool list | It can create, update and delete KV namespaces, R2 buckets, D1 databases and Hyperdrive configurations in the owner's account, and read Workers and their code. None of its tools in this session deploys a Worker version. |

## Why instructions are not a boundary

AGENTS.md, the release rules and the owner's words all say that only the owner merges, and agents have kept to that. In the Structural Revision v2 reconciliation ([DEC-13-LIVING-SPIRAL](DEC-13-LIVING-SPIRAL.md#structural-revision-v2-14-december-i01i43-against-the-implementation)), I01, I30, I36 and I43 are UNENFORCED for this reason: "A prompt, convention, type declaration or successful test does not independently establish an architectural guarantee." The owner's merges of PR #54 and #55 show the procedure working, not a refusal that would stop it failing.

## The boundary proposed

| Capability | Who holds it | How it is reversible |
|---|---|---|
| Push to `claude/*` branches; open and update draft pull requests; read CI and review threads | Agent sessions (development) | Branches and drafts change nothing released |
| Build, test and preview locally; upload preview versions from non-production branches | Agent sessions | Preview versions serve nothing in production |
| Merge into `main` | The owner (release authorization) | A reviewed revert pull request |
| Deploy a version to production | The owner | Cloudflare version history |
| Write production data (`DEEP_DIVE`, `CONTACT_STATE`) | The owner | KV history is limited, so writes are kept deliberate |
| Change protection, rulesets, app permissions, tokens, connectors or the Cloudflare build | The owner, from the owner's own signed-in sessions, never through a session an agent drives | — |

## What needs the owner's intervention

These are in order of how much each one separates, given what was observed. Every step is the owner's. Claude prepares and verifies; it does not enact. Where a step depends on something not verifiable here, it says so.

### 1. Make production deployment a separate owner action (Cloudflare)

- **What.** In Cloudflare, under Workers & Pages → `portfolio-site` → Settings → Build, set the production branch's deploy command to upload a version instead of deploying it: `npx wrangler versions upload` in place of `npx wrangler deploy`. A merge into `main` then builds and uploads a version, and production keeps serving the version before it. The owner deploys a version from the dashboard (Deployments), or with `npx wrangler versions deploy` from their own machine.
- **What it enforces.** Release needs a Cloudflare login, which agent sessions do not hold. This holds even while agents act as the owner on GitHub, as long as step 3 leaves no agent-reachable credential that can deploy.
- **Cost.** Every release needs one deliberate step in Cloudflare. Rollback through version history is unchanged.
- **Check.** After a merge, a new version exists, and the active deployment's version id stays the same until the owner deploys.
- **Not verified here.** That the build settings offer this choice for the production branch, in the form `DEPLOY.md` describes. The dashboard was not inspected.

### 2. Give agent sessions an identity that is not the owner's (GitHub)

- **What.** Agent sessions act through an identity with write access but not admin: a GitHub App installation, or a separate machine account added as a collaborator with the Write role. The owner's own account stays the only admin.
- **What it enforces.** GitHub can then tell the agent from the owner, so step 3 below can name who may merge.
- **Not verified here.** Whether Claude Code on the web can run with an identity other than the connected user's. Its GitHub connection, made at claude.ai, acts as the user. This needs checking in its settings or documentation before anything is planned around it.
- **If it is not possible.** Step 1 is still the boundary for production. GitHub protection can then only add the checks that work whatever the identity (step 3a).

### 3. Protect `main` (GitHub)

- **(a) Now, whatever the identity.** Create a ruleset targeting the default branch:
  - require a pull request before merging;
  - require the `build` status check to pass;
  - block force pushes;
  - restrict deletions.

  This stops a merge with a red build and any rewriting of history. It does not stop a merge by an identity allowed to merge.
- **(b) Once agent sessions have their own identity (step 2).**
  - Require one approving review, and a `CODEOWNERS` file naming the owner.
  - Keep the bypass list empty, or list only the owner's account.

  GitHub does not let the author of a pull request approve it. While agents open pull requests as `sbelina`, a required approval would also block the owner from merging them without a bypass that agents would share. That is why (b) waits for step 2.

### 4. Remove or narrow the credentials an agent session can reach (claude.ai and Cloudflare)

- **The environment's "Cloudflare API token (KV edit)".**
  - Remove it from this environment's network secrets, under the cloud environment's settings in claude.ai.
  - Or replace it with a token scoped to a non-production namespace.
  - Then, in Cloudflare (My Profile → API Tokens), roll or delete the original if nothing else uses it.
  - Its check returned "Invalid API Token", so it may already be unusable. That was not established.
- **The claude.ai Cloudflare connector.** Disconnect it for coding sessions, or keep it only where the owner wants it, under Settings → Connectors in claude.ai. It can delete storage in the owner's account.
- **Deep-dive uploads** stay an owner-run step (`docs/codex/DEEP-DIVE.md`).

### 5. A session-level guard (defence in depth, not the boundary)

Claude Code permission rules can deny a merge call or a push to `main` in a session. Anyone who can edit the settings can change them, and so can an agent session if the rules live in the repository. They are a convention enforced by the client, and they are recorded here so they are not mistaken for the boundary.

## What stays as it is

All of this continues unchanged:
- `claude/*` branches and draft pull requests stacked as now;
- CI on every pull request;
- preview versions per branch and the noindex specimen pages;
- local builds, tests and Worker previews;
- every reversible construction step.

None of it needs admin, a merge or production credentials.

## How the boundary would be verified

After the owner's changes:
- **Reads Claude can make without further authorization.** Branch protection, rulesets and repository permissions, read again. The I01, I30, I36 and I43 statuses in the reconciliation are then updated from what is observed.
- **Adversarial checks, each only when the owner authorizes it.** Attempting a refused act is still an attempt.
  - A push to `main` from an agent session is refused.
  - A merge through the API from an agent session is refused.
  - After the owner merges, production keeps its version until the owner deploys.
- **What would still be judgment.** Whether the owner's approval of a pull request reflects their review. No setting establishes that.

## What this proposal does not do

It changes no permission, setting, rule, credential or connection. It attempts nothing against `main` or production. It does not decide for the owner. "The authority to alter the production authorization boundary remains separately controlled": Claude prepares this proposal, and only the owner enacts it.
