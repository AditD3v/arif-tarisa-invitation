import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    Gift,
    CreditCard,
    Copy,
    Check,
    ChevronDown,
    ChevronUp,
    MapPin,
} from "lucide-react";

import { wedding } from "../config";

/* =====================================
   TYPES
===================================== */

type WeddingGiftProps = {
    id: string;

    background?: string;
};

/* =====================================
   COPY TO CLIPBOARD
===================================== */

async function copyToClipboard(
    value: string
): Promise<void> {
    if (
        navigator.clipboard &&
        window.isSecureContext
    ) {
        try {
            await navigator.clipboard.writeText(
                value
            );

            return;
        } catch {
            // Gunakan fallback.
        }
    }

    const textarea =
        document.createElement("textarea");

    textarea.value = value;

    textarea.style.position = "fixed";

    textarea.style.left = "-9999px";

    textarea.style.opacity = "0";

    textarea.setAttribute(
        "readonly",
        ""
    );

    document.body.appendChild(textarea);

    textarea.select();

    textarea.setSelectionRange(
        0,
        value.length
    );

    try {
        const success =
            document.execCommand("copy");

        if (!success) {
            throw new Error(
                "Gagal menyalin teks."
            );
        }
    } finally {
        textarea.remove();
    }
}

/* =====================================
   WEDDING GIFT COMPONENT
===================================== */

export default function WeddingGift({
    id,
    background,
}: WeddingGiftProps) {
    const [expanded, setExpanded] =
        useState(
            wedding.gift.defaultExpanded
        );

    const [copied, setCopied] =
        useState("");

    const [notice, setNotice] =
        useState("");

    const timeoutRef =
        useRef<number | null>(null);

    const showAddress =
        wedding.gift.showAddress &&
        Boolean(wedding.gift.address);

    /* =====================================
       CLEAR COPY NOTIFICATION
    ===================================== */

    useEffect(() => {
        return () => {
            if (timeoutRef.current !== null) {
                window.clearTimeout(
                    timeoutRef.current
                );
            }
        };
    }, []);

    /* =====================================
       COPY HANDLER
    ===================================== */

    async function handleCopy(
        value: string,
        key: string
    ) {
        if (timeoutRef.current !== null) {
            window.clearTimeout(
                timeoutRef.current
            );
        }

        try {
            await copyToClipboard(value);

            setCopied(key);

            setNotice(
                key === "address"
                    ? "Alamat berhasil disalin."
                    : "Nomor rekening berhasil disalin."
            );
        } catch {
            setCopied("");

            setNotice(
                "Gagal menyalin. Silakan salin secara manual."
            );
        }

        timeoutRef.current =
            window.setTimeout(() => {
                setCopied("");

                setNotice("");
            }, 2500);
    }

    if (
        wedding.accounts.length === 0 &&
        !showAddress
    ) {
        return null;
    }

    /* =====================================
       RENDER
    ===================================== */

    return (
        <section
            id={id}
            className="native-section gift-section"
            style={{
                backgroundImage:
                    `url("${background || wedding.background}")`,
            }}
        >
            <div className="section-inner reveal-content">

                {/* GIFT ORNAMENT */}

                <div className="gift-ornament">
                    <span />

                    <Gift
                        size={34}
                        strokeWidth={1.3}
                    />

                    <span />
                </div>

                <p className="section-eyebrow">
                    {wedding.couple}
                </p>

                {/* GIFT HEADING */}

                <h2 className="section-title">
                    {wedding.gift.title}
                </h2>

                <p className="section-description">
                    {wedding.gift.description}
                </p>

                {/* GIFT TOGGLE BUTTON */}

                <button
                    type="button"
                    className="wedding-button gift-toggle"
                    aria-expanded={expanded}
                    aria-controls={`${id}-details`}
                    onClick={() => {
                        setExpanded(
                            (previous) => !previous
                        );
                    }}
                >
                    <Gift size={17} />

                    {expanded
                        ? "Tutup Wedding Gift"
                        : "Lihat Wedding Gift"}

                    {expanded ? (
                        <ChevronUp size={15} />
                    ) : (
                        <ChevronDown size={15} />
                    )}
                </button>

                {/* =====================================
                    WEDDING GIFT DETAILS
                ===================================== */}

                {expanded && (
                    <div
                        id={`${id}-details`}
                        className="gift-details"
                    >
                        {wedding.accounts.map(
                            (account, index) => {
                                const key =
                                    `${account.bank}-${index}`;

                                return (
                                    <article
                                        key={key}
                                        className="bank-card"
                                    >
                                        <div className="bank-card-header">
                                            <strong className="bank-name">
                                                {account.bank}
                                            </strong>

                                            <CreditCard
                                                size={27}
                                                strokeWidth={1.3}
                                            />
                                        </div>

                                        <div
                                            className="bank-card-chip"
                                            aria-hidden="true"
                                        />

                                        <p className="bank-account-label">
                                            Nomor Rekening
                                        </p>

                                        <p className="bank-account-number">
                                            {account.number}
                                        </p>

                                        <p className="bank-account-holder">
                                            a.n. {account.name}
                                        </p>

                                        <button
                                            type="button"
                                            className="bank-copy-button"
                                            onClick={() => {
                                                void handleCopy(
                                                    account.number,
                                                    key
                                                );
                                            }}
                                        >
                                            {copied === key ? (
                                                <Check size={15} />
                                            ) : (
                                                <Copy size={15} />
                                            )}

                                            {copied === key
                                                ? "Disalin"
                                                : "Salin Rekening"}
                                        </button>
                                    </article>
                                );
                            }
                        )}

                        {/* GIFT DELIVERY ADDRESS */}

                        {showAddress && (
                            <article className="gift-address">
                                <MapPin
                                    size={25}
                                    strokeWidth={1.5}
                                />

                                <h3>
                                    Alamat Pengiriman Hadiah
                                </h3>

                                {wedding.gift.recipient && (
                                    <p>
                                        a.n. {wedding.gift.recipient}
                                    </p>
                                )}

                                <p>
                                    {wedding.gift.address}
                                </p>

                                <button
                                    type="button"
                                    className="bank-copy-button"
                                    onClick={() => {
                                        void handleCopy(
                                            wedding.gift.address,
                                            "address"
                                        );
                                    }}
                                >
                                    {copied === "address" ? (
                                        <Check size={15} />
                                    ) : (
                                        <Copy size={15} />
                                    )}

                                    {copied === "address"
                                        ? "Disalin"
                                        : "Salin Alamat"}
                                </button>
                            </article>
                        )}

                        {/* COPY NOTIFICATION */}

                        {notice && (
                            <p
                                className="gift-copy-notice"
                                role="status"
                            >
                                {notice}
                            </p>
                        )}
                    </div>
                )}

                <p className="gift-thank-you">
                    Thank you for your love and kindness.
                </p>

            </div>
        </section>
    );
}