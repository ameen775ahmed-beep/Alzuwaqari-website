document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".mobile-menu");
  const nav = document.querySelector(".inner-header nav");

  if (button && nav) {
    button.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "فتح القائمة");
      }
    });
  }

  const form = document.querySelector("#whatsapp-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const message = [
        "طلب تواصل جديد – مكتب الزوقري للسفريات والسياحة",
        "الاسم: " + data.get("name"),
        "رقم الهاتف: " + data.get("phone"),
        "الخدمة المطلوبة: " + data.get("service"),
        "الرسالة: " + data.get("message")
      ].join("\n");

      const url = "https://wa.me/967774558833?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
});