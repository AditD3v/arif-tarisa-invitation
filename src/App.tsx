import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import Opening from "./components/Opening";
import MediaSection from "./components/MediaSection";
import Countdown from "./components/Countdown";
import Gallery from "./components/Gallery";
import LiveStreaming from "./components/LiveStreaming";
import WeddingGift from "./components/WeddingGift";
import Rsvp from "./components/Rsvp";
import BottomNavigation from "./components/BottomNavigation";

import MusicPlayer, {
  type MusicPlayerHandle,
} from "./components/MusicPlayer";

import { wedding } from "./config";

/* =====================================
   URL PARAMETERS
===================================== */

const searchParams = new URLSearchParams(
  window.location.search
);

const showWeddingGift =
  searchParams
    .get("gift")
    ?.trim()
    .toLowerCase() !== "false";

/* =====================================
   ACTIVE SECTIONS
===================================== */

const activeSections =
  wedding.sections.filter((section) => {
    switch (section.type) {
      case "gallery":
        return wedding.gallery.length > 0;

      case "streaming":
        return (
          wedding.streaming.enabled &&
          Boolean(wedding.streaming.url.trim())
        );

      case "gift":
        return (
          showWeddingGift &&
          (
            wedding.accounts.length > 0 ||
            (
              wedding.gift.showAddress &&
              Boolean(wedding.gift.address)
            )
          )
        );

      case "rsvp":
        return wedding.rsvp.enabled;

      default:
        return true;
    }
  });

/* =====================================
   NAVIGATION CONFIGURATION
===================================== */

const navigationItems =
  wedding.navigation.items.filter((item) =>
    activeSections.some(
      (section) => section.id === item.id
    )
  );

const hasNavigation =
  wedding.navigation.enabled &&
  navigationItems.length > 0;

/* =====================================
   THEME VARIABLES
===================================== */

const themeStyle = {
  "--primary-color": wedding.theme.primary,

  "--secondary-color": wedding.theme.secondary,

  "--background-color": wedding.theme.background,

  "--text-color": wedding.theme.text,

  "--accent-color": wedding.theme.accent,

  "--active-color": wedding.theme.active,

  "--border-color": wedding.theme.border,

  "--input-background": wedding.theme.inputBackground,

  "--input-text": wedding.theme.inputText,

  "--navigation-color": wedding.theme.navigation,

  "--navigation-text": wedding.theme.navigationText,

  "--button-color": wedding.theme.button,

  "--button-text": wedding.theme.buttonText,

  "--width": wedding.theme.maxWidth,

  "--nav-height":
    hasNavigation ? "64px" : "0px",

  "--wedding-background":
    wedding.background
      ? `url("${wedding.background}")`
      : "none",
} as CSSProperties;

/* =====================================
   APPLICATION
===================================== */

