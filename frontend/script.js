
const API_URL = "http://127.0.0.1:5000";

const codeInput = document.getElementById("codeInput");
const reviewOut = document.getElementById("reviewOut");
const debugOut  = document.getElementById("debugOut");
const spinner   = document.getElementById("spinner");

document.getElementById("btnReview").onclick = () => send("/review");
document.getElementById("btnDebug").onclick  = () => send("/debug");
document.getElementById("btnBoth").onclick   = () => send("/both");
document.getElementById("btnClear").onclick  = () => { codeInput.value = ""; reviewOut.textContent = ""; debugOut.textContent = ""; };

document.getElementById("fileInput").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  codeInput.value = text;
});

function setLoading(v){ spinner.classList.toggle("hidden", !v); }

async function send(path){
  const code = codeInput.value.trim();
  if(!code){ alert("Please paste code first."); return; }
  setLoading(true);
  try{
    const res = await fetch(API_URL + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code })
    });
    const data = await res.json();
    if(data.error){ alert(data.error); return; }
    if(data.review) reviewOut.textContent = data.review;
    if(data.debug)  debugOut.textContent  = data.debug;
  }catch(err){
    alert("Request failed. Is backend running? " + err.message);
  }finally{
    setLoading(false);
  }
}

// Tabs
document.querySelectorAll(".tab").forEach(btn=>{
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b=>{
      b.classList.remove("bg-slate-800","text-white"); b.classList.add("border");
    });
    btn.classList.add("bg-slate-800","text-white"); btn.classList.remove("border");
    const tab = btn.dataset.tab;
    document.getElementById("reviewPanel").classList.toggle("hidden", tab!=="review");
    document.getElementById("debugPanel").classList.toggle("hidden", tab!=="debug");
  });
});

// Copy & Download
document.getElementById("btnCopy").onclick = () => {
  const active = document.querySelector(".tab.bg-slate-800").dataset.tab;
  const text = active === "review" ? reviewOut.textContent : debugOut.textContent;
  navigator.clipboard.writeText(text || "");
};

document.getElementById("btnDownload").onclick = () => {
  const r = reviewOut.textContent.trim();
  const d = debugOut.textContent.trim();
  const content = "# AI Code Review & Debug Report\n\n## Review\n" + (r||"-") + "\n\n## Debug\n" + (d||"-");
  const blob = new Blob([content], {type: "text/plain"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "report.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
};
