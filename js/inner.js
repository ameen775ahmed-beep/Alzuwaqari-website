document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".mobile-menu");
  const nav = document.querySelector(".inner-header nav");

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
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !button.contains(event.target)) closeMenu();
    });
  }

  // Make the whole service tile behave as one accessible link, not only its small CTA.
  document.querySelectorAll(".content-grid .info-card").forEach(card => {
    const link = card.querySelector("a.gold-link[href]");
    if (!link) return;
    card.setAttribute("role", "link");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", link.textContent.trim() || card.querySelector("h3")?.textContent.trim() || "عرض التفاصيل");
    card.addEventListener("click", event => {
      if (event.target.closest("a")) return;
      window.location.href = link.href;
    });
    card.addEventListener("keydown", event => {
      if (event.target !== card) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        window.location.href = link.href;
      }
    });
  });

  const form = document.querySelector("#whatsapp-form");
  if (!form) return;
  let status = form.querySelector(".form-status");
  if (!status) {
    status = document.createElement("p");
    status.className = "form-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    form.append(status);
  }

  const phone = form.elements.namedItem("phone");
  if (phone) {
    phone.setAttribute("inputmode", "tel");
    phone.setAttribute("pattern", "[0-9+()\\s-]{7,20}");
    phone.setAttribute("title", "أدخل رقم هاتف صحيحًا باستخدام الأرقام وعلامة + فقط");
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
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (popup) {
      status.textContent = "تم تجهيز رسالتك. أكمل إرسالها من واتساب.";
    } else {
      status.textContent = "تعذّر فتح نافذة واتساب تلقائيًا. استخدم رابط واتساب في الصفحة لإرسال طلبك.";
    }
  });
});