
/* ==========================================================
   EDGAR MODA - SISTEMA DE SELECCIÓN VIP
   Archivo: vip_share.js
   Independiente del POS y del carrito.
   ========================================================== */

(function () {
    "use strict";

    const MAX_VIP = 5;
    const vipSelection = new Set();

    // ------------------------------------------------------
    // 1. OBTENER SELECCIÓN VIP DESDE LA URL
    // ------------------------------------------------------

    function getVipIdsFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const raw = (params.get("vip") || "").trim();

        if (!raw) return [];

        return raw.split(",")
            .map(id => id.trim())
            .filter(Boolean)
            .slice(0, MAX_VIP);
    }

    // ------------------------------------------------------
    // 2. SELECCIONAR / DESSELECCIONAR PRENDAS
    // ------------------------------------------------------

    function toggleVipProduct(productId, btnEl) {
        const id = String(productId);

        if (vipSelection.has(id)) {
            vipSelection.delete(id);
        } else {
            if (vipSelection.size >= MAX_VIP) {
                alert("Puedes seleccionar máximo 5 prendas por enlace VIP.");
                return;
            }

            vipSelection.add(id);
        }

        syncVipDispatchUI();
        updateVipToolbar();

        // Actualizar botones de selección de esta prenda.
        document.querySelectorAll("[data-vip-product]").forEach(btn => {
            if (btn.dataset.vipProduct === id) {
                btn.classList.toggle(
                    "selected-vip",
                    vipSelection.has(id)
                );
            }
        });
    }

    // ------------------------------------------------------
    // 3. CONSTRUIR ENLACE VIP
    // ------------------------------------------------------

    function buildVipUrl() {
        const base =
            window.location.origin + window.location.pathname;

        const ids = Array.from(vipSelection);

        return ids.length
            ? `${base}?vip=${encodeURIComponent(ids.join(","))}`
            : base;
    }

    // ------------------------------------------------------
    // 4. ACTUALIZAR BARRA VIP
    // ------------------------------------------------------

    function updateVipToolbar() {
        const countEl = document.getElementById("vipCount");
        const barEl = document.getElementById("vipToolbar");

        if (countEl) {
            countEl.textContent = String(vipSelection.size);
        }

        if (barEl) {
            barEl.classList.toggle(
                "vip-share-hidden",
                vipSelection.size === 0
            );
        }
    }

       // ------------------------------------------------------
    // 5. COPIAR TEXTO / ENLACE VIP
    // ------------------------------------------------------

    async function copyVipText(text, fallbackLabel = "Enlace VIP") {
        const content = (text || "").trim();
        if (!content) {
            return alert("Selecciona al menos una prenda primero.");
        }

        try {
            await navigator.clipboard.writeText(content);
            alert(`${fallbackLabel} copiado al portapapeles.`);
        } catch {
            prompt(`Copia tu ${fallbackLabel.toLowerCase()}:`, content);
        }
    }

    async function copyVipLink() {
        if (!vipSelection.size) {
            return alert("Selecciona al menos una prenda primero.");
        }

        await copyVipText(buildVipUrl(), "Enlace VIP");
    }

    // ------------------------------------------------------
    // 6. ENVIAR SEGÚN CANAL ELEGIDO
    // ------------------------------------------------------

    function getVipPreviewMessage(channel = "WhatsApp") {
        const preview = document.getElementById("vipMessagePreview");
        const custom = (preview?.value || "").trim();
        if (custom) return custom;

        const url = buildVipUrl();
        return `Canal: ${channel}\nSelección VIP (${vipSelection.size}/${MAX_VIP} prendas)\nEnlace: ${url}`;
    }

    function sendVipByWhatsapp() {
        if (!vipSelection.size) {
            return alert("Selecciona al menos una prenda primero.");
        }

        const url = buildVipUrl();
        const msg = `Hola, te preparé una selección exclusiva de prendas:\n${url}`;

        window.open(
            `https://wa.me/?text=${encodeURIComponent(msg)}`,
            "_blank",
            "noopener,noreferrer"
        );
    }

    async function sendVipBySelectedChannel() {
        if (!vipSelection.size) {
            return alert("Selecciona al menos una prenda primero.");
        }

        const select = document.getElementById("vipChannelSelect");
        const channel = select?.value || "WhatsApp";

        if (channel === "WhatsApp") {
            sendVipByWhatsapp();
            return;
        }

        if (channel === "Enlace VIP") {
            await copyVipLink();
            return;
        }

        // Instagram / TikTok: copia el mensaje completo listo para pegar
        const msg = getVipPreviewMessage(channel);
        await copyVipText(msg, `Mensaje para ${channel}`);
    }


    // ------------------------------------------------------
    // 6. COPIAR ENLACE VIP
    // ------------------------------------------------------

    async function copyVipLink() {
        if (!vipSelection.size) {
            return alert("Selecciona al menos una prenda primero.");
        }

        const url = buildVipUrl();

        try {
            await navigator.clipboard.writeText(url);
            alert("Enlace VIP copiado correctamente.");
        } catch {
            prompt("Copia tu enlace VIP:", url);
        }
    }

    // ------------------------------------------------------
    // 7. SINCRONIZAR PANEL DE ENVÍO
    // ------------------------------------------------------

    function syncVipDispatchUI() {
        const box = document.getElementById("vipDispatchBox");
        const select = document.getElementById("vipChannelSelect");
        const badge = document.getElementById("vipChannelBadge");
        const preview = document.getElementById("vipMessagePreview");
        const summary = document.getElementById("vipDispatchSummary");

        const count = vipSelection.size;
        const channel = select?.value || "WhatsApp";

        if (box) {
            box.classList.toggle(
                "vip-share-hidden",
                count === 0
            );
        }

        if (badge) {
            badge.textContent = `Canal: ${channel}`;
        }

        if (summary) {
            summary.textContent =
                `${count} de ${MAX_VIP} prendas seleccionadas · Salida por ${channel}.`;
        }

        document.querySelectorAll("[data-vip-badge]").forEach(el => {
            const id = el.getAttribute("data-vip-badge");
            const active = vipSelection.has(String(id));

            el.classList.toggle("vip-share-hidden", !active);

            el.closest(".product-card, .vip-card")
                ?.classList.toggle("vip-card-selected", active);
        });

        if (preview) {
            const url = buildVipUrl();

            preview.value = count
                ? `Canal: ${channel}\nSelección VIP (${count}/${MAX_VIP} prendas)\nEnlace: ${url}`
                : "";
        }

        updateVipToolbar();
    }

    // ------------------------------------------------------
    // 8. RESTAURAR SELECCIÓN DESDE ENLACE COMPARTIDO
    // ------------------------------------------------------

    function restaurarSeleccionVIP() {
        const ids = getVipIdsFromUrl();

        ids.forEach(id => vipSelection.add(id));

        syncVipDispatchUI();

        ids.forEach(id => {
            document.querySelectorAll("[data-vip-product]").forEach(btn => {
                if (btn.dataset.vipProduct === id) {
                    btn.classList.add("selected-vip");
                }
            });
        });
    }

    // ------------------------------------------------------
    // 9. INICIALIZACIÓN
    // ------------------------------------------------------

    document.addEventListener("DOMContentLoaded", () => {

        document.getElementById("vipChannelSelect")
            ?.addEventListener("change", syncVipDispatchUI);

        document.getElementById("vipCopyPreviewBtn")
            ?.addEventListener("click", copyVipLink);

        document.getElementById("vipSendChannelBtn")
            ?.addEventListener("click", sendVipByWhatsapp);

        restaurarSeleccionVIP();

        updateVipToolbar();
    });

    // ------------------------------------------------------
    // 10. API PÚBLICA DEL MÓDULO
    // ------------------------------------------------------

    window.EdgarVipRopa = {
        toggleVipProduct,
        buildVipUrl,
        copyVipLink,
        sendVipByWhatsapp,
        getVipIdsFromUrl,
        getSelection: () => Array.from(vipSelection)
    };

    // Compatibilidad con los botones existentes.
    window.toggleVipProduct = toggleVipProduct;
    window.copyVipLink = copyVipLink;
    window.sendVipByWhatsapp = sendVipByWhatsapp;

})();
