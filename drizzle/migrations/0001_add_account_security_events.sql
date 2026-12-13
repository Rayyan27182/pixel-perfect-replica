CREATE TABLE public.account_security_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  event_type text NOT NULL CHECK (event_type IN ('signed_in', 'new_device_sign_in', 'profile_updated', 'password_changed', 'email_change_requested', 'phone_updated', 'two_factor_enabled', 'two_factor_disabled', 'other_sessions_signed_out')),
  detail text NOT NULL DEFAULT '',
  device_hash text,
  device_label text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.account_security_events TO authenticated;
GRANT ALL ON public.account_security_events TO service_role;

ALTER TABLE public.account_security_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "own security events select"
ON public.account_security_events FOR SELECT TO authenticated
USING (user_id = (select auth.uid()));

CREATE POLICY "own security events insert"
ON public.account_security_events FOR INSERT TO authenticated
WITH CHECK (user_id = (select auth.uid()));

CREATE INDEX account_security_events_user_created_idx
ON public.account_security_events (user_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.log_profile_security_event()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.account_security_events (user_id, event_type, detail)
  VALUES (NEW.id, 'profile_updated', 'Contact or delivery details updated');
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.log_profile_security_event() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.log_profile_security_event() TO service_role;

CREATE TRIGGER profiles_log_security_event
AFTER UPDATE OF full_name, phone, address ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.log_profile_security_event();