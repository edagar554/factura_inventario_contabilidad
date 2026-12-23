/* ============================================================
   EDGAR SAAS - CONECTOR SUPABASE PARA CONTADOR INTERNACIONAL
   Archivo: supabase_contador.js
   Nota: No modifica contador_internacional.js.
   ============================================================ */

(function () {
  "use strict";

  const SUPABASE_URL = "https://lfakveommtsvnqnrhasa.supabase.co";
  const SUPABASE_KEY = "sb_publishable_B00Az12gs3L3F6mAomB2eg_Bxri5R2c";
  const TABLA_CONFIG = "configuracion_contable_empresas";
  const CLAVE_LOCAL = "edgar_configuracion_contable_v1";

  let clienteSupabase = null;

  function obtenerClienteSupabase() {
    if (clienteSupabase) return clienteSupabase;

    if (window.supabase && typeof window.supabase.createClient === "function") {
      clienteSupabase = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
      );
    }

    return clienteSupabase;
  } // fin de obtenerClienteSupabase

  function guardarRespaldoLocal(clave, configuracion) {
    try {
      const actual = JSON.parse(localStorage.getItem(CLAVE_LOCAL) || "{}");
      actual[clave] = configuracion;
      localStorage.setItem(CLAVE_LOCAL, JSON.stringify(actual));
      return true;
    } catch (error) {
      console.error("Supabase Contador: error en localStorage.", error);
      return false;
    }
  } // fin de guardarRespaldoLocal

  function leerRespaldoLocal(clave) {
    try {
      const actual = JSON.parse(localStorage.getItem(CLAVE_LOCAL) || "{}");
      return actual[clave] || null;
    } catch (error) {
      console.error("Supabase Contador: error leyendo localStorage.", error);
      return null;
    }
  } // fin de leerRespaldoLocal

  async function guardarEnSupabase(configuracion) {
    const coord = window.EdgarContadorInternacional;
    const contexto = coord
      ? coord.obtenerContexto()
      : { pais: "CO", empresa: "demo" };

    const pais = (configuracion && configuracion.pais) || contexto.pais;
    const empresa = (configuracion && configuracion.empresa) || contexto.empresa;
    const claveEmpresa = `${pais}_${empresa}`;

    guardarRespaldoLocal(claveEmpresa, configuracion);

    const db = obtenerClienteSupabase();
    if (!db) {
      return { ok: false, motivo: "cliente_no_disponible" };
    }

    const fila = {
      clave_empresa: claveEmpresa,
      pais: pais,
      empresa: empresa,
      configuracion: configuracion,
      actualizado_en: new Date().toISOString()
    };

    const { data, error } = await db
      .from(TABLA_CONFIG)
      .upsert(fila, { onConflict: "clave_empresa" })
      .select()
      .single();

    if (error) {
      console.error("Supabase Contador: error al guardar:", error);
      return { ok: false, error: error };
    }

    return { ok: true, data: data };
  } // fin de guardarEnSupabase

  async function cargarDesdeSupabase(pais, empresa) {
    const claveEmpresa = `${pais}_${empresa}`;
    const local = leerRespaldoLocal(claveEmpresa);
    const db = obtenerClienteSupabase();

    if (!db) return local;

    const { data, error } = await db
      .from(TABLA_CONFIG)
      .select("configuracion")
      .eq("clave_empresa", claveEmpresa)
      .maybeSingle();

    if (error) {
      console.error("Supabase Contador: error al consultar:", error);
      return local;
    }

    if (data && data.configuracion) {
      guardarRespaldoLocal(claveEmpresa, data.configuracion);
      return data.configuracion;
    }

    return local;
  } // fin de cargarDesdeSupabase

  window.EdgarSupabaseContador = Object.freeze({
    obtenerCliente: obtenerClienteSupabase,
    guardar: guardarEnSupabase,
    cargar: cargarDesdeSupabase
  });
})(); // fin de funcion anonima supabase_contador