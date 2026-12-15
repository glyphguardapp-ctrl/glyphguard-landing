/* Static gallery: no network requests, provider calls or third-party dependencies. */
(function (root) {
  "use strict";

  // Every supported app language has viewer controls and instructions. Captions
  // remain in the landing's existing dictionary, ready for the owner's new shots.
  const VIEWER_COPY = {
    en: ["Zoom in", "Zoom out", "Fit to screen", "Screenshot {current} of {total}", "Swipe to browse. Pinch, double-tap or use + to zoom. Drag a zoomed image to move it.", "Image could not be loaded."],
    ru: ["Увеличить", "Уменьшить", "По размеру экрана", "Снимок {current} из {total}", "Свайпом листайте снимки. Увеличивайте двумя пальцами, двойным нажатием или кнопкой +. Увеличенный снимок можно перетаскивать.", "Не удалось загрузить изображение."],
    uk: ["Збільшити", "Зменшити", "За розміром екрана", "Знімок {current} із {total}", "Гортайте знімки свайпом. Збільшуйте двома пальцями, подвійним натисканням або кнопкою +. Збільшений знімок можна перетягувати.", "Не вдалося завантажити зображення."],
    bg: ["Увеличи", "Намали", "По размера на екрана", "Снимка {current} от {total}", "Плъзнете за следваща снимка. Увеличете с два пръста, двойно докосване или +. Плъзнете увеличената снимка, за да я преместите.", "Изображението не можа да се зареди."],
    zh: ["放大", "缩小", "适应屏幕", "第 {current} 张，共 {total} 张", "滑动浏览截图。双指缩放、双击或使用 + 放大。拖动放大的图片可查看细节。", "无法加载图片。"],
    es: ["Ampliar", "Reducir", "Ajustar a pantalla", "Captura {current} de {total}", "Desliza para ver las capturas. Amplía con dos dedos, doble toque o +. Arrastra la imagen ampliada para moverla.", "No se pudo cargar la imagen."],
    fr: ["Agrandir", "Réduire", "Adapter à l’écran", "Capture {current} sur {total}", "Balayez pour parcourir les captures. Agrandissez avec deux doigts, un double appui ou +. Faites glisser l’image agrandie pour la déplacer.", "Impossible de charger l’image."],
    ar: ["تكبير", "تصغير", "ملاءمة الشاشة", "اللقطة {current} من {total}", "اسحب لتصفح اللقطات. كبّر بإصبعين أو بالنقر المزدوج أو زر +. اسحب الصورة المكبرة لتحريكها.", "تعذر تحميل الصورة."],
    pt: ["Ampliar", "Reduzir", "Ajustar à tela", "Captura {current} de {total}", "Deslize para ver as capturas. Amplie com dois dedos, toque duplo ou +. Arraste a imagem ampliada para movê-la.", "Não foi possível carregar a imagem."],
    de: ["Vergrößern", "Verkleinern", "An Bildschirm anpassen", "Screenshot {current} von {total}", "Zum Blättern wischen. Mit zwei Fingern, Doppeltippen oder + vergrößern. Das vergrößerte Bild lässt sich ziehen.", "Das Bild konnte nicht geladen werden."],
    hi: ["बड़ा करें", "छोटा करें", "स्क्रीन में समायोजित करें", "स्क्रीनशॉट {current}, कुल {total}", "स्क्रीनशॉट देखने के लिए स्वाइप करें। दो उंगलियों, दो बार टैप या + से बड़ा करें। बड़े चित्र को खींचकर घुमाएँ।", "चित्र लोड नहीं हो सका।"],
    ko: ["확대", "축소", "화면에 맞추기", "스크린샷 {current} / {total}", "스와이프로 넘기세요. 두 손가락, 두 번 탭 또는 +로 확대하세요. 확대된 이미지는 드래그하여 이동할 수 있습니다.", "이미지를 불러올 수 없습니다."],
    ja: ["拡大", "縮小", "画面に合わせる", "スクリーンショット {current} / {total}", "スワイプで画像を切り替えます。2本指、ダブルタップ、または + で拡大できます。拡大した画像はドラッグで移動できます。", "画像を読み込めませんでした。"],
    it: ["Ingrandisci", "Riduci", "Adatta allo schermo", "Screenshot {current} di {total}", "Scorri per sfogliare. Ingrandisci con due dita, un doppio tocco o +. Trascina l’immagine ingrandita per spostarla.", "Impossibile caricare l’immagine."],
    tr: ["Yakınlaştır", "Uzaklaştır", "Ekrana sığdır", "Ekran görüntüsü {current} / {total}", "Gezinmek için kaydırın. İki parmakla, çift dokunarak veya + ile yakınlaştırın. Büyütülen görüntüyü sürükleyerek taşıyın.", "Görüntü yüklenemedi."],
    id: ["Perbesar", "Perkecil", "Sesuaikan layar", "Tangkapan layar {current} dari {total}", "Geser untuk melihat gambar. Perbesar dengan dua jari, ketuk dua kali, atau +. Seret gambar yang diperbesar untuk memindahkannya.", "Gambar tidak dapat dimuat."],
    vi: ["Phóng to", "Thu nhỏ", "Vừa màn hình", "Ảnh chụp {current} / {total}", "Vuốt để xem ảnh. Phóng to bằng hai ngón tay, chạm hai lần hoặc +. Kéo ảnh đã phóng to để di chuyển.", "Không thể tải ảnh."],
    th: ["ขยาย", "ย่อ", "พอดีหน้าจอ", "ภาพหน้าจอ {current} จาก {total}", "ปัดเพื่อดูภาพ ใช้สองนิ้ว แตะสองครั้ง หรือกด + เพื่อขยาย ลากภาพที่ขยายเพื่อเลื่อนดูรายละเอียด", "โหลดภาพไม่ได้"],
    pl: ["Powiększ", "Pomniejsz", "Dopasuj do ekranu", "Zrzut {current} z {total}", "Przesuń, aby przeglądać. Powiększ dwoma palcami, podwójnym dotknięciem lub +. Przeciągnij powiększony obraz, aby go przesunąć.", "Nie udało się wczytać obrazu."],
    nl: ["Inzoomen", "Uitzoomen", "Aan scherm aanpassen", "Screenshot {current} van {total}", "Veeg om te bladeren. Zoom met twee vingers, dubbel tikken of +. Sleep de ingezoomde afbeelding om deze te verplaatsen.", "De afbeelding kon niet worden geladen."],
    sv: ["Zooma in", "Zooma ut", "Anpassa till skärmen", "Skärmbild {current} av {total}", "Svep för att bläddra. Zooma med två fingrar, dubbeltryck eller +. Dra den förstorade bilden för att flytta den.", "Bilden kunde inte laddas."],
    no: ["Zoom inn", "Zoom ut", "Tilpass til skjermen", "Skjermbilde {current} av {total}", "Sveip for å bla. Zoom med to fingre, dobbelttrykk eller +. Dra det forstørrede bildet for å flytte det.", "Bildet kunne ikke lastes."],
    da: ["Zoom ind", "Zoom ud", "Tilpas til skærmen", "Skærmbillede {current} af {total}", "Stryg for at bladre. Zoom med to fingre, dobbelttryk eller +. Træk det forstørrede billede for at flytte det.", "Billedet kunne ikke indlæses."],
    cs: ["Přiblížit", "Oddálit", "Přizpůsobit obrazovce", "Snímek {current} z {total}", "Přejetím procházejte snímky. Přibližte dvěma prsty, dvojím klepnutím nebo +. Přiblížený obrázek lze přesouvat tažením.", "Obrázek se nepodařilo načíst."],
    ro: ["Mărește", "Micșorează", "Potrivește pe ecran", "Captura {current} din {total}", "Glisează pentru a răsfoi. Mărește cu două degete, o atingere dublă sau +. Trage imaginea mărită pentru a o deplasa.", "Imaginea nu a putut fi încărcată."],
    hu: ["Nagyítás", "Kicsinyítés", "Képernyőhöz igazítás", "Képernyőkép: {current} / {total}", "Lapozzon húzással. Nagyítson két ujjal, dupla koppintással vagy a + gombbal. A nagyított kép húzással mozgatható.", "A kép nem tölthető be."],
    fa: ["بزرگ‌نمایی", "کوچک‌نمایی", "اندازهٔ صفحه", "تصویر {current} از {total}", "برای مرور بکشید. با دو انگشت، دو ضربه یا + بزرگ کنید. تصویر بزرگ‌شده را برای جابه‌جایی بکشید.", "تصویر بارگیری نشد."],
    ms: ["Zum masuk", "Zum keluar", "Muat pada skrin", "Tangkapan skrin {current} daripada {total}", "Leret untuk melihat gambar. Zum dengan dua jari, ketik dua kali atau +. Seret gambar yang dizum untuk mengalihkannya.", "Gambar tidak dapat dimuatkan."]
  };
  const COPY_KEYS = ["galleryZoomIn", "galleryZoomOut", "galleryZoomReset", "galleryCounter", "galleryViewerHelp", "galleryImageUnavailable"];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const modulo = (value, count) => count ? ((value % count) + count) % count : 0;
  const getCopy = (lang) => Object.fromEntries(COPY_KEYS.map((key, index) => [key, (VIEWER_COPY[String(lang).split("-")[0]] || VIEWER_COPY.en)[index]]));

  function fitImage(width, height, stageWidth, stageHeight) {
    const ratio = Math.min(Math.max(1, stageWidth - 24) / Math.max(1, width), Math.max(1, stageHeight - 16) / Math.max(1, height));
    return { width: width * ratio, height: height * ratio };
  }

  function clampPan(view, fit, stage) {
    const zoom = clamp(view.zoom, 1, 4);
    const maxX = Math.max(0, (fit.width * zoom - stage.width) / 2);
    const maxY = Math.max(0, (fit.height * zoom - stage.height) / 2);
    return { zoom, x: clamp(view.x, -maxX, maxX), y: clamp(view.y, -maxY, maxY) };
  }

  function zoomAt(view, zoom, point, fit, stage) {
    const nextZoom = clamp(zoom, 1, 4);
    const ratio = nextZoom / view.zoom;
    return clampPan({ zoom: nextZoom, x: point.x - (point.x - view.x) * ratio, y: point.y - (point.y - view.y) * ratio }, fit, stage);
  }

  function init(options = {}) {
    const doc = root.document;
    const track = doc.getElementById("galleryTrack");
    const lightbox = doc.getElementById("galleryLightbox");
    const stage = doc.getElementById("galleryLightboxStage");
    const image = doc.getElementById("galleryLightboxImage");
    if (!track || !lightbox || !stage || !image || track.dataset.galleryReady) return;
    const sources = Array.from(track.querySelectorAll(".shot-card"));
    const count = sources.length;
    track.dataset.galleryReady = "true";
    track.dataset.autoplay = "paused";
    if (!count) { doc.querySelector(".gallery").hidden = true; return; }
    const cloneCount = count > 1 ? count : 0;
    const cloneSet = (side) => sources.map((source) => {
      const clone = source.cloneNode(true);
      clone.dataset.clone = side;
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("button, a").forEach((node) => node.tabIndex = -1);
      return clone;
    });
    if (cloneCount) {
      cloneSet("before").reverse().forEach((card) => track.prepend(card));
      cloneSet("after").forEach((card) => track.append(card));
    }
    const cards = Array.from(track.querySelectorAll(".shot-card"));
    const reducedMotion = root.matchMedia("(prefers-reduced-motion: reduce)");
    const translate = (key) => options.translate?.(key) || getCopy(doc.documentElement.lang)[key] || key;
    const caption = doc.getElementById("galleryLightboxCaption");
    const description = doc.getElementById("galleryLightboxDescription");
    const counter = doc.getElementById("galleryLightboxCounter");
    const closeButton = doc.getElementById("galleryLightboxClose");
    const zoomIn = doc.getElementById("galleryZoomIn");
    const zoomOut = doc.getElementById("galleryZoomOut");
    const zoomReset = doc.getElementById("galleryZoomReset");
    ["galleryPrev", "galleryNext", "galleryLightboxPrev", "galleryLightboxNext"].forEach((id) => { doc.getElementById(id).disabled = count < 2; });
    let physicalIndex = cloneCount;
    let sourceIndex = 0;
    let opened = false;
    let visible = false;
    let autoTimer = null;
    let resumeTimer = null;
    let animationFrame = null;
    let scrollFrame = null;
    let animationTarget = null;
    let inactiveUntil = 0;
    let drag = null;
    let suppressClickUntil = 0;
    let view = { zoom: 1, x: 0, y: 0 };
    let fit = { width: 0, height: 0 };
    let stageSize = { width: 0, height: 0 };
    let gesture = null;
    let lastTap = null;
    let returnFocus = null;
    let bodyState = null;
    let inertNodes = [];
    let layoutWidth = root.innerWidth;
    const pointers = new Map();
    const realIndex = (index) => modulo(index - cloneCount, count);

    function updateSelection(index) {
      sourceIndex = modulo(index, count);
      track.dataset.activeIndex = String(sourceIndex);
      cards.forEach((card, position) => card.classList.toggle("is-active", realIndex(position) === sourceIndex));
    }

    function nearestCard() {
      const bounds = track.getBoundingClientRect();
      const center = bounds.left + bounds.width / 2;
      let nearest = 0;
      let distance = Infinity;
      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const next = Math.abs(rect.left + rect.width / 2 - center);
        if (next < distance) { distance = next; nearest = index; }
      });
      physicalIndex = nearest;
      updateSelection(realIndex(nearest));
    }

    function cancelMotion() {
      if (animationFrame !== null) root.cancelAnimationFrame(animationFrame);
      if (scrollFrame !== null) root.cancelAnimationFrame(scrollFrame);
      animationFrame = scrollFrame = null;
      animationTarget = null;
      track.classList.toggle("is-programmatic", opened);
    }

    function animateTo(left, duration, done) {
      const start = track.scrollLeft;
      const startTime = root.performance.now();
      track.classList.add("is-programmatic");
      const tick = (now) => {
        const progress = reducedMotion.matches ? 1 : Math.min(1, (now - startTime) / duration);
        track.scrollLeft = start + (left - start) * (1 - Math.pow(1 - progress, 3));
        if (progress < 1) { animationFrame = root.requestAnimationFrame(tick); return; }
        animationFrame = null;
        done?.();
      };
      animationFrame = root.requestAnimationFrame(tick);
    }

    function align(index, smooth = true) {
      cancelMotion();
      track.classList.add("is-programmatic");
      if (cloneCount && (index < 0 || index >= cards.length)) {
        // Rapid arrows can interrupt every animation before settle normalizes
        // a clone. Rebase by one identical image cycle, keeping the unfinished
        // scroll offset, instead of clamping at the edge of the clone buffer.
        const shift = index < 0 ? count : -count;
        const equivalent = physicalIndex + shift;
        track.scrollLeft += cards[equivalent].offsetLeft - cards[physicalIndex].offsetLeft;
        physicalIndex = equivalent;
        index += shift;
      }
      physicalIndex = clamp(index, 0, cards.length - 1);
      updateSelection(realIndex(physicalIndex));
      const card = cards[physicalIndex];
      const left = Math.max(0, card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2);
      const settle = () => {
        animationTarget = null;
        if (physicalIndex < cloneCount || physicalIndex >= cloneCount + count) {
          align(cloneCount + sourceIndex, false);
          return;
        }
        if (opened) return; // no native snapping/momentum behind the viewer
        // Leave snapping disabled until the instant clone normalization has
        // painted. CSS smooth scrolling must never animate that hidden reset.
        animationFrame = root.requestAnimationFrame(() => {
          animationFrame = null;
          track.classList.remove("is-programmatic");
        });
      };
      animationTarget = physicalIndex;
      track.classList.add("is-programmatic");
      if (smooth && !reducedMotion.matches) animateTo(left, 540, settle);
      else { track.scrollLeft = left; settle(); }
    }

    function stopAuto() {
      if (autoTimer !== null) root.clearInterval(autoTimer);
      if (resumeTimer !== null) root.clearTimeout(resumeTimer);
      autoTimer = resumeTimer = null;
      track.dataset.autoplay = "paused";
    }

    function canAuto() {
      return !opened && !drag && !doc.hidden && visible && !reducedMotion.matches && count > 1;
    }

    function scheduleAuto() {
      stopAuto();
      if (!canAuto()) return;
      const delay = Math.max(0, inactiveUntil - Date.now());
      if (delay) {
        resumeTimer = root.setTimeout(scheduleAuto, delay);
        return;
      }
      track.dataset.autoplay = "running";
      autoTimer = root.setInterval(() => {
        if (!canAuto()) { stopAuto(); return; }
        align(physicalIndex + 1);
      }, 3200);
    }

    function interaction() {
      inactiveUntil = Date.now() + 10000;
      scheduleAuto();
    }

    function interruptTrackMotion() {
      // Stopping the timer alone leaves an already scheduled animation pulling
      // against wheel/keyboard input. Give control back at the visible slide,
      // not at the abandoned target, before starting a fresh idle grace period.
      if (!opened && !drag) { cancelMotion(); nearestCard(); }
      interaction();
    }

    function controlsPosition() {
      const controls = doc.querySelector(".gallery-controls");
      const carousel = doc.querySelector(".gallery-carousel");
      const visual = sources[0].querySelector(".shot-visual");
      if (controls && carousel && visual) {
        const rect = visual.getBoundingClientRect();
        controls.style.top = `${rect.top - carousel.getBoundingClientRect().top + rect.height / 2}px`;
      }
    }

    function drawView() {
      view = clampPan(view, fit, stageSize);
      image.style.width = `${fit.width}px`;
      image.style.height = `${fit.height}px`;
      image.style.left = `${(stageSize.width - fit.width) / 2}px`;
      image.style.top = `${(stageSize.height - fit.height) / 2}px`;
      image.style.transform = `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.zoom})`;
      stage.dataset.zoom = String(view.zoom);
      zoomOut.disabled = view.zoom <= 1;
      zoomIn.disabled = view.zoom >= 4;
      zoomReset.disabled = view.zoom === 1 && view.x === 0 && view.y === 0;
    }

    function measureView() {
      if (!opened) return;
      const oldFit = fit;
      stageSize = { width: stage.clientWidth, height: stage.clientHeight };
      const original = sources[sourceIndex].querySelector(".shot-image");
      fit = fitImage(image.naturalWidth || original.naturalWidth || 9, image.naturalHeight || original.naturalHeight || 16, stageSize.width, stageSize.height);
      if (oldFit.width) view.x *= fit.width / oldFit.width;
      if (oldFit.height) view.y *= fit.height / oldFit.height;
      drawView();
    }

    function pointAt(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      return { x: clientX - rect.left - rect.width / 2, y: clientY - rect.top - rect.height / 2 };
    }

    function changeZoom(value, point = { x: 0, y: 0 }) {
      view = zoomAt(view, value, point, fit, stageSize);
      drawView();
    }

    function resetView() {
      view = { zoom: 1, x: 0, y: 0 };
      lastTap = null;
      drawView();
    }

    function renderCaption() {
      const title = sources[sourceIndex].querySelector(".shot-title")?.textContent?.trim() || "";
      image.alt = title;
      caption.textContent = stage.dataset.imageError === "true" ? `${title} — ${translate("galleryImageUnavailable")}` : title;
      const number = new Intl.NumberFormat(doc.documentElement.lang || "en");
      counter.textContent = translate("galleryCounter").replace("{current}", number.format(sourceIndex + 1)).replace("{total}", number.format(count));
    }

    function renderImage(index) {
      gesture = null;
      lastTap = null;
      // Retain captured pointers until their real release, but discard the old
      // gesture so keyboard/arrows during a drag cannot act on the new image.
      updateSelection(index);
      align(cloneCount + sourceIndex, false);
      const source = sources[sourceIndex].querySelector(".shot-image");
      stage.dataset.imageError = "false";
      if (description) description.scrollTop = 0;
      lightbox.dataset.activeIndex = String(sourceIndex);
      image.hidden = false;
      image.src = source.currentSrc || source.src;
      resetView();
      renderCaption();
      measureView();
    }

    function lockPage() {
      bodyState = { css: doc.body.style.cssText, x: root.scrollX, y: root.scrollY };
      doc.body.classList.add("lightbox-open");
      Object.assign(doc.body.style, { position: "fixed", top: `${-bodyState.y}px`, left: `${-bodyState.x}px`, width: "100%", boxSizing: "border-box" });
      // The dialog is currently inside <main>; inert only its siblings along
      // the ancestor path, never the ancestor containing the dialog itself.
      let branch = lightbox;
      inertNodes = [];
      while (branch.parentElement) {
        for (const sibling of branch.parentElement.children) {
          if (sibling !== branch && !["SCRIPT", "STYLE", "LINK"].includes(sibling.tagName)) {
            inertNodes.push({ node: sibling, inert: sibling.inert, aria: sibling.getAttribute("aria-hidden") });
            sibling.inert = true;
            sibling.setAttribute("aria-hidden", "true");
          }
        }
        branch = branch.parentElement;
        if (branch === doc.body) break;
      }
    }

    function unlockPage() {
      inertNodes.forEach(({ node, inert, aria }) => {
        node.inert = inert;
        if (aria === null) node.removeAttribute("aria-hidden");
        else node.setAttribute("aria-hidden", aria);
      });
      inertNodes = [];
      doc.body.classList.remove("lightbox-open");
      doc.body.style.cssText = bodyState.css;
      root.scrollTo({ left: bodyState.x, top: bodyState.y, behavior: "instant" });
      bodyState = null;
    }

    function releasePointers() {
      const ids = Array.from(pointers.keys());
      pointers.clear();
      gesture = null;
      stage.classList.remove("is-panning");
      ids.forEach((id) => { if (stage.hasPointerCapture?.(id)) stage.releasePointerCapture(id); });
    }

    function openLightbox(index, trigger) {
      if (!opened) {
        returnFocus = trigger || doc.activeElement;
        cancelMotion();
        drag = null;
        track.classList.remove("is-dragging");
        opened = true;
        stopAuto();
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        lockPage();
      }
      renderImage(index);
      closeButton.focus({ preventScroll: true });
    }

    function closeLightbox() {
      if (!opened) return;
      releasePointers();
      opened = false;
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      unlockPage();
      align(cloneCount + sourceIndex, false);
      // Clones are hidden from assistive technology: restore focus to the real
      // matching button rather than an aria-hidden cloned element.
      const focus = returnFocus?.closest?.("[data-clone]") || !returnFocus?.isConnected
        ? sources[sourceIndex].querySelector(".shot-link") : returnFocus;
      focus?.focus({ preventScroll: true });
      interaction();
    }

    function moveLightbox(delta) { if (opened) renderImage(sourceIndex + delta); }
    function moveTrack(delta) { if (!opened) { interaction(); align(physicalIndex + delta); } }

    function refreshCopy() {
      track.style.setProperty("--gallery-copy-direction", doc.documentElement.dir || "ltr");
      doc.querySelector(".gallery-controls")?.setAttribute("aria-label", translate("galleryTitle"));
      track.setAttribute("aria-label", translate("galleryTitle"));
      track.setAttribute("role", "group");
      cards.forEach((card) => {
        card.querySelector(".shot-image").alt = card.querySelector(".shot-title").textContent.trim();
      });
      lightbox.querySelectorAll("[data-i18n-aria]").forEach((node) => {
        const label = translate(node.dataset.i18nAria);
        node.setAttribute("aria-label", label);
        node.title = label;
      });
      zoomReset.textContent = translate("galleryZoomReset");
      doc.getElementById("galleryLightboxHelp").textContent = translate("galleryViewerHelp");
      if (opened) { renderCaption(); measureView(); }
      controlsPosition();
    }

    function endTrackDrag(event) {
      if (!drag || (event && event.pointerId !== drag.id)) return;
      const completed = drag;
      drag = null; // clear first: releasePointerCapture may send lostcapture
      if (track.hasPointerCapture?.(completed.id)) track.releasePointerCapture(completed.id);
      track.classList.remove("is-dragging");
      const cancelled = !event || event.type !== "pointerup";
      if (completed.moved || cancelled) suppressClickUntil = Date.now() + 500;
      if (completed.moved) {
        const momentum = cancelled ? 0 : clamp(-completed.velocity * 260, -260, 260);
        animateTo(track.scrollLeft + momentum, 480, () => { nearestCard(); align(physicalIndex); });
      } else if (!cancelled && completed.cardIndex !== null && completed.onImage) {
        suppressClickUntil = Date.now() + 500;
        openLightbox(completed.cardIndex, sources[completed.cardIndex].querySelector(".shot-link"));
      }
      interaction();
    }

    track.tabIndex = 0;
    track.addEventListener("scroll", () => {
      if (opened || animationTarget !== null || animationFrame !== null || scrollFrame !== null) return;
      scrollFrame = root.requestAnimationFrame(() => {
        scrollFrame = null;
        nearestCard();
        if (!drag && (physicalIndex < cloneCount || physicalIndex >= cloneCount + count)) align(cloneCount + sourceIndex, false);
      });
    }, { passive: true });
    track.addEventListener("keydown", (event) => {
      if (["ArrowLeft", "ArrowRight"].includes(event.key)) { event.preventDefault(); moveTrack(event.key === "ArrowLeft" ? -1 : 1); }
    });
    track.addEventListener("pointerdown", (event) => {
      if (opened || drag || (event.pointerType === "mouse" && event.button !== 0)) return;
      cancelMotion();
      nearestCard();
      interaction();
      const card = event.target.closest(".shot-card");
      drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY, startLeft: track.scrollLeft, lastX: event.clientX, lastTime: root.performance.now(), velocity: 0, moved: false, cardIndex: card ? realIndex(cards.indexOf(card)) : null, onImage: !!event.target.closest(".shot-link") };
      // Capture mouse too. Open taps explicitly; native clicks are only needed
      // for keyboard/assistive activation, so a mouseup outside cannot stick.
      track.setPointerCapture?.(event.pointerId);
      track.classList.add("is-dragging");
      stopAuto();
    });
    track.addEventListener("pointermove", (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.moved && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) { endTrackDrag(); return; }
      const now = root.performance.now();
      drag.velocity = drag.velocity * 0.72 + ((event.clientX - drag.lastX) / Math.max(1, now - drag.lastTime)) * 0.28;
      drag.lastX = event.clientX;
      drag.lastTime = now;
      if (Math.abs(dx) > 6) drag.moved = true;
      if (drag.moved) { event.preventDefault(); track.scrollLeft = drag.startLeft - dx; }
    }, { passive: false });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((name) => track.addEventListener(name, endTrackDrag));
    track.addEventListener("wheel", interruptTrackMotion, { passive: true });
    track.addEventListener("focusin", interruptTrackMotion);
    track.addEventListener("click", (event) => {
      const button = event.target.closest(".shot-link");
      const card = event.target.closest(".shot-card");
      if (!card) return;
      event.preventDefault();
      if (Date.now() < suppressClickUntil && event.detail !== 0) return;
      const index = realIndex(cards.indexOf(card));
      if (button) openLightbox(index, button);
      else { interaction(); align(cloneCount + index); }
    });
    track.addEventListener("dragstart", (event) => event.preventDefault());

    function beginGesture() {
      const points = Array.from(pointers.values());
      if (points.length >= 2) {
        const [a, b] = points;
        const middle = pointAt((a.x + b.x) / 2, (a.y + b.y) / 2);
        gesture = { mode: "pinch", distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), middle, startView: { ...view } };
        lastTap = null;
      } else if (points.length === 1) {
        gesture = { mode: view.zoom > 1 ? "pan" : "swipe", start: points[0], startView: { ...view }, moved: false, startedAt: Date.now(), hadPinch: gesture?.mode === "pinch" || gesture?.hadPinch };
      } else gesture = null;
    }

    stage.addEventListener("pointerdown", (event) => {
      if (!opened || event.target.closest("button") || (event.pointerType === "mouse" && event.button !== 0)) return;
      event.preventDefault();
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, type: event.pointerType });
      stage.setPointerCapture?.(event.pointerId);
      stage.classList.add("is-panning");
      beginGesture();
    });
    stage.addEventListener("pointermove", (event) => {
      if (!pointers.has(event.pointerId) || !gesture) return;
      event.preventDefault();
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, type: event.pointerType });
      const points = Array.from(pointers.values());
      if (gesture.mode === "pinch" && points.length >= 2) {
        const [a, b] = points;
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        const middle = pointAt((a.x + b.x) / 2, (a.y + b.y) / 2);
        const zoom = clamp(gesture.startView.zoom * distance / gesture.distance, 1, 4);
        const ratio = zoom / gesture.startView.zoom;
        view = clampPan({ zoom, x: middle.x - (gesture.middle.x - gesture.startView.x) * ratio, y: middle.y - (gesture.middle.y - gesture.startView.y) * ratio }, fit, stageSize);
        drawView();
      } else if (points.length === 1) {
        const dx = points[0].x - gesture.start.x;
        const dy = points[0].y - gesture.start.y;
        if (Math.hypot(dx, dy) > 6) gesture.moved = true;
        if (gesture.mode === "pan") { view.x = gesture.startView.x + dx; view.y = gesture.startView.y + dy; drawView(); }
      }
    });
    function endViewerGesture(event) {
      const point = pointers.get(event.pointerId);
      if (!point) return;
      const completed = gesture;
      pointers.delete(event.pointerId);
      if (stage.hasPointerCapture?.(event.pointerId)) stage.releasePointerCapture(event.pointerId);
      if (pointers.size) { beginGesture(); return; }
      gesture = null;
      stage.classList.remove("is-panning");
      if (!completed || completed.mode === "pinch" || completed.hadPinch || event.type !== "pointerup") { lastTap = null; return; }
      const dx = event.clientX - completed.start.x;
      const dy = event.clientY - completed.start.y;
      if (completed.mode === "swipe" && Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        moveLightbox(dx < 0 ? 1 : -1);
      } else if (!completed.moved && Math.hypot(dx, dy) < 8 && Date.now() - completed.startedAt < 500 && point.type !== "mouse") {
        if (lastTap && Date.now() - lastTap.time < 320 && Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) < 28) {
          changeZoom(view.zoom > 1 ? 1 : 2, pointAt(event.clientX, event.clientY));
          lastTap = null;
        } else lastTap = { time: Date.now(), x: event.clientX, y: event.clientY };
      } else lastTap = null;
    }
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((name) => stage.addEventListener(name, endViewerGesture));
    stage.addEventListener("dblclick", (event) => {
      if (event.target.closest("button")) return;
      event.preventDefault();
      changeZoom(view.zoom > 1 ? 1 : 2, pointAt(event.clientX, event.clientY));
    });
    stage.addEventListener("wheel", (event) => {
      // Preserve browser accessibility zoom (including trackpad ctrl+wheel).
      if (!opened || event.ctrlKey || event.metaKey || event.target.closest("button") || !event.deltaY) return;
      event.preventDefault();
      const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stageSize.height : 1);
      changeZoom(view.zoom * Math.exp(-clamp(pixels, -160, 160) * 0.003), pointAt(event.clientX, event.clientY));
    }, { passive: false });

    image.addEventListener("load", measureView);
    image.addEventListener("error", () => { if (opened) { image.hidden = true; stage.dataset.imageError = "true"; renderCaption(); } });
    function bindPress(button, action) {
      let press = null;
      let handledUntil = 0;
      button.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" && event.isPrimary && !button.disabled) press = { id: event.pointerId, x: event.clientX, y: event.clientY };
      });
      button.addEventListener("pointercancel", () => { press = null; });
      button.addEventListener("pointerup", (event) => {
        const start = press;
        press = null;
        if (!start || start.id !== event.pointerId || button.disabled) return;
        const rect = button.getBoundingClientRect();
        if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8 || event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) return;
        // Android Chrome can omit a synthesized click just after a pinch.
        // Handle the completed touch directly, but deduplicate any later click.
        event.preventDefault();
        handledUntil = Date.now() + 500;
        action();
      });
      button.addEventListener("click", (event) => {
        if (button.disabled || (event.detail > 0 && Date.now() < handledUntil)) return;
        action();
      });
    }
    bindPress(zoomIn, () => changeZoom(view.zoom + 0.5));
    bindPress(zoomOut, () => changeZoom(view.zoom - 0.5));
    bindPress(zoomReset, resetView);
    bindPress(closeButton, closeLightbox);
    bindPress(doc.getElementById("galleryLightboxPrev"), () => moveLightbox(-1));
    bindPress(doc.getElementById("galleryLightboxNext"), () => moveLightbox(1));
    bindPress(doc.getElementById("galleryPrev"), () => moveTrack(-1));
    bindPress(doc.getElementById("galleryNext"), () => moveTrack(1));
    doc.addEventListener("keydown", (event) => {
      if (!opened) return;
      if (event.key === "Tab") {
        const focusable = Array.from(lightbox.querySelectorAll('button:not(:disabled), [tabindex="0"]'));
        const index = focusable.indexOf(doc.activeElement);
        if (index < 0 || (!event.shiftKey && index === focusable.length - 1) || (event.shiftKey && index === 0)) {
          event.preventDefault();
          focusable[event.shiftKey ? focusable.length - 1 : 0].focus();
        }
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const action = {
        Escape: closeLightbox, ArrowLeft: () => moveLightbox(-1), ArrowRight: () => moveLightbox(1),
        "+": () => changeZoom(view.zoom + 0.5), "=": () => changeZoom(view.zoom + 0.5), "-": () => changeZoom(view.zoom - 0.5), "0": resetView
      }[event.key];
      if (action) { event.preventDefault(); action(); }
    });
    doc.addEventListener("focusin", (event) => {
      if (opened && !lightbox.contains(event.target)) closeButton.focus({ preventScroll: true });
    });

    function visibilityChange() {
      if (!canAuto()) { stopAuto(); cancelMotion(); if (!opened && !drag) nearestCard(); }
      else scheduleAuto();
    }
    doc.addEventListener("visibilitychange", visibilityChange);
    reducedMotion.addEventListener?.("change", visibilityChange);
    root.addEventListener("blur", () => { endTrackDrag(); releasePointers(); });
    root.addEventListener("resize", () => {
      // Mobile browser chrome can alter height (or round width by one pixel)
      // mid-gesture. Only real width/orientation changes cancel the gesture.
      if (Math.abs(layoutWidth - root.innerWidth) > 2) {
        endTrackDrag();
        releasePointers();
        align(cloneCount + sourceIndex, false);
      }
      layoutWidth = root.innerWidth;
      controlsPosition();
      measureView();
    });
    root.visualViewport?.addEventListener("resize", measureView);
    if (root.ResizeObserver) new root.ResizeObserver(() => { controlsPosition(); measureView(); }).observe(stage);
    if (root.IntersectionObserver) {
      new root.IntersectionObserver((entries) => { visible = entries[0].isIntersecting; visibilityChange(); }, { threshold: 0 }).observe(track);
    } else {
      const checkVisible = () => {
        const rect = track.getBoundingClientRect();
        visible = rect.bottom > 0 && rect.top < root.innerHeight;
        visibilityChange();
      };
      root.addEventListener("scroll", checkVisible, { passive: true });
      checkVisible();
    }

    root.__alertLinkGuardGallery = {
      openFromElement(element) { openLightbox(Number(element?.dataset.galleryIndex || 0), element); return false; },
      refreshCopy
    };
    align(cloneCount, false);
    refreshCopy();
    scheduleAuto();
  }

  const api = { init, getCopy, fitImage, clampPan, zoomAt, modulo };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AlertLinkGuardGallery = api;
})(typeof window === "undefined" ? globalThis : window);
