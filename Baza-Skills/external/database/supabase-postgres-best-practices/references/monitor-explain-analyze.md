---
title: Use EXPLAIN ANALYZE
impact: HIGH
---
Use `EXPLAIN (ANALYZE, BUFFERS)` on representative queries to locate scans, row-estimation errors, join loops, sort spills and I/O pressure. Remember ANALYZE executes the query; use caution with writes or expensive production queries.

Source: Supabase Agent Skills, MIT. https://www.postgresql.org/docs/current/using-explain.html