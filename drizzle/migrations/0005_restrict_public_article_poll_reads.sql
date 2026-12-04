ALTER POLICY "polls public read"
ON public.article_polls
TO anon, authenticated
USING (
  is_active
  AND EXISTS (
    SELECT 1
    FROM public.articles AS article
    WHERE article.id = article_polls.article_id
      AND article.status = 'published'::public.content_status
      AND article.deleted_at IS NULL
  )
);