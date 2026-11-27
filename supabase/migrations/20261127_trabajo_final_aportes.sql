-- Taller del trabajo final (nov 2026): 6.°, 2.° A/B, 3.° y 4.°. Cada alumno
-- tiene su propio taller; cada cambio es una fila nueva con su autor (registro
-- con historial, nada se sobrescribe). El valor vigente de cada campo de cada
-- alumno sale de la vista trabajo_final_actual. Los campos de tipo lista son
-- JSON en texto: en SQL se leen con valor::jsonb.
-- 5.° tiene su propio tablero de salón (app_vocacional_aportes).

CREATE TABLE IF NOT EXISTS public.trabajo_final_aportes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  grado text NOT NULL CHECK (grado IN ('prim6', 'sec2a', 'sec2b', 'sec3', 'sec4')),
  alumno_id uuid NOT NULL REFERENCES public.alumnos(id) ON DELETE CASCADE,
  autor_raw text NOT NULL,
  campo text NOT NULL CHECK (campo ~ '^[a-z0-9-]{1,40}$'),
  valor text NOT NULL CHECK (char_length(valor) <= 4000),
  creado timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz
);

CREATE INDEX IF NOT EXISTS trabajo_final_aportes_alumno_idx
  ON public.trabajo_final_aportes (grado, alumno_id, campo, creado DESC)
  WHERE deleted_at IS NULL;

ALTER TABLE public.trabajo_final_aportes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.trabajo_final_aportes FROM anon, authenticated;
GRANT ALL ON TABLE public.trabajo_final_aportes TO service_role;

CREATE OR REPLACE VIEW public.trabajo_final_actual WITH (security_invoker = true) AS
  SELECT DISTINCT ON (grado, alumno_id, campo)
    grado, alumno_id, campo, valor, autor_raw, creado
  FROM public.trabajo_final_aportes
  WHERE deleted_at IS NULL
  ORDER BY grado, alumno_id, campo, creado DESC;
REVOKE ALL ON public.trabajo_final_actual FROM anon, authenticated;
GRANT SELECT ON public.trabajo_final_actual TO service_role;
