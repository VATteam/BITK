-- Restrict anonymous execution of member read functions and trigger handlers.
-- Triggers continue to execute through their owning triggers; callers cannot invoke
-- the trigger functions directly through the exposed RPC schema.
REVOKE ALL ON FUNCTION public.my_leader() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.my_leader() TO authenticated;

REVOKE ALL ON FUNCTION public.my_team_requests() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.my_team_requests() TO authenticated;

REVOKE ALL ON FUNCTION public.cleanup_deleted_auth_profile() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.new_member_profile() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.queue_team_request_email() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.queue_stake_activated_email() FROM PUBLIC, anon, authenticated;

-- The trigger is SECURITY INVOKER; explicitly pin name resolution to the app schema.
ALTER FUNCTION public.protect_profile_identity() SET search_path = public;
