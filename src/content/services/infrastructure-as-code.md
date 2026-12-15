---
title: Infrastructure as Code
summary: Everything reproducible. Terraform, GitOps and reviewable changes instead of click-ops and snowflake servers.
order: 2
---

If your infrastructure lives in console history and tribal knowledge, it is one bad day away from
being unrecoverable. I turn existing environments into code and set up the process around it.

Typical engagements:

- Terraform (or Pulumi) modules for your core stack
- Importing existing resources into IaC without breaking production
- Environment parity: dev / staging / prod from one source of truth
- Policy, state management and CI guardrails for infrastructure changes