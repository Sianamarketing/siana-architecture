-- Cover and Open Graph images for the ARE pass rates report.
-- hero_image_url is the Practice card and the article header.
-- og_image_url is the link preview (1200x630).
-- This does not run on a Vercel merge. It is applied to the production
-- database (project ewxeskasseihayxhqums) with the pull request.

update public.posts
set
  hero_image_url = '/practice/are-pass-rates-by-school/cover-1600x900.webp',
  og_image_url = 'https://www.sianaarchitecture.com/practice/are-pass-rates-by-school/og-1200x630.webp'
where slug = 'are-pass-rates-by-school'
  and (
    hero_image_url is distinct from '/practice/are-pass-rates-by-school/cover-1600x900.webp'
    or og_image_url is distinct from 'https://www.sianaarchitecture.com/practice/are-pass-rates-by-school/og-1200x630.webp'
  );
