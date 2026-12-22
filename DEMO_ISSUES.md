# Demo security issues (planted on purpose)

These 10 issues were added on purpose to demo the Aikido IDE plugin.
All credentials below are fake. Never deploy this branch.

| # | Issue | File | What to say in the demo |
|---|---|---|---|
| 1 | SQL injection | `apps/api/src/app.ts:51` | The search text goes straight into the SQL query. A user could read other tenants' expenses. |
| 2 | Command injection | `apps/api/src/app.ts:196` | The export file name goes straight into a shell command. An admin request could run any command on the server. |
| 3 | Path traversal | `apps/api/src/app.ts:126` | The download takes any file path. `?file=../../etc/passwd` escapes the uploads folder. |
| 4 | SSRF | `apps/api/src/app.ts:133` | The server fetches any URL a user sends. It could reach internal services or cloud metadata. |
| 5 | Hardcoded JWT secret | `apps/api/src/auth.ts:6` | Anyone with the code can sign their own admin tokens. |
| 6 | JWT accepts the `none` algorithm | `apps/api/src/auth.ts:17` | Allowing `none` means tokens may not need a signature at all. |
| 7 | Hardcoded database password and API key | `apps/api/src/config.ts:2-3` | Production credentials committed to Git. They stay in history even after deletion. |
| 8 | Weak crypto for reset tokens | `apps/api/src/auth.ts:32` | MD5 plus `Math.random()` gives guessable password reset tokens. The token is also returned in the response. |
| 9 | Cross-site scripting (XSS) | `apps/web/app/page.tsx:94` | Expense descriptions render as raw HTML. A malicious description runs script in a manager's browser. |
| 10 | Insecure infrastructure | `infra/terraform/main.tf:70, 110-111` | SSH open to the whole internet, and the database is public and unencrypted. |

Note: the IDE scan focuses on code and secrets (issues 1 to 9). Issue 10 is Terraform, which shows up when the repo is scanned in the Aikido platform.

## How to reset

Check out the original commit to remove every planted issue:

```bash
git checkout 17ed74a -- apps infra
```
