(function () {
  var el = document.getElementById("status-strip");
  if (!el) return;

  function update() {
    fetch("/api/status", { headers: { Accept: "application/json" } })
      .then(function (r) {
        if (!r.ok) throw new Error("status " + r.status);
        return r.json();
      })
      .then(function (data) {
        if (typeof data.up !== "number" || typeof data.total !== "number") return;
        el.hidden = false;
        el.innerHTML = "";
        var dot = document.createElement("span");
        dot.className = "status-dot" + (data.up === data.total ? " up" : " down");
        dot.setAttribute("aria-hidden", "true");
        var txt = document.createElement("span");
        var when = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        txt.textContent = data.up + "/" + data.total + " services up · checked " + when;
        el.appendChild(dot);
        el.appendChild(txt);
      })
      .catch(function () {
        el.hidden = true;
      });
  }

  update();
  setInterval(update, 60000);
})();
