import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
} from "react";

import {
    Images,
    X,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import { wedding } from "../config";

/* =====================================
   TYPES
===================================== */

type GalleryProps = {
    id: string;

    background?: string;
};

/* =====================================
   GALLERY COMPONENT
===================================== */

export default function Gallery({
    id,
    background,
}: GalleryProps) {
    const photos =
        wedding.gallery;

    const [selected, setSelected] =
        useState<number | null>(null);

    const dialogRef =
        useRef<HTMLDialogElement>(null);

    const isOpen =
        selected !== null;

    /* =====================================
       NEXT PHOTO
    ===================================== */

    function nextPhoto() {
        setSelected((current) =>
            current === null ||
                photos.length === 0
                ? null
                : (current + 1) % photos.length
        );
    }

    /* =====================================
       PREVIOUS PHOTO
    ===================================== */

    function previousPhoto() {
        setSelected((current) =>
            current === null ||
                photos.length === 0
                ? null
                : (
                    current +
                    photos.length -
                    1
                ) % photos.length
        );
    }

    /* =====================================
       LIGHTBOX
    ===================================== */

    useEffect(() => {
        const dialog =
            dialogRef.current;

        if (!isOpen || !dialog) return;

        if (!dialog.open) {
            dialog.showModal();
        }

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow =
            "hidden";

        return () => {
            if (dialog.open) {
                dialog.close();
            }

            document.body.style.overflow =
                previousOverflow;
        };
    }, [isOpen]);

    /* =====================================
       KEYBOARD NAVIGATION
    ===================================== */

    useEffect(() => {
        if (
            !isOpen ||
            photos.length <= 1
        ) {
            return;
        }

        function handleKeyDown(
            event: KeyboardEvent
        ) {
            if (event.key === "ArrowRight") {
                setSelected((current) =>
                    current === null
                        ? null
                        : (current + 1) % photos.length
                );
            }

            if (event.key === "ArrowLeft") {
                setSelected((current) =>
                    current === null
                        ? null
                        : (
                            current +
                            photos.length -
                            1
                        ) % photos.length
                );
            }
        }

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            window.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    }, [isOpen, photos.length]);

    /* =====================================
       EMPTY GALLERY
    ===================================== */

    if (photos.length === 0) {
        return null;
    }

    const columns =
        Math.min(3, photos.length);

    const gridStyle = {
        "--gallery-columns": columns,
    } as CSSProperties;

    /* =====================================
       RENDER
    ===================================== */

    return (
        <section
            id={id}
            className="native-section gallery-section"
            style={{
                backgroundImage:
                    `url("${background || wedding.background}")`,
            }}
        >
            <div className="section-inner reveal-content">

                {/* GALLERY HEADING */}

                <div className="section-heading">
                    <Images
                        size={31}
                        strokeWidth={1.3}
                    />

                    <h2 className="section-title">
                        Our Moments
                    </h2>

                    <p className="section-description">
                        A little glimpse of our
                        beautiful journey.
                    </p>
                </div>

                {/* GALLERY GRID */}

                <div
                    className={
                        `wedding-gallery-grid ${photos.length === 1
                            ? "single-gallery"
                            : ""
                        }`
                    }
                    style={gridStyle}
                >
                    {photos.map((photo, index) => (
                        <button
                            key={`${photo}-${index}`}
                            type="button"
                            className="wedding-gallery-item"
                            aria-label={`Buka foto ${index + 1}`}
                            onClick={() => {
                                setSelected(index);
                            }}
                        >
                            <img
                                src={photo}
                                alt={
                                    `${wedding.couple} - Foto ${index + 1}`
                                }
                                loading="lazy"
                                decoding="async"
                            />
                        </button>
                    ))}
                </div>

                <p className="gallery-caption">
                    Every picture tells a story.
                </p>

            </div>

            {/* =====================================
                GALLERY LIGHTBOX
            ===================================== */}

            <dialog
                ref={dialogRef}
                className="gallery-lightbox"
                aria-label="Galeri foto pernikahan"
                onCancel={(event) => {
                    event.preventDefault();

                    setSelected(null);
                }}
                onClick={(event) => {
                    if (
                        event.target ===
                        event.currentTarget
                    ) {
                        setSelected(null);
                    }
                }}
            >
                <button
                    type="button"
                    className="lightbox-close"
                    aria-label="Tutup galeri"
                    onClick={() => {
                        setSelected(null);
                    }}
                >
                    <X size={24} />
                </button>

                {selected !== null && (
                    <img
                        className="lightbox-image"
                        src={photos[selected]}
                        alt={`Foto ${selected + 1}`}
                    />
                )}

                {photos.length > 1 && (
                    <>
                        <button
                            type="button"
                            className="lightbox-prev"
                            aria-label="Foto sebelumnya"
                            onClick={previousPhoto}
                        >
                            <ChevronLeft size={25} />
                        </button>

                        <button
                            type="button"
                            className="lightbox-next"
                            aria-label="Foto selanjutnya"
                            onClick={nextPhoto}
                        >
                            <ChevronRight size={25} />
                        </button>
                    </>
                )}
            </dialog>
        </section>
    );
}