export default function App() {
  const [opened, setOpened] = useState(
    !wedding.opening.enabled
  );

  const [active, setActive] = useState(
    navigationItems[0]?.id || "home"
  );

  const musicRef =
    useRef<MusicPlayerHandle>(null);

  const mainRef =
    useRef<HTMLElement>(null);

  const guest =
    (
      searchParams.get("to") ||
      wedding.opening.defaultGuest
    )
      .trim()
      .slice(0, 120) ||
    wedding.opening.defaultGuest;

  /* =====================================
     OPEN INVITATION
  ===================================== */

  function openInvitation() {
    musicRef.current?.play();

    document.body.style.overflow = "";

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    setOpened(true);
  }

  /* =====================================
     WATCH LIVE STREAMING

     Pause background music before opening
     YouTube to prevent overlapping audio.
  ===================================== */

  function handleWatchStreaming() {
    musicRef.current?.pause();
  }

  /* =====================================
     NAVIGATE TO SECTION
  ===================================== */

  function scrollToSection(id: string) {
    const section =
      document.getElementById(id);

    if (!section) return;

    setActive(id);

    const reducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    section.scrollIntoView({
      behavior: reducedMotion
        ? "instant"
        : "smooth",

      block: "start",
    });
  }

  /* =====================================
     LOCK SCROLL BEFORE OPENING
  ===================================== */

  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      opened ? "" : "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [opened]);

  /* =====================================
     ACTIVE SECTION DETECTION
  ===================================== */

  useEffect(() => {
    if (!opened) return;

    const sections = Array.from(
      mainRef.current?.querySelectorAll(
        "section[id]"
      ) || []
    );

    let frameId: number | null = null;

    function updateActiveSection() {
      const center =
        window.innerHeight * 0.4;

      let currentId =
        sections[0]?.id || "home";

      for (const section of sections) {
        const rect =
          section.getBoundingClientRect();

        if (rect.top <= center) {
          currentId = section.id;
        }
      }

      const target =
        wedding.navigation.aliases[currentId] ||
        currentId;

      if (
        navigationItems.some(
          (item) => item.id === target
        )
      ) {
        setActive(target);
      }
    }

    function onScroll() {
      if (frameId !== null) return;

      frameId =
        window.requestAnimationFrame(() => {
          updateActiveSection();

          frameId = null;
        });
    }

    updateActiveSection();

    window.addEventListener(
      "scroll",
      onScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      onScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      );

      window.removeEventListener(
        "resize",
        onScroll
      );

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [opened]);

  /* =====================================
     SCROLL REVEAL
  ===================================== */

  useEffect(() => {
    if (!opened) return;

    const elements =
      mainRef.current?.querySelectorAll(
        ".reveal-content"
      );

    if (!("IntersectionObserver" in window)) {
      elements?.forEach((element) => {
        element.classList.add("entered");
      });

      return;
    }

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add(
                "entered"
              );

              observer.unobserve(
                entry.target
              );
            }
          });
        },
        {
          threshold: 0.05,
        }
      );

    elements?.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [opened]);

  /* =====================================
     RENDER APPLICATION
  ===================================== */

  return (
    <div
      className="wedding-app"
      style={themeStyle}
    >
      {/* BACKGROUND MUSIC */}

      <MusicPlayer
        ref={musicRef}
        visible={opened}
      />

      {/* OPENING INVITATION */}

      {!opened && (
        <Opening
          guest={guest}
          onOpen={openInvitation}
        />
      )}

      {/* MAIN INVITATION */}

      {opened && (
        <main
          ref={mainRef}
          className="invitation"
        >
          {activeSections.map((section) => {
            switch (section.type) {

              /* =====================================
                 VIDEO SECTION
              ===================================== */

              case "video":
                return (
                  <MediaSection
                    key={section.id}
                    section={section}
                    enabled={opened}
                    countdown={
                      section.overlay === "countdown"
                        ? <Countdown />
                        : undefined
                    }
                  />
                );

              /* =====================================
                 PHOTO GALLERY
              ===================================== */

              case "gallery":
                return (
                  <Gallery
                    key={section.id}
                    id={section.id}
                    background={
                      section.background
                    }
                  />
                );

              /* =====================================
                 LIVE STREAMING
              ===================================== */

              case "streaming":
                return (
                  <LiveStreaming
                    key={section.id}
                    id={section.id}
                    background={
                      section.background
                    }
                    onWatch={
                      handleWatchStreaming
                    }
                  />
                );

              /* =====================================
                 WEDDING GIFT
              ===================================== */

              case "gift":
                return (
                  <WeddingGift
                    key={section.id}
                    id={section.id}
                    background={
                      section.background
                    }
                  />
                );

              /* =====================================
                 RSVP & WISHES
              ===================================== */

              case "rsvp":
                return (
                  <Rsvp
                    key={section.id}
                    id={section.id}
                    guest={guest}
                    background={
                      section.background
                    }
                  />
                );

              default:
                return null;
            }
          })}
        </main>
      )}

      {/* BOTTOM NAVIGATION */}

      {opened && hasNavigation && (
        <BottomNavigation
          items={navigationItems}
          active={active}
          onNavigate={scrollToSection}
        />
      )}
    </div>
  );
}