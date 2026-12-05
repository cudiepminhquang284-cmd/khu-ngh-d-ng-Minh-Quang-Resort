/**
 * main.js — Tương tác nhẹ bằng Vanilla JS cho Minh Quang Resort
 * 1. Điều khiển menu mobile (<= 768px)
 * 2. Lọc hạng phòng theo phân loại trên trang Hạng phòng
 * 3. Đồng bộ hạng phòng từ URL & kiểm tra hợp lệ form đặt phòng (chuẩn WCAG / :user-invalid)
 */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     1. Menu Mobile Toggle
     -------------------------------------------------------------------------- */
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("primary-nav");

  if (navToggle && siteNav) {
    const mobileMedia = window.matchMedia("(max-width: 768px)");

    const syncNavVisibility = () => {
      if (mobileMedia.matches) {
        const expanded = navToggle.getAttribute("aria-expanded") === "true";
        siteNav.hidden = !expanded;
      } else {
        siteNav.hidden = false;
        navToggle.setAttribute("aria-expanded", "false");
      }
    };

    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      siteNav.hidden = isExpanded;
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMedia.matches && !siteNav.hidden) {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.hidden = true;
        navToggle.focus();
      }
    });

    mobileMedia.addEventListener("change", syncNavVisibility);
    syncNavVisibility();
  }

  /* --------------------------------------------------------------------------
     2. Lọc danh mục hạng phòng (Rooms)
     -------------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const roomCards = document.querySelectorAll("[data-category]");
  const filterStatus = document.getElementById("filter-status");

  if (filterButtons.length > 0 && roomCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.filter;
        let visibleCount = 0;

        filterButtons.forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn === button));
        });

        roomCards.forEach((card) => {
          const match = selected === "all" || card.dataset.category === selected;
          card.hidden = !match;
          if (match) {
            visibleCount += 1;
          }
        });

        if (filterStatus) {
          filterStatus.textContent = `Đang hiển thị ${visibleCount} hạng phòng.`;
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. Kiểm tra & xử lý Form đặt phòng (Accessible :user-invalid + ARIA sync)
     -------------------------------------------------------------------------- */
  const bookingForm = document.getElementById("booking-form");
  const formStatus = document.getElementById("form-status");

  if (bookingForm && formStatus) {
    // Tự động chọn hạng phòng nếu đi từ link ?room=...
    const roomSelect = document.getElementById("room-type");
    const params = new URLSearchParams(window.location.search);
    const requestedRoom = params.get("room");
    if (roomSelect && requestedRoom) {
      const hasOption = Array.from(roomSelect.options).some((opt) => opt.value === requestedRoom);
      if (hasOption) {
        roomSelect.value = requestedRoom;
      }
    }

    // Ràng buộc ngày nhận / trả phòng hợp lệ
    const checkinInput = document.getElementById("checkin-date");
    const checkoutInput = document.getElementById("checkout-date");

    if (checkinInput && checkoutInput) {
      const todayIso = new Date().toISOString().split("T")[0];
      checkinInput.min = todayIso;
      checkoutInput.min = todayIso;

      const syncDateConstraints = () => {
        if (checkinInput.value) {
          checkoutInput.min = checkinInput.value;
          if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
            checkoutInput.setCustomValidity("Ngày trả phòng phải sau ngày nhận phòng.");
          } else {
            checkoutInput.setCustomValidity("");
          }
        } else {
          checkoutInput.setCustomValidity("");
        }
      };

      checkinInput.addEventListener("change", syncDateConstraints);
      checkoutInput.addEventListener("change", syncDateConstraints);
    }

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announcer = document.createElement("div");
    announcer.setAttribute("aria-live", "polite");
    announcer.classList.add("visually-hidden");
    document.body.append(announcer);
    let announceTimer;
    let announcedField;

    const spokenText = (node) => {
      const copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      return copy.textContent.replace(/\s+/g, " ").trim();
    };

    const announceError = (el) => {
      const error = document.getElementById(el.dataset.error);
      if (!error) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
      clearTimeout(announceTimer);
      announcer.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + spokenText(error);
      }, 500);
    };

    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const isFieldUserInvalid = (el) => {
      if (supportsUserInvalid) {
        return el.matches(":user-invalid");
      }
      const state = dirtyState.get(el);
      return Boolean(state?.hasInteracted && state?.hasBlurred && !el.validity.valid);
    };

    const syncAria = (el, shouldAnnounce = false) => {
      if (!el.matches?.("input, select, textarea")) return;
      const invalid = isFieldUserInvalid(el);

      if (!supportsUserInvalid && dirtyState.get(el)?.hasBlurred) {
        el.classList.toggle("user-invalid-fallback", !el.validity.valid);
        el.classList.toggle("user-valid-fallback", el.validity.valid);
      }

      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = "";
        }
      }
    };

    const controls = bookingForm.querySelectorAll("input, select, textarea");
    controls.forEach((el) => syncAria(el));

    bookingForm.addEventListener(
      "blur",
      (e) => {
        const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(e.target, state);
        syncAria(e.target, true);
      },
      true
    );

    bookingForm.addEventListener("input", (e) => {
      const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(e.target, state);
      if (e.target.hasAttribute("aria-invalid")) {
        syncAria(e.target);
      }
    });

    bookingForm.addEventListener(
      "change",
      (e) => {
        const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(e.target, state);
        syncAria(e.target, true);
      },
      true
    );

    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      controls.forEach((el) => {
        if (!el.checkValidity()) {
          dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
          announced.add(el);
          syncAria(el);
          if (!firstInvalid) {
            firstInvalid = el;
          }
        }
      });

      if (firstInvalid) {
        formStatus.hidden = false;
        formStatus.className = "form-status is-error";
        formStatus.textContent = "Vui lòng kiểm tra lại các thông tin được đánh dấu đỏ bên trên.";
        firstInvalid.focus();
        return;
      }

      const customerName = document.getElementById("full-name")?.value.trim() || "Quý khách";
      const selectedRoomLabel =
        roomSelect && roomSelect.selectedIndex >= 0
          ? roomSelect.options[roomSelect.selectedIndex].text
          : "phòng nghỉ";

      formStatus.hidden = false;
      formStatus.className = "form-status is-success";
      formStatus.textContent = `Cảm ơn ${customerName}! Yêu cầu đặt ${selectedRoomLabel} đã được ghi nhận. Bộ phận lễ tân Minh Quang Resort sẽ liên hệ xác nhận trong vòng 30 phút.`;

      bookingForm.reset();
      controls.forEach((el) => {
        dirtyState.delete(el);
        el.classList.remove("user-invalid-fallback", "user-valid-fallback");
        syncAria(el);
      });
    });
  }
})();
