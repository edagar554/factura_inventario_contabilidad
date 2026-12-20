/* vip_share.js - Selección y enlace VIP sin tocar el POS ni el carrito */
const vipSelection = new Set();

function getVipIdsFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get("vip") || "").trim();
    if (!raw) return [];
    return raw.split(",").map((id) => id.trim()).filter(Boolean);
}

function toggleVipProduct(productId, btnEl) {
    const id = String(productId);
    if (vipSelection.has(id)) {
        vipSelection.delete(id);
        btnEl?.classList.remove("selected-vip");
    } else {
        if (vipSelection.size >= 5) {
            return alert("Puedes seleccionar máximo 5 prendas por enlace VIP.");
        }
        vipSelection.add(id);
        btnEl?.classList.add("selected-vip");
    }
    updateVipToolbar();
}

function buildVipUrl() {
    const base = window.location.origin + window.location.pathname;
    const ids = Array.from(vipSelection).join(",");
    return ids ? `${base}?vip=${encodeURIComponent(ids)}` : base;
}

function updateVipToolbar() {
    const countEl = document.getElementById("vipCount");
    const barEl = document.getElementById("vipToolbar");
    if (countEl) countEl.textContent = String(vipSelection.size);
    function updateVipToolbar() {
    const countEl = document.getElementById("vipCount");
    const barEl = document.getElementById("vipToolbar");
    if (countEl) countEl.textContent = String(vipSelection.size);
    if (barEl) barEl.classList.toggle("vip-share-hidden", vipSelection.size === 0);
}

}

function sendVipByWhatsapp() {
    if (!vipSelection.size) return alert("Marca entre 2 y 5 prendas primero.");
    const url = buildVipUrl();
    const msg = `Hola, te preparé esta selección exclusiva de prendas:\n${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");
}

function copyVipLink() {
    if (!vipSelection.size) return alert("Marca entre 2 y 5 prendas primero.");
    navigator.clipboard?.writeText(buildVipUrl())
        .then(() => alert("Enlace VIP copiado."))
        .catch(() => prompt("Copia tu enlace VIP:", buildVipUrl()));
}
