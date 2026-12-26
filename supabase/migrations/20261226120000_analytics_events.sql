-- Daily counters for named events (first one: 'mcp_copy'). Aggregate only, no identifiers.
CREATE TABLE IF NOT EXISTS public.analytics_events (
  day   date   NOT NULL,
  name  text   NOT NULL,
  count bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (day, name)
);
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.analytics_events FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.analytics_track_event(p_name text)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  INSERT INTO public.analytics_events (day, name, count)
  SELECT (now() AT TIME ZONE 'Africa/Cairo')::date, p_name, 1
  WHERE p_name IN ('mcp_copy')
  ON CONFLICT (day, name) DO UPDATE SET count = public.analytics_events.count + 1;
$$;
REVOKE ALL ON FUNCTION public.analytics_track_event(text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.analytics_track_event(text) TO service_role;
