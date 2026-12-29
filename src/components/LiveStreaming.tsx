import {
    Video,
    Play,
    ExternalLink,
} from "lucide-react";

import { wedding } from "../config";

/* =====================================
   TYPES
===================================== */

type LiveStreamingProps = {
    id: string;

    background?: string;

    onWatch?: () => void;
};

/* =====================================
   LIVE STREAMING COMPONENT
===================================== */

export default function LiveStreaming({
    id,
    background,
    onWatch,
}: LiveStreamingProps) {
    const streaming =
        wedding.streaming;

    /* =====================================
       CHECK STREAMING CONFIGURATION
    ===================================== */

    if (
        !streaming.enabled ||
        !streaming.url.trim()
    ) {
        return null;
    }

    /* =====================================
       RENDER COMPONENT
    ===================================== */

    return (
        <section
            id={id}
            className="native-section streaming-section"
            style={{
                backgroundImage:
                    `url("${background || wedding.background}")`,
            }}
        >
            <div className="section-inner reveal-content">

                {/* =====================================
                   STREAMING ORNAMENT
                ===================================== */}

                <div className="gift-ornament">
                    <span />

                    <Video
                        size={34}
                        strokeWidth={1.3}
                    />

                    <span />
                </div>

                {/* =====================================
                   COUPLE NAME
                ===================================== */}

                <p className="section-eyebrow">
                    {wedding.couple}
                </p>

                {/* =====================================
                   STREAMING TITLE
                ===================================== */}

                <h2 className="section-title">
                    {streaming.title}
                </h2>

                {/* =====================================
                   STREAMING DESCRIPTION
                ===================================== */}

                <p className="section-description">
                    {streaming.description}
                </p>

                {/* =====================================
                   STREAMING INFORMATION CARD
                ===================================== */}

                <div
                    className="
                        flex
                        flex-col
                        items-center
                        gap-3
                        rounded-lg
                        border
                        p-5
                        mb-6
                    "
                    style={{
                        borderColor:
                            "var(--border-color)",

                        backgroundColor:
                            "rgba(0, 0, 0, 0.15)",
                    }}
                >
                    <div
                        className="
                            flex
                            items-center
                            justify-center
                            w-14
                            h-14
                            rounded-full
                            border
                        "
                        style={{
                            borderColor:
                                "var(--border-color)",

                            color:
                                "var(--accent-color)",
                        }}
                    >
                        <Video
                            size={27}
                            strokeWidth={1.5}
                        />
                    </div>

                    <h3
                        className="text-base font-semibold"
                        style={{
                            color:
                                "var(--accent-color)",
                        }}
                    >
                        Wedding Live Streaming
                    </h3>

                    <p
                        className="text-xs"
                        style={{
                            color:
                                "var(--text-color)",
                        }}
                    >
                        {streaming.platform}
                    </p>
                </div>

                {/* =====================================
                   WATCH STREAMING BUTTON
                ===================================== */}

                <a
                    href={streaming.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wedding-button"
                    onClick={onWatch}
                >
                    <Play
                        size={17}
                        strokeWidth={1.8}
                    />

                    <span>
                        {streaming.buttonText}
                    </span>

                    <ExternalLink
                        size={14}
                        strokeWidth={1.7}
                    />
                </a>

            </div>
        </section>
    );
}