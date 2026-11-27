/**
 * trabajo-final.js — Taller del trabajo final (6.°, 2.° A/B, 3.°, 4.°)
 *
 * GET  ?grado=prim6                      → {alumnos:{alumno_id:{campo:{v,t}}}, version}   (galería del salón)
 * GET  ?grado=prim6&alumno_id=…          → {campos:{campo:{v,t}}, version}                (un taller)
 * GET  ?grado=…&export=1 + Bearer        → {aportes:[historial completo]}                (solo profesora)
 * POST {accion:'guardar', grado, alumno_id, campos:{campo: valor}} → {ok, guardados, t}
 *
 * Supabase: tabla trabajo_final_aportes (registro: una fila por cambio, nada se
 * sobrescribe) y vista trabajo_final_actual (último valor de cada campo de cada
 * alumno). Migración 20261127_trabajo_final_aportes.sql. Cada alumno escribe
 * solo en su propio taller: el dueño es quien guarda, y sin alumno del roster
 * del salón no se guarda nada. 5.° usa app-vocacional.js (tablero de salón).
 */

const { supabase } = require("./_supabase");
const { requireTeacher } = require("./_teacherAuth");

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};
const GRADOS = ["prim6", "sec2a", "sec2b", "sec3", "sec4"];
const CAMPO = /^[a-z0-9-]{1,40}$/;
const MAX_VALOR = 4000;
const MAX_CAMPOS = 30;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const res = (statusCode, body) => ({ statusCode, headers: CORS, body: JSON.stringify(body) });

/** Lee la vista por páginas: Supabase corta en 1000 filas y un salón puede pasarse. */
async function actuales(db, grado, alumnoId, campos) {
  const filas = [];
  for (let desde = 0; ; desde += 1000) {
    let q = db.from("trabajo_final_actual").select("alumno_id, campo, valor, creado").eq("grado", grado);
    if (alumnoId) q = q.eq("alumno_id", alumnoId);
    if (campos) q = q.in("campo", campos);
    const { data, error } = await q.order("alumno_id").order("campo").range(desde, desde + 999);
    if (error) throw error;
    filas.push(...data);
    if (data.length < 1000) return filas;
  }
}

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS, body: "" };
  const db = supabase();

  try {
    if (event.httpMethod === "GET") {
      const q = event.queryStringParameters || {};
      if (!GRADOS.includes(q.grado)) return res(400, { error: "Salón no válido." });
      if (q.export) {
        const auth = requireTeacher(event);
        if (!auth.ok) return res(auth.statusCode, { error: auth.error });
        const aportes = [];
        for (let desde = 0; ; desde += 1000) {
          const { data, error } = await db.from("trabajo_final_aportes").select("*")
            .eq("grado", q.grado).is("deleted_at", null).order("creado").range(desde, desde + 999);
          if (error) throw error;
          aportes.push(...data);
          if (data.length < 1000) break;
        }
        return res(200, { aportes });
      }
      if (q.alumno_id && !UUID.test(q.alumno_id)) return res(400, { error: "Alumno no válido." });
      const filas = await actuales(db, q.grado, q.alumno_id || null);
      let version = "";
      const alumnos = {};
      for (const f of filas) {
        (alumnos[f.alumno_id] = alumnos[f.alumno_id] || {})[f.campo] = { v: f.valor, t: Date.parse(f.creado) };
        if (f.creado > version) version = f.creado;
      }
      if (q.alumno_id) return res(200, { campos: alumnos[q.alumno_id] || {}, version });
      return res(200, { alumnos, version });
    }
    if (event.httpMethod !== "POST") return res(405, { error: "Método no permitido." });

    let body;
    try { body = JSON.parse(event.body || "{}"); } catch { return res(400, { error: "JSON inválido." }); }
    if (body.accion !== "guardar") return res(400, { error: "Acción no válida." });
    const grado = body.grado;
    if (!GRADOS.includes(grado)) return res(400, { error: "Salón no válido." });
    if (!UUID.test(String(body.alumno_id || ""))) return res(400, { error: "Elige tu nombre de la lista para guardar." });
    const { data: alumno, error: aErr } = await db.from("alumnos").select("id, nombre")
      .eq("id", body.alumno_id).eq("grado", grado).is("deleted_at", null).maybeSingle();
    if (aErr) throw aErr;
    if (!alumno) return res(400, { error: "Tu nombre no está en la lista de este salón." });

    const entrada = body.campos && typeof body.campos === "object" ? Object.entries(body.campos) : [];
    if (!entrada.length || entrada.length > MAX_CAMPOS) return res(400, { error: "Nada que guardar." });
    if (entrada.some(([id]) => !CAMPO.test(id))) return res(400, { error: "Campo no válido." });

    // Solo se registra lo que cambió: el autoguardado no llena el historial de copias.
    const previos = Object.fromEntries(
      (await actuales(db, grado, alumno.id, entrada.map(([id]) => id))).map((f) => [f.campo, f.valor]));
    const filas = entrada
      .map(([campo, v]) => ({ campo, valor: String(v == null ? "" : v).slice(0, MAX_VALOR) }))
      .filter((f) => previos[f.campo] !== f.valor && !(previos[f.campo] === undefined && f.valor === ""))
      .map((f) => ({ ...f, grado, alumno_id: alumno.id, autor_raw: alumno.nombre }));
    if (filas.length) {
      const { error } = await db.from("trabajo_final_aportes").insert(filas);
      if (error) throw error;
    }
    return res(200, { ok: true, guardados: filas.length, t: Date.now() });
  } catch (e) {
    console.error("trabajo-final error:", e.message);
    const sinTabla = /trabajo_final_(aportes|actual).*(schema cache|does not exist)/i.test(e.message || "");
    return res(sinTabla ? 503 : 500, {
      error: sinTabla ? "El taller del trabajo final aún no está activado." : "No se pudo guardar. Inténtalo otra vez.",
    });
  }
};
