-- Keep role-check helpers unavailable to anonymous and PUBLIC callers.
-- All application authorization is evaluated for authenticated users; backend
-- service tasks retain the explicit service_role grant.
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
