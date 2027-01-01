document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".xd-page img:not(.xd-logo img)").forEach(img => {
    if (!img.hasAttribute("loading") && img.getAttribute("fetchpriority") !== "high") img.loading = "lazy";
    img.decoding = "async";
  });
  const button = document.querySelector(".mobile-menu");
  const nav = document.querySelector(".xd-nav, .inner-header nav");

  if (button && nav) {
    const closeMenu = () => {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "فتح القائمة");
    };
    button.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
    });
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") { closeMenu(); button.focus(); }
    });
    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !button.contains(event.target)) closeMenu();
    });
  }

  const form = document.querySelector("#whatsapp-form");
  if (!form) return;

  const status = form.querySelector(".xd-form-status, .form-status") || (() => {
    const node = document.createElement("p");
    node.className = "xd-form-status";
    node.setAttribute("role", "status");
    node.setAttribute("aria-live", "polite");
    form.append(node);
    return node;
  })();

  const phone = form.elements.namedItem("phone");
  if (phone) {
    phone.setAttribute("inputmode", "tel");
    phone.setAttribute("pattern", "[0-9+\\s\\-]{7,20}");
    phone.setAttribute("title", "أدخل رقم هاتف صحيحًا");
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = "";
    if (!form.reportValidity()) {
      status.textContent = "يرجى مراجعة الحقول المطلوبة والتأكد من صحة رقم الهاتف.";
      return;
    }
    const data = new FormData(form);
    const message = [
      "طلب تواصل جديد – مكتب الزوقري للسفريات والسياحة",
      "الاسم: " + String(data.get("name") || "").trim(),
      "رقم الهاتف: " + String(data.get("phone") || "").trim(),
      "الخدمة المطلوبة: " + String(data.get("service") || "").trim(),
      "الرسالة: " + String(data.get("message") || "").trim()
    ].join("\n");
    const url = "https://wa.me/967774558833?text=" + encodeURIComponent(message);
    const popup = window.open(url, "_blank");
    status.textContent = popup
      ? "تم تجهيز رسالتك. أكمل إرسالها من واتساب."
      : "تعذّر فتح نافذة واتساب تلقائيًا. استخدم رابط واتساب في الصفحة لإرسال طلبك.";
  });
});