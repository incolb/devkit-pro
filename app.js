/* DevKit: browser-only developer utilities. No network requests or third-party dependencies. */
"use strict";
const byId = (id) => document.getElementById(id);
const announce = (id, message, error = false) => {
  const node = byId(id);
  node.textContent = message;
  node.classList.toggle("error", error);
};
async function copyValue(value, statusId) {
  if (!value || /appears here|will appear here|Click generate/.test(value)) {
    announce(statusId, "There is no generated value to copy yet.", true); return;
  }
  try { await navigator.clipboard.writeText(value); announce(statusId, "Copied to clipboard."); }
  catch { announce(statusId, "Clipboard permission unavailable. Select and copy the value manually.", true); }
}

// JSON: parse first, then serialize. This avoids treating malformed input as valid.
byId("jsonFormat").addEventListener("click", () => {
  try { byId("jsonInput").value = JSON.stringify(JSON.parse(byId("jsonInput").value), null, 2); announce("jsonStatus", "Valid JSON. Formatted successfully."); }
  catch (error) { announce("jsonStatus", `Invalid JSON: ${error.message}`, true); }
});
byId("jsonMinify").addEventListener("click", () => {
  try { byId("jsonInput").value = JSON.stringify(JSON.parse(byId("jsonInput").value)); announce("jsonStatus", "Valid JSON. Minified successfully."); }
  catch (error) { announce("jsonStatus", `Invalid JSON: ${error.message}`, true); }
});
byId("jsonClear").addEventListener("click", () => { byId("jsonInput").value = ""; announce("jsonStatus", "Input cleared."); });

// Base64 conversion preserves UTF-8 text.
byId("baseEncode").addEventListener("click", () => {
  try { byId("baseInput").value = btoa(String.fromCharCode(...new TextEncoder().encode(byId("baseInput").value))); announce("baseStatus", "Text encoded to Base64."); }
  catch (error) { announce("baseStatus", `Encoding failed: ${error.message}`, true); }
});
byId("baseDecode").addEventListener("click", () => {
  try {
    const binary = atob(byId("baseInput").value.trim());
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
    byId("baseInput").value = new TextDecoder("utf-8", {fatal:true}).decode(bytes);
    announce("baseStatus", "Base64 decoded successfully.");
  } catch { announce("baseStatus", "Invalid Base64 or invalid UTF-8 input.", true); }
});
byId("baseClear").addEventListener("click", () => { byId("baseInput").value = ""; announce("baseStatus", "Input cleared."); });

// Cryptographically secure random values.
function randomUUIDv4() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const h = [...bytes].map(v => v.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
}
byId("uuidGenerate").addEventListener("click", () => { byId("uuidOutput").textContent = randomUUIDv4(); announce("uuidStatus", "UUID v4 generated."); });
byId("uuidCopy").addEventListener("click", () => copyValue(byId("uuidOutput").textContent, "uuidStatus"));

byId("passLength").addEventListener("input", e => byId("passLengthValue").textContent = e.target.value);
byId("passGenerate").addEventListener("click", () => {
  let alphabet = "";
  if (byId("passUpper").checked) alphabet += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (byId("passLower").checked) alphabet += "abcdefghijklmnopqrstuvwxyz";
  if (byId("passNumbers").checked) alphabet += "0123456789";
  if (byId("passSymbols").checked) alphabet += "!@#$%^&*()-_=+[]{};:,.?";
  if (!alphabet) { announce("passStatus", "Choose at least one character set.", true); return; }
  // Rejection sampling prevents modulo bias when mapping random bytes to alphabet indexes.
  const length = Number(byId("passLength").value);
  const cutoff = Math.floor(256 / alphabet.length) * alphabet.length;
  let password = "";
  while (password.length < length) {
    const bytes = crypto.getRandomValues(new Uint8Array(Math.max(32, (length-password.length)*2)));
    for (const byte of bytes) {
      if (byte < cutoff) password += alphabet[byte % alphabet.length];
      if (password.length === length) break;
    }
  }
  byId("passOutput").textContent = password;
  announce("passStatus", "Generated locally using Web Crypto. Consider storing it in a password manager.");
});
byId("passCopy").addEventListener("click", () => copyValue(byId("passOutput").textContent, "passStatus"));

