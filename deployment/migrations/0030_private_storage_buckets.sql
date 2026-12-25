-- Required private document/proof buckets for the independent deployment.
-- Do not alter an existing bucket's settings; this is a fresh-install provisioner.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('kyc-documents', 'kyc-documents', false, 10485760,
    ARRAY['image/jpeg', 'image/png', 'application/pdf']),
  ('deposit-proofs', 'deposit-proofs', false, 10485760,
    ARRAY['image/jpeg', 'image/png', 'application/pdf'])
ON CONFLICT (id) DO NOTHING;
