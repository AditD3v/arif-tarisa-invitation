import {
    forwardRef,
    useImperativeHandle,
    useRef,
    useState,
} from "react";

import {
    Music,
    Play,
    Pause,
} from "lucide-react";

import { wedding } from "../config";

/* =====================================
   TYPES
===================================== */

export type MusicPlayerHandle = {
    play: () => void;
    pause: () => void;
};

type MusicPlayerProps = {
    visible: boolean;
};

/* =====================================
   MUSIC PLAYER COMPONENT
===================================== */

const MusicPlayer = forwardRef<
    MusicPlayerHandle,
    MusicPlayerProps
>(function MusicPlayer({ visible }, ref) {
    const audioRef =
        useRef<HTMLAudioElement>(null);

    const initialized =
        useRef(false);

    const [playing, setPlaying] =
        useState(false);

    const [audioError, setAudioError] =
        useState(false);

    /* =====================================
       GET MUSIC START POSITION
    ===================================== */

    function getStartPosition(
        audio: HTMLAudioElement
    ): number {
        const startAt =
            Math.max(
                0,
                wedding.music.startAt
            );

        if (
            Number.isFinite(audio.duration) &&
            startAt >= audio.duration
        ) {
            return 0;
        }

        return startAt;
    }

    /* =====================================
       INITIALIZE AUDIO
    ===================================== */

    function initializeAudio(
        audio: HTMLAudioElement
    ) {
        audio.volume =
            Math.max(
                0,
                Math.min(
                    1,
                    wedding.music.volume
                )
            );

        if (
            !initialized.current &&
            audio.readyState >= 1
        ) {
            audio.currentTime =
                getStartPosition(audio);

            initialized.current = true;
        }
    }

    /* =====================================
       PLAY MUSIC
    ===================================== */

    function playMusic() {
        if (!wedding.music.enabled) return;

        const audio =
            audioRef.current;

        if (!audio) return;

        setAudioError(false);

        if (audio.error) {
            initialized.current = false;

            audio.load();
        }

        initializeAudio(audio);

        void audio.play().catch((error) => {
            if (
                error instanceof DOMException &&
                error.name === "AbortError"
            ) {
                return;
            }

            console.error(
                "Music playback error:",
                error
            );

            setPlaying(false);

            setAudioError(true);
        });
    }

    /* =====================================
       PAUSE MUSIC
    ===================================== */

    function pauseMusic() {
        audioRef.current?.pause();
    }

    /* =====================================
       TOGGLE PLAYBACK
    ===================================== */

    function toggleMusic() {
        const audio =
            audioRef.current;

        if (!audio) return;

        if (audio.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    }

    /* =====================================
       CUSTOM MUSIC LOOP
    ===================================== */

    function handleEnded() {
        const audio =
            audioRef.current;

        if (!audio) return;

        if (!wedding.music.loop) {
            setPlaying(false);

            return;
        }

        audio.currentTime =
            getStartPosition(audio);

        void audio.play().catch((error) => {
            console.error(
                "Music loop error:",
                error
            );

            setPlaying(false);

            setAudioError(true);
        });
    }

    /* =====================================
       EXPOSE MUSIC CONTROLS
    ===================================== */

    useImperativeHandle(ref, () => ({
        play: playMusic,

        pause: pauseMusic,
    }));

    if (!wedding.music.enabled) {
        return null;
    }

    /* =====================================
       RENDER
    ===================================== */

    return (
        <>
            <audio
                ref={audioRef}
                src={wedding.music.src}
                preload="auto"
                loop={
                    wedding.music.loop &&
                    wedding.music.startAt === 0
                }
                onLoadedMetadata={(event) => {
                    initializeAudio(
                        event.currentTarget
                    );
                }}
                onPlaying={() => {
                    setPlaying(true);

                    setAudioError(false);
                }}
                onPause={() => {
                    setPlaying(false);
                }}
                onEnded={handleEnded}
                onError={() => {
                    setPlaying(false);

                    setAudioError(true);
                }}
            />

            {visible && (
                <>
                    <button
                        type="button"
                        className="music-control"
                        onClick={toggleMusic}
                        aria-label={
                            playing
                                ? "Jeda musik"
                                : "Putar musik"
                        }
                        aria-pressed={playing}
                        title={wedding.music.title}
                    >
                        {playing ? (
                            <Pause size={17} />
                        ) : audioError ? (
                            <Music size={17} />
                        ) : (
                            <Play
                                size={17}
                                fill="currentColor"
                            />
                        )}
                    </button>

                    {audioError && (
                        <div
                            className="audio-note"
                            role="status"
                        >
                            Musik belum dapat diputar.
                            Ketuk tombol untuk mencoba lagi.
                        </div>
                    )}
                </>
            )}
        </>
    );
});

export default MusicPlayer;