// Unix timestamps are interpreted as seconds.
function showTimestamp() {
  const raw = byId("timestampInput").value.trim();
  if (!/^-?\d+(\.\d+)?$/.test(raw)) { announce("timestampStatus", "Enter a numeric Unix timestamp in seconds.", true); return; }
  const date = new Date(Number(raw) * 1000);
  if (!Number.isFinite(date.getTime())) { announce("timestampStatus", "Timestamp is outside the supported date range.", true); return; }
  byId("timestampOutput").textContent = `${date.toLocaleString()} (local) · ${date.toISOString()} (UTC)`;
  announce("timestampStatus", "Converted from Unix seconds.");
}
byId("timestampConvert").addEventListener("click", showTimestamp);
byId("timestampNow").addEventListener("click", () => { byId("timestampInput").value = (Date.now()/1000).toFixed(3); showTimestamp(); });

// Text statistics use Unicode code points for character count.
byId("countInput").addEventListener("input", e => {
  const value = e.target.value;
  byId("charCount").textContent = [...value].length;
  const words = value.trim() ? value.trim().split(/\s+/u).length : 0;
  byId("wordCount").textContent = words;
  byId("lineCount").textContent = value.length ? value.split(/\r\n|\r|\n/).length : 0;
  byId("readTime").textContent = words ? `${Math.max(1, Math.ceil(words/200))} min` : "0 min";
});

// URL component encoding/decoding (not whole-URL parsing).
byId("urlEncode").addEventListener("click", () => { byId("urlInput").value = encodeURIComponent(byId("urlInput").value); announce("urlStatus", "URL component encoded."); });
byId("urlDecode").addEventListener("click", () => {
  try { byId("urlInput").value = decodeURIComponent(byId("urlInput").value); announce("urlStatus", "URL component decoded."); }
  catch { announce("urlStatus", "Malformed percent-encoded input.", true); }
});
byId("urlClear").addEventListener("click", () => { byId("urlInput").value = ""; announce("urlStatus", "Input cleared."); });

// SHA-256 digest. SubtleCrypto is available in secure contexts.
byId("hashGenerate").addEventListener("click", async () => {
  if (!crypto.subtle) { announce("hashStatus", "Web Crypto is unavailable. Open this site over HTTPS or localhost.", true); return; }
  try {
    const bytes = new TextEncoder().encode(byId("hashInput").value);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    byId("hashOutput").textContent = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2,"0")).join("");
    announce("hashStatus", "SHA-256 digest calculated.");
  } catch (error) { announce("hashStatus", `Hashing failed: ${error.message}`, true); }
});
byId("hashCopy").addEventListener("click", () => copyValue(byId("hashOutput").textContent, "hashStatus"));

// HEX/RGB color conversion.
function updateColor(hex) {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) { announce("colorStatus", "Enter a six-digit HEX color such as #6658e8.", true); return; }
  const normalized = hex.toLowerCase();
  const values = [1,3,5].map(i => parseInt(normalized.slice(i,i+2),16));
  byId("colorPicker").value = normalized;
  byId("colorHex").value = normalized;
  byId("colorPreview").style.background = normalized;
  byId("colorRgb").textContent = `rgb(${values.join(", ")})`;
  announce("colorStatus", "Color values updated.");
}
byId("colorPicker").addEventListener("input", e => updateColor(e.target.value));
byId("colorHex").addEventListener("change", e => updateColor(e.target.value.trim()));

// Search, category filters, and quick access.
let currentCategory = "all";
function applyFilters() {
  const query = byId("toolSearch").value.toLowerCase().trim();
  let count = 0;
  document.querySelectorAll(".tool-card").forEach(card => {
    const categoryMatch = currentCategory === "all" || card.dataset.category === currentCategory;
    const queryMatch = !query || `${card.dataset.name} ${card.innerText}`.toLowerCase().includes(query);
    card.hidden = !(categoryMatch && queryMatch);
    if (!card.hidden) count++;
  });
  byId("visibleCount").textContent = count;
  byId("noResults").hidden = count !== 0;
}
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  currentCategory = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  applyFilters();
}));
byId("toolSearch").addEventListener("input", applyFilters);
document.querySelectorAll(".side-link").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".side-link").forEach(item => item.classList.toggle("active", item === button));
  document.querySelectorAll(".tool-card").forEach(card => card.classList.toggle("selected", card.dataset.tool === button.dataset.open));
  const target = document.querySelector(`[data-tool="${button.dataset.open}"]`);
  target?.scrollIntoView({behavior:"smooth",block:"center"});
}));
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault(); byId("toolSearch").focus();
  }
});
applyFilters();
updateColor("#6658e8");
