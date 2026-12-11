import {
    useRef,
    useState,
} from "react";

import { MailOpen } from "lucide-react";

import { wedding } from "../config";

/* =====================================
   TYPES
===================================== */

type OpeningProps = {
    guest: string;
    onOpen: () => void;
};

/* =====================================
   OPENING COMPONENT
===================================== */

export default function Opening({
    guest,
    onOpen,
}: OpeningProps) {
    const videoRef =
        useRef<HTMLVideoElement>(null);

    const [failed, setFailed] =
        useState(false);

    const position =
        wedding.opening.position;

    /* =====================================
       OPEN INVITATION
    ===================================== */

    function handleOpen() {
        videoRef.current?.pause();

        onOpen();
    }

    /* =====================================
       RENDER
    ===================================== */

    return (
        <section
            className="opening"
            aria-label="Pembuka undangan"
        >
            <div className="opening-media">

                {/* OPENING VIDEO */}

                {!failed ? (
                    <video
                        ref={videoRef}
                        src={wedding.opening.video}
                        className="opening-video"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        disablePictureInPicture
                        disableRemotePlayback
                        aria-hidden="true"
                        onError={() => {
                            setFailed(true);
                        }}
                    />
                ) : (
                    <img
                        src={wedding.cover}
                        alt={wedding.couple}
                        className="opening-fallback-image"
                    />
                )}

                {/* GRADIENT OVERLAY */}

                <div className="opening-gradient" />

                {/* GUEST INFORMATION */}

                <div
                    className="opening-panel"
                    style={{
                        left: `${position.x}%`,

                        top: `${position.y}%`,

                        width: `${position.width}%`,
                    }}
                >
                    <p className="guest-prefix">
                        {wedding.opening.guestPrefix}
                    </p>

                    <h1 className="guest-name">
                        {guest}
                    </h1>

                    <button
                        type="button"
                        className="opening-button"
                        onClick={handleOpen}
                    >
                        <MailOpen
                            size={17}
                            strokeWidth={1.7}
                        />

                        {wedding.opening.buttonText}
                    </button>
                </div>

            </div>
        </section>
    );
}