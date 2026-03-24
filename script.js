(function () {
  const card = document.getElementById("card");
  const toast = document.getElementById("toast");

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2000);
  }

  document.querySelectorAll(".copy-btn[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            showToast("복사했습니다: " + text);
          },
          function () {
            showToast("복사에 실패했습니다.");
          }
        );
      } else {
        showToast("이 브라우저에서는 복사를 지원하지 않습니다.");
      }
    });
  });

  if (!card) return;

  let raf = 0;
  card.addEventListener("mousemove", function (e) {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      const rx = (-y * 8).toFixed(2);
      const ry = (x * 10).toFixed(2);
      card.style.transform =
        "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
    });
  });

  card.addEventListener("mouseleave", function () {
    cancelAnimationFrame(raf);
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
})();
