      /* ===== Redesign v4 scenes (docs/spec/redesign-v4-showcase.md). Phone and desktop values differ, so each
         scene is built inside one matchMedia; content is server-rendered and only transformed here. The hero is
         driven by hero/ParticleHero.tsx (its own rAF loop and WebGL), not from here. */
      const v4 = gsap.matchMedia();
      const BP = { desk: "(min-width: 768px)", phone: "(max-width: 767px)" };

      /* Signature strokes: each volt path (pathLength=1) draws itself while its block crosses the screen. */
      for (const path of gsap.utils.toArray<SVGPathElement>("[data-draw]")) {
        gsap.fromTo(
          path,
          { strokeDasharray: "1 1", strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: path.ownerSVGElement || path, start: "top 85%", end: "bottom 50%", scrub: 0.6 },
          }
        );
      }

      /* Giant price: rises out of its clipped section */
      for (const el of gsap.utils.toArray<HTMLElement>("[data-rise]")) {
        v4.add(BP, (c) => {
          const desk = Boolean(c.conditions?.desk);
          gsap.fromTo(
            el,
            { yPercent: desk ? 40 : 24 },
            {
              yPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: el.closest("section") || el, start: "top 82%", end: desk ? "top 30%" : "top 40%", scrub: 0.3 },
            }
          );
        });
      }

      /* Drift collage: every frame travels at its own speed (data-drift, ±) through the whole section, with a
         slight turn, so the captures float past the sticky heading at different depths. */
      for (const el of gsap.utils.toArray<HTMLElement>("[data-drift]")) {
        const speed = parseFloat(el.dataset.drift || "0");
        const sec = el.closest("section") || el;
        v4.add(BP, (c) => {
          const amp = (c.conditions?.desk ? 0.7 : 0.45) * window.innerHeight;
          gsap.fromTo(
            el,
            { y: speed * amp, rotate: speed * 4 },
            {
              y: -speed * amp,
              rotate: -speed * 4,
              ease: "none",
              scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });
      }

      /* Concept wall: on tall desktops the section holds (CSS sticky) while the three cards rise and straighten in
         turn; elsewhere each card rises once as it arrives. */
      const hall = document.querySelector<HTMLElement>("[data-hall]");
      if (hall) {
        const cards = gsap.utils.toArray<HTMLElement>("[data-hall-card]", hall);
        v4.add({ pin: "(min-width: 768px) and (min-height: 700px)", flow: "(max-width: 767px), (max-height: 699px)" }, (c) => {
          if (c.conditions?.pin) {
            gsap.fromTo(
              cards,
              { yPercent: 70, rotate: (i: number) => (i - 1) * 5, opacity: 0 },
              {
                yPercent: 0,
                rotate: 0,
                opacity: 1,
                ease: "power2.out",
                stagger: 0.12,
                scrollTrigger: { trigger: hall, start: "top 70%", end: "top -35%", scrub: 0.6 },
              }
            );
          } else {
            for (const card of cards)
              gsap.from(card, { y: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 88%", once: true } });
          }
        });
      }

      /* Packages track: when every panel fits the screen, the section holds while the rail slides sideways by
         exactly the scroll distance; a mouse drag on the rail scrolls the page by the same amount. Otherwise
         (short screens, a panel too tall) the panels stay stacked. */
      const pk = document.querySelector<HTMLElement>("[data-htrack]");
      const rail = pk?.querySelector<HTMLElement>("[data-htrack-rail]");
      const stage = pk?.querySelector<HTMLElement>(".pk-stage");
      if (pk && rail && stage) {
        v4.add({ desk: "(min-width: 768px) and (min-height: 640px)", phone: "(max-width: 767px) and (min-height: 700px)" }, () => {
          pk.classList.add("is-track");
          const panels = Array.from(rail.querySelectorAll<HTMLElement>(".pk-panel"));
          if (panels.some((p) => p.scrollHeight > p.clientHeight + 2)) {
            pk.classList.remove("is-track");
            return;
          }
          const dist = () => Math.max(0, rail.scrollWidth - window.innerWidth);
          const setHeight = () => {
            pk.style.height = `${stage.clientHeight + dist()}px`;
          };
          setHeight();
          const tween = gsap.to(rail, {
            x: () => -dist(),
            ease: "none",
            scrollTrigger: {
              trigger: pk,
              start: "top top",
              end: () => `+=${dist()}`,
              scrub: 0.6,
              invalidateOnRefresh: true,
              onRefreshInit: setHeight,
            },
          });

          let startX = 0;
          let startY = 0;
          let moved = 0;
          let dragging = false;
          const down = (e: PointerEvent) => {
            if (e.pointerType !== "mouse" || e.button !== 0) return;
            dragging = true;
            moved = 0;
            startX = e.clientX;
            startY = window.scrollY;
            rail.classList.add("is-dragging");
          };
          const move = (e: PointerEvent) => {
            if (!dragging) return;
            const dx = e.clientX - startX;
            moved = Math.max(moved, Math.abs(dx));
            const y = startY - dx;
            if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
            else window.scrollTo(0, y);
          };
          const up = () => {
            dragging = false;
            rail.classList.remove("is-dragging");
          };
          // a drag must not end as a click on a WhatsApp button
          const click = (e: MouseEvent) => {
            if (moved > 6) {
              e.preventDefault();
              e.stopPropagation();
            }
            moved = 0;
          };
          const noDrag = (e: Event) => e.preventDefault();
          rail.addEventListener("pointerdown", down);
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
          rail.addEventListener("click", click, true);
          rail.addEventListener("dragstart", noDrag);
          return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
            gsap.set(rail, { x: 0 });
            pk.classList.remove("is-track");
            pk.style.height = "";
            rail.removeEventListener("pointerdown", down);
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
            rail.removeEventListener("click", click, true);
            rail.removeEventListener("dragstart", noDrag);
          };
        });
      }

      /* Process: a step's number fills volt once it reaches 70% of the screen */
      for (const step of gsap.utils.toArray<HTMLElement>("[data-step]")) {
        ScrollTrigger.create({
          trigger: step,
          start: "top 70%",
          once: true,
          onEnter: () => step.classList.add("is-active"),
        });
      }

      /* Promise: letters start scattered and assemble as the section scrolls in (scrubbed, reversible).
         SplitText keeps an aria-label with the whole phrase. Offsets are deterministic, not random per load. */
      for (const el of gsap.utils.toArray<HTMLElement>("[data-scatter]")) {
        v4.add(BP, (c) => {
          const desk = Boolean(c.conditions?.desk);
          const split = new SplitText(el, { type: "chars,words" });
          const k = desk ? 1 : 0.5;
          const rotMax = desk ? 9 : 5;
          gsap.fromTo(
            split.chars,
            {
              x: (i: number) => (((i * 37) % 11) / 5 - 1) * 40 * k,
              y: (i: number) => (((i * 53) % 13) / 6 - 1) * 80 * k,
              rotation: (i: number) => (((i * 29) % 9) / 4 - 1) * rotMax,
              opacity: 0.15,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              opacity: 1,
              ease: "none",
              stagger: 0.01,
              scrollTrigger: { trigger: el, start: "top 85%", end: "top 35%", scrub: desk ? 0.4 : 0.3 },
            }
          );
          return () => split.revert();
        });
      }

      /* Close: the ground turns volt when the section is 60% up the screen (and back when you return) */
      const close = document.querySelector<HTMLElement>("[data-close]");
      if (close) {
        ScrollTrigger.create({
          trigger: close,
          start: "top 60%",
          toggleClass: { targets: close, className: "is-lit" },
        });
      }

      /* Hairlines draw once as their section arrives */
      for (const el of gsap.utils.toArray<HTMLElement>("[data-line]")) {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: window.innerWidth < 768 ? 0.28 : 0.45,
            ease: "power2.out",
            transformOrigin: "left center",
            scrollTrigger: { trigger: el, start: "top 75%", once: true },
          }
        );
      }

