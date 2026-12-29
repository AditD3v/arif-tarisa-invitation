export type OverlayPosition = {
    x: number;
    y: number;
    width: number;
};

export type Section = {
    id: string;
    label: string;

    type:
        | "video"
        | "gallery"
        | "streaming"
        | "gift"
        | "rsvp";

    video?: string;
    background?: string;
    aspectRatio?: number;

    overlay?:
        | "countdown"
        | "maps";

    overlayPosition?: OverlayPosition;

    mapsUrl?: string;
    mapsButtonText?: string;
};

export type BankAccount = {
    bank: string;
    number: string;
    name: string;
};

export type NavigationIcon =
    | "home"
    | "couple"
    | "event"
    | "location"
    | "gallery"
    | "streaming"
    | "gift"
    | "rsvp";

export type NavigationItem = {
    id: string;
    label: string;
    icon: NavigationIcon;
};

/* =====================================
   SHARED INFORMATION
===================================== */

const mapsUrl =
    "https://maps.app.goo.gl/WY7fT5UNpGFT19q48?g_st=ic";

const venue =
    "Hotel Merangin";

const address =
    "Jl. Sapta Marga, Pematang Kandis, Bangko";

const background =
    "/assets/images/background.jpeg";

/* =====================================
   WEDDING CONFIGURATION
===================================== */

