-- Restrict role checks to authenticated application sessions.
-- PostgreSQL grants EXECUTE on new functions to PUBLIC by default unless revoked.
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
