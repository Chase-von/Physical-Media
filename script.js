document.addEventListener("DOMContentLoaded", function () {
  // Dark-mode toggle (remembered between pages)
  var btn = document.getElementById("themeBtn");
  try { if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark"); } catch (e) {}
  if (btn) btn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    try { localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light"); } catch (e) {}
  });

  // Spinning disc on home page
  var disc = document.getElementById("disc");
  if (disc) disc.addEventListener("click", function () { disc.classList.toggle("spinning"); });

  // Collection filter buttons
  var filters = document.querySelectorAll(".filters button");
  filters.forEach(function (b) {
    b.addEventListener("click", function () {
      filters.forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      var want = b.dataset.filter;
      document.querySelectorAll("#shelf tbody tr").forEach(function (row) {
        row.style.display = (want === "all" || row.dataset.status === want) ? "" : "none";
      });
    });
  });

  // Streaming vs. disc compare
  var cmp = document.querySelectorAll(".compare .card");
  cmp.forEach(function (c) {
    c.addEventListener("click", function () {
      cmp.forEach(function (o) { o.classList.add("dim"); });
      c.classList.remove("dim");
    });
  });

  // Contact form: show message on submit
  var form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
    var name = document.getElementById("name").value;
    var msg = document.getElementById("formMsg");
    msg.textContent = "Thanks, " + name + "! Your message was received.";
    msg.style.display = "block";
    form.reset();
    form.classList.remove("was-validated");
  });
});
