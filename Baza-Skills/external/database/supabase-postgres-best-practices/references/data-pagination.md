---
title: Use Cursor-Based Pagination
impact: MEDIUM-HIGH
---
Prefer keyset/cursor pagination for large or frequently changing datasets. Include a deterministic tie-breaker in sort order and encode all sort columns in the cursor. Validate access scope on every page request.

Source: Supabase Agent Skills, MIT. https://www.postgresql.org/docs/current/queries-limit.html