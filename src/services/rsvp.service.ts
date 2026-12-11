import { wedding } from "../config";

/* =====================================
   RSVP TYPES
===================================== */

export type Attendance =
    | "Hadir"
    | "Tidak Hadir";

export type RsvpPayload = {
    name: string;

    attendance: Attendance;

    count: number;

    message: string;
};

export type WeddingWish = {
    id: string;

    name: string;

    attendance: Attendance;

    message: string;

    createdAt: string;

    count?: number;
};

/* =====================================
   API TYPES
===================================== */

type ApiWish = {
    id?: string | number;

    name?: string;

    attendance?: string;

    message?: string;

    createdAt?: string;

    timestamp?: string;

    count?: number | string;

    guests?: number | string;

    guestCount?: number | string;
};

type ApiResponse<T> = {
    success: boolean;

    message?: string;

    data?: T;

    wishes?: ApiWish[];
};

/* =====================================
   GET API URL
===================================== */

function getApiUrl(): string {
    const url =
        wedding.rsvp.apiUrl.trim();

    if (!url) {
        throw new Error(
            "API RSVP belum dikonfigurasi."
        );
    }

    return url;
}

/* =====================================
   REQUEST HELPER
===================================== */

async function request<T>(
    url: string,
    options?: RequestInit
): Promise<ApiResponse<T>> {
    const controller =
        new AbortController();

    const timeout =
        window.setTimeout(() => {
            controller.abort();
        }, 20000);

    try {
        const response =
            await fetch(url, {
                ...options,

                signal: controller.signal,

                redirect: "follow",

                cache: "no-store",
            });

        if (!response.ok) {
            throw new Error(
                `HTTP Error ${response.status}`
            );
        }

        const text =
            await response.text();

        let result: ApiResponse<T>;

        try {
            result =
                JSON.parse(text) as ApiResponse<T>;
        } catch {
            throw new Error(
                "Respons server tidak valid. Periksa deployment Google Apps Script."
            );
        }

        if (
            !result ||
            result.success !== true
        ) {
            throw new Error(
                result?.message ||
                "Permintaan RSVP tidak berhasil."
            );
        }

        return result;

    } catch (error) {
        if (
            error instanceof Error &&
            error.name === "AbortError"
        ) {
            throw new Error(
                "Waktu tunggu habis. Periksa apakah konfirmasi sudah tersimpan sebelum mencoba kembali."
            );
        }

        throw error;

    } finally {
        window.clearTimeout(timeout);
    }
}

/* =====================================
   GET WEDDING WISHES
===================================== */

export async function getWeddingWishes(): Promise<
    WeddingWish[]
> {
    const url =
        new URL(getApiUrl());

    url.searchParams.set(
        "action",
        "list"
    );

    url.searchParams.set(
        "_t",
        String(Date.now())
    );

    const result =
        await request<ApiWish[]>(
            url.toString(),
            {
                method: "GET",
            }
        );

    const items =
        Array.isArray(result.data)
            ? result.data
            : Array.isArray(result.wishes)
                ? result.wishes
                : [];

    return items
        .filter(
            (item) =>
                item &&
                (
                    item.attendance === "Hadir" ||
                    item.attendance === "Tidak Hadir"
                )
        )
        .map<WeddingWish>((item, index) => {
            const attendance: Attendance =
                item.attendance === "Tidak Hadir"
                    ? "Tidak Hadir"
                    : "Hadir";

            const createdAt =
                String(
                    item.createdAt ??
                    item.timestamp ??
                    ""
                );

            const rawCount =
                Number(
                    item.count ??
                    item.guests ??
                    item.guestCount ??
                    0
                );

            return {
                id: String(
                    item.id ??
                    `${createdAt}-${index}`
                ),

                name: String(
                    item.name ?? ""
                ),

                attendance,

                message: String(
                    item.message ?? ""
                ),

                createdAt,

                count:
                    attendance === "Hadir" &&
                    Number.isInteger(rawCount) &&
                    rawCount > 0
                        ? rawCount
                        : 0,
            };
        })
        .filter(
            (item) =>
                Boolean(
                    item.name.trim() &&
                    item.message.trim()
                )
        );
}

/* =====================================
   SUBMIT RSVP
===================================== */

export async function submitRsvp(
    payload: RsvpPayload
): Promise<ApiResponse<null>> {
    const name =
        payload.name.trim();

    const attendance =
        payload.attendance;

    const message =
        payload.message.trim();

    const maxGuests =
        wedding.rsvp.maxGuests;

    /* =====================================
       VALIDATION
    ===================================== */

    if (!name) {
        throw new Error(
            "Nama tamu wajib diisi."
        );
    }

    if (name.length > 120) {
        throw new Error(
            "Nama tamu maksimal 120 karakter."
        );
    }

    if (message.length > 1000) {
        throw new Error(
            "Ucapan maksimal 1000 karakter."
        );
    }

    if (
        attendance !== "Hadir" &&
        attendance !== "Tidak Hadir"
    ) {
        throw new Error(
            "Status kehadiran tidak valid."
        );
    }

    const count =
        attendance === "Tidak Hadir"
            ? 0
            : Number(payload.count);

    if (
        attendance === "Hadir" &&
        (
            !Number.isInteger(count) ||
            count < 1 ||
            count > maxGuests
        )
    ) {
        throw new Error(
            `Jumlah tamu harus antara 1 sampai ${maxGuests} orang.`
        );
    }

    /* =====================================
       REQUEST BODY
    ===================================== */

    const requestBody = {
        action: "submit",

        name,

        attendance,

        count,

        guests: count,

        message,
    };

    /* =====================================
       SEND REQUEST
    ===================================== */

    return await request<null>(
        getApiUrl(),
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "text/plain;charset=UTF-8",
            },

            body: JSON.stringify(
                requestBody
            ),
        }
    );
}