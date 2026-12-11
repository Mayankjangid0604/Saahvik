# Third-party Claude skills

Added 11 Dec 2026 at Mayank's request (reel from nauman.visuals). Copied as files, no install scripts run. Re-copy from the source to update.

| Skill | Source | Commit | License |
|---|---|---|---|
| impeccable | https://github.com/pbakaus/impeccable | bc91dce | Apache-2.0 |
| ui-ux-pro-max | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | 95b29e8 | MIT |
| hallmark | https://github.com/Nutlope/hallmark | 04977e1 | MIT |
| humanizer | https://github.com/blader/humanizer | a32f244 | MIT |
| ponytail* | https://github.com/DietrichGebert/ponytail | 14f133a | MIT |

Optional parts call outside services only when given a key: hallmark image generation (Together AI). Left out: ui-ux-pro-max's logo/banner generators (send prompts to third-party image APIs).

## Added 11 Dec 2026 (second reel batch)

From affaan-m/everything-claude-code (MIT, commit 4adeee6). The repo has 328 skills, 72 agents and repo-wide hooks; only these 19 plain-markdown skills fit our stack, so only they are copied, renamed with an `ecc-` prefix so they don't clash with other skills:
nextjs-turbopack, react-patterns, react-performance, frontend-patterns, typescript-patterns, prisma-patterns, postgres-patterns, backend-patterns, api-design, e2e-testing, browser-qa, motion-foundations, motion-patterns, motion-advanced (where these mention "motion-foundations" they mean ecc-motion-foundations), frontend-a11y, accessibility, make-interfaces-feel-better, database-migrations, deployment-patterns.
Its hooks, MCP configs, dashboard and install scripts were not copied.

From AgriciDaniel/claude-seo (MIT, commit b209a09): full SEO and GEO audit plugin (20 sub-agents, Search Console, AI-search visibility), in `.claude/plugins/claude-seo/` without its tests, screenshots and assets. It is a plugin, so load it with `claude --plugin-dir .claude/plugins/claude-seo`. Its Python helpers need `pip install -r .claude/plugins/claude-seo/requirements.txt`. Google, DataForSEO and Moz keys are optional and are never stored in this repo.
