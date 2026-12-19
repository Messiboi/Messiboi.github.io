/* ============================================================================
 * DO NOT EDIT — LOCKED VISUAL & ANIMATION ENGINE (locked-fx.js)
 * Future monthly Proof-of-Work updates in index.html must NEVER modify,
 * override, or remove this file or its <script src="locked-fx.js"> tag.
 * Controls:
 *   1. Full-page #bgBubblesCanvas floating emerald & champagne-gold bubbles
 *   2. Hero Opening Highlight (1.2s expo.out reveal, 0.08s Authority Pills
 *      stagger, and Lerp-smoothed #heroSpotlight halo)
 * ============================================================================ */
(function () {
  const root = document.documentElement;
  const isFinePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 1. Full-Page Ambient Floating Emerald & Champagne-Gold Bubbles (#bgBubblesCanvas)
  const bgCanvas = document.getElementById("bgBubblesCanvas");
  if (bgCanvas) {
    const bCtx = bgCanvas.getContext("2d");
    let bw = 0;
    let bh = 0;
    let bgBubbles = [];

    function resizeBgBubbles() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      bw = window.innerWidth;
      bh = window.innerHeight;
      bgCanvas.width = bw * dpr;
      bgCanvas.height = bh * dpr;
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initBgBubbles() {
      const count = bw < 640 ? 18 : 30;
      bgBubbles = [];
      for (let i = 0; i < count; i++) {
        bgBubbles.push({
          x: Math.random() * bw,
          y: Math.random() * bh,
          r: Math.random() * 20 + 9,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.36 - 0.16,
          isGold: i % 2 === 0,
          alpha: Math.random() * 0.16 + 0.10
        });
      }
    }

    function tickBgBubbles() {
      bCtx.clearRect(0, 0, bw, bh);
      const isDark = root.getAttribute("data-theme") === "dark";

      for (let i = 0; i < bgBubbles.length; i++) {
        const b = bgBubbles[i];
        b.x += b.vx;
        b.y += b.vy;

        if (b.y + b.r < -14) b.y = bh + b.r + 14;
        if (b.y - b.r > bh + 14) b.y = -b.r - 14;
        if (b.x + b.r < -14) b.x = bw + b.r + 14;
        if (b.x - b.r > bw + 14) b.x = -b.r - 14;

        const grad = bCtx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        if (b.isGold) {
          const goldRgb = isDark ? "212, 175, 106" : "198, 161, 91";
          const peak = isDark ? b.alpha * 1.5 : b.alpha * 1.75;
          grad.addColorStop(0, "rgba(" + goldRgb + ", " + peak.toFixed(3) + ")");
          grad.addColorStop(1, "rgba(" + goldRgb + ", 0)");
          bCtx.strokeStyle = "rgba(" + goldRgb + ", " + (peak * 0.9).toFixed(3) + ")";
        } else {
          const emRgb = isDark ? "36, 146, 114" : "11, 59, 46";
          const peak = isDark ? b.alpha * 1.55 : b.alpha * 1.35;
          grad.addColorStop(0, "rgba(" + emRgb + ", " + peak.toFixed(3) + ")");
          grad.addColorStop(1, "rgba(" + emRgb + ", 0)");
          bCtx.strokeStyle = "rgba(" + emRgb + ", " + (peak * 0.85).toFixed(3) + ")";
        }

        bCtx.beginPath();
        bCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        bCtx.fillStyle = grad;
        bCtx.fill();
        bCtx.lineWidth = 0.9;
        bCtx.stroke();
      }

      requestAnimationFrame(tickBgBubbles);
    }

    resizeBgBubbles();
    initBgBubbles();
    requestAnimationFrame(tickBgBubbles);
    window.addEventListener("resize", resizeBgBubbles);
  }

  // 2. Hero Opening Highlight (1.2s expo.out + 0.08s Authority Pills Stagger)
  if (window.gsap) {
    gsap.from(".hero-line", {
      yPercent: 115,
      opacity: 0,
      duration: 1.2,
      ease: "expo.out"
    });

    gsap.from(".hero-reveal", {
      y: 22,
      opacity: 0,
      duration: 1.0,
      stagger: 0.08,
      ease: "expo.out",
      clearProps: "transform"
    });

    gsap.from(".authority-pill", {
      y: 16,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      delay: 0.25,
      ease: "expo.out",
      clearProps: "transform"
    });
  }

  // 3. Lerp-Smoothed Hero Emerald-Gold Spotlight Halo (Desktop Fine Pointer)
  if (isFinePointer && window.innerWidth >= 768) {
    const heroEl = document.querySelector(".hero");
    const heroSpot = document.getElementById("heroSpotlight");
    if (heroEl && heroSpot) {
      let hTargetX = heroEl.clientWidth * 0.35;
      let hTargetY = heroEl.clientHeight * 0.45;
      let hCurX = hTargetX;
      let hCurY = hTargetY;

      heroEl.addEventListener("mousemove", function (e) {
        const rect = heroEl.getBoundingClientRect();
        hTargetX = e.clientX - rect.left;
        hTargetY = e.clientY - rect.top;
      });

      (function loopHeroSpot() {
        hCurX += (hTargetX - hCurX) * 0.075;
        hCurY += (hTargetY - hCurY) * 0.075;
        heroSpot.style.left = hCurX.toFixed(1) + "px";
        heroSpot.style.top = hCurY.toFixed(1) + "px";
        requestAnimationFrame(loopHeroSpot);
      })();
    }
  }
})();