export const wedding = {

    /* =====================================
       GENERAL INFORMATION
    ===================================== */

    couple: "Arif & Tarisa",

    date: "8 - 9 Januari 2027",

    target: "2027-01-08T20:00:00+07:00",

    background,

    cover: "/assets/images/share-cover.jpeg",

    /* =====================================
       BRIDE
    ===================================== */

    bride: {
        nickname: "Tarisa",

        name: "Tarisa Putri Kania, S.Psi",

        parents:
            "Bapak Sukarni & Ibu Yusnita",

        description: "Putri kedua",
    },

    /* =====================================
       GROOM
    ===================================== */

    groom: {
        nickname: "Arif",

        name: "Arif Rahman Hakim",

        parents:
            "Bapak Kadirman & Ibu Yelli",

        description: "Putra ketiga",
    },

    /* =====================================
       THEME

       Minangkabau Traditional Wedding
       Maroon - Gold - Emerald Green
    ===================================== */

    theme: {
        primary: "#353D20",

        secondary: "#505A31",

        background: "#192013",

        text: "#FFF3D6",

        accent: "#E7CB8A",

        active: "#F6E4B7",

        border: "#BDA166",

        inputBackground: "#FFF7E5",

        inputText: "#353D20",

        navigation: "#192013",

        navigationText: "#FFF3D6",

        button: "#691B24",

        buttonText: "#FFF3D6",

        maxWidth: "480px",
    },

    /* =====================================
       OPENING INVITATION
    ===================================== */

    opening: {
        enabled: true,

        video: "/assets/videos/IMG_01.mp4",

        aspectRatio: 9 / 16,

        guestPrefix:
            "Kepada Yth. Bapak/Ibu/Saudara/i",

        defaultGuest: "Tamu Undangan",

        buttonText: "Buka Undangan",

        position: {
            x: 50,
            y: 87,
            width: 90,
        },
    },

    /* =====================================
       BACKGROUND MUSIC
    ===================================== */

    music: {
        enabled: true,

        src:
            "/assets/audio/urang-minang-baralek-gadang.mp3",

        title:
            "Urang Minang Baralek Gadang - Randy Chow feat. Yeyen Zymra",

        volume: 0.7,

        // Mulai dari 00:39.
        startAt: 39,

        loop: true,
    },

    /* =====================================
       WEDDING EVENTS
    ===================================== */

    event: {
        akad: {
            date: "Jumat, 8 Januari 2027",

            time: "20.00 WIB - Selesai",

            venue,

            address,

            mapsUrl,
        },

        reception: {
            date: "Sabtu, 9 Januari 2027",

            time: "10.00 - 16.00 WIB",

            venue,

            address,

            mapsUrl,
        },
    },

    /* =====================================
       DYNAMIC SECTIONS
    ===================================== */

    sections: [
        {
            id: "home",

            label: "Home",

            type: "video",

            video: "/assets/videos/IMG_02.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "quote",

            label: "Wedding Quote",

            type: "video",

            video: "/assets/videos/IMG_03.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "couple",

            label: "The Groom",

            type: "video",

            video: "/assets/videos/IMG_04.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "bride",

            label: "The Bride",

            type: "video",

            video: "/assets/videos/IMG_05.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "event",

            label: "Save the Date",

            type: "video",

            video: "/assets/videos/IMG_06.mp4",

            aspectRatio: 9 / 16,

            overlay: "countdown",

            overlayPosition: {
                x: 50,
                y: 88,
                width: 65,
            },
        },

        {
            id: "location",

            label: "Lokasi Akad & Resepsi",

            type: "video",

            video: "/assets/videos/IMG_07.mp4",

            aspectRatio: 9 / 16,

            overlay: "maps",

            mapsUrl,

            mapsButtonText: "Lihat Lokasi",

            overlayPosition: {
                x: 50,
                y: 81,
                width: 48,
            },
        },

        /* =====================================
           KELUARGA BESAR & TURUT MENGUNDANG
        ===================================== */

        {
            id: "family",

            label: "Keluarga Besar",

            type: "video",

            video: "/assets/videos/IMG_08.mp4",

            aspectRatio: 9 / 16,
        },

        /* =====================================
           LIVE STREAMING
        ===================================== */

        {
            id: "streaming",

            label: "Live Streaming",

            type: "streaming",

            background,
        },

        /* =====================================
           WEDDING GIFT
        ===================================== */

        {
            id: "gift",

            label: "Wedding Gift",

            type: "gift",

            background,
        },

        /* =====================================
           RSVP & WISHES
        ===================================== */

        {
            id: "rsvp",

            label: "RSVP & Wishes",

            type: "rsvp",

            background,
        },

        /* =====================================
           CLOSING VIDEO
        ===================================== */

        {
            id: "closing",

            label: "Closing",

            type: "video",

            video: "/assets/videos/IMG_09.mp4",

            aspectRatio: 9 / 16,
        },
    ] as Section[],

    /* =====================================
       PHOTO GALLERY

       Disabled untuk client ini.
    ===================================== */

    gallery: [] as string[],

    /* =====================================
       LIVE STREAMING CONFIGURATION
    ===================================== */

    streaming: {
        enabled: true,

        title: "Live Streaming",

        description:
            "Bagi Bapak/Ibu/Saudara/i yang belum dapat hadir secara langsung, kami mengundang Anda untuk menyaksikan prosesi pernikahan kami melalui siaran langsung berikut.",

        platform: "YouTube Live",

        url:
            "https://youtube.com/live/7apa2kgZU-Q?feature=share",

        buttonText: "Tonton Live Streaming",
    },

    /* =====================================
       BOTTOM NAVIGATION
    ===================================== */

    navigation: {
        enabled: true,

        items: [
            {
                id: "home",

                label: "Home",

                icon: "home",
            },

            {
                id: "couple",

                label: "Couple",

                icon: "couple",
            },

            {
                id: "event",

                label: "Event",

                icon: "event",
            },

            {
                id: "location",

                label: "Map",

                icon: "location",
            },

            {
                id: "streaming",

                label: "Live",

                icon: "streaming",
            },

            {
                id: "gift",

                label: "Gift",

                icon: "gift",
            },

            {
                id: "rsvp",

                label: "RSVP",

                icon: "rsvp",
            },
        ] as NavigationItem[],

        aliases: {
            quote: "home",

            bride: "couple",

            family: "location",

            closing: "rsvp",
        } as Record<string, string>,
    },

    /* =====================================
       BANK ACCOUNT
    ===================================== */

    accounts: [
        {
            bank: "BNI",

            number: "2008918961",

            name: "Tarisa Putri Kania",
        },
    ] as BankAccount[],

    /* =====================================
       WEDDING GIFT
    ===================================== */

    gift: {
        title: "Wedding Gift",

        description:
            "Doa restu Anda merupakan hadiah terindah bagi kami. Namun, apabila Anda ingin memberikan tanda kasih, dapat melalui rekening berikut:",

        address:
            "Toko Mas Haji Buyung, Jl Prof M Yamin No. 3 RT.13/RW.6. Kel Pasar Atas, Bangko, Merangin, Jambi 37311",

        recipient: "",

        showAddress: true,

        defaultExpanded: false,
    },

    /* =====================================
       RSVP & GOOGLE SPREADSHEET
    ===================================== */

    rsvp: {
        enabled: true,

        apiUrl:
            "https://script.google.com/macros/s/AKfycbwRSb95OlRLNEpdoCPaX8jCAwRlbFpJo_rGJZTFgmXq9uQMAHIO4MREb1-Si6XVMdWm/exec",

        title:
            "Konfirmasi Kehadiran dan Ucapan Doa",

        wishesTitle: "Ucapan Tamu",

        maxGuests: 5,

        submitText: "Kirim",
    },
};