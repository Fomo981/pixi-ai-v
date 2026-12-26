// Open a tiny browser database to keep the image
const openDB = () => new Promise((ok, fail) => {
  const r = indexedDB.open("pixi", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("settings");
  r.onsuccess = () => ok(r.result);
  r.onerror = () => fail(r.error);
});

// Run one action on that database
async function store(mode, action) {
  const db = await openDB();
  return new Promise((ok, fail) => {
    const tx = db.transaction("settings", mode);
    const req = action(tx.objectStore("settings"));
    tx.oncomplete = () => ok(req.result);
    tx.onerror = () => fail(tx.error);
  });
}

// Shrink big photos to max 1920px so the app stays fast
async function shrink(file) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 1920 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = img.width * scale;
  c.height = img.height * scale;
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return new Promise(ok => c.toBlob(ok, "image/jpeg", 0.85));
}

// Show the image, or remove it if there isn't one
let url;
function show(blob) {
  if (url) URL.revokeObjectURL(url); // free the old one
  url = blob ? URL.createObjectURL(blob) : null;
  document.body.style.setProperty("--bg", url ? `url("${url}")` : "none");
  document.body.classList.toggle("custom-bg", !!url);
}

document.getElementById("bg-input").onchange = async e => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const blob = await shrink(file);
    show(blob);
    await store("readwrite", s => s.put(blob, "bg"));
  } catch {
    alert("Couldn't use or save that image.");
  }
  e.target.value = ""; // lets you pick the same file again
};

document.getElementById("bg-reset").onclick = async () => {
  show(null);
  await store("readwrite", s => s.delete("bg"));
};

// Bring back the saved image after a refresh
store("readonly", s => s.get("bg")).then(show);

