-- Five-category building review scores.
-- Nullable so existing projects stay unchanged until a review is written.
-- Shape:
--   {
--     "concept": { "score": 1-10, "why": "..." },
--     "materials_and_craft": { "score": 1-10, "why": "..." },
--     "light_and_atmosphere": { "score": 1-10, "why": "..." },
--     "place": { "score": 1-10, "why": "..." },
--     "visit_experience": { "score": 1-10, "why": "..." },
--     "standout": "concept" | "materials_and_craft" | "light_and_atmosphere" | "place" | "visit_experience",
--     "reviewed_at": "YYYY-MM-DD"
--   }

alter table public.projects
  add column if not exists review_scores jsonb;

comment on column public.projects.review_scores is
  'Optional five-category review: concept, materials_and_craft, light_and_atmosphere, place, visit_experience (each {score, why}), plus standout and reviewed_at.';
