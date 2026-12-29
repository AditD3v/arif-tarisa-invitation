import {
    MailOpen,
    Heart,
    CalendarDays,
    MapPin,
    Images,
    Play,
    Gift,
    MessageCircle,
    type LucideIcon,
} from "lucide-react";

import type {
    NavigationItem,
    NavigationIcon,
} from "../config";

/* =====================================
   NAVIGATION ICONS
===================================== */

const navigationIcons: Record<
    NavigationIcon,
    LucideIcon
> = {
    home: MailOpen,

    couple: Heart,

    event: CalendarDays,

    location: MapPin,

    gallery: Images,

    streaming: Play,

    gift: Gift,

    rsvp: MessageCircle,
};

/* =====================================
   TYPES
===================================== */

type BottomNavigationProps = {
    items: NavigationItem[];

    active: string;

    onNavigate: (id: string) => void;
};

/* =====================================
   BOTTOM NAVIGATION COMPONENT
===================================== */

export default function BottomNavigation({
    items,
    active,
    onNavigate,
}: BottomNavigationProps) {

    if (items.length === 0) {
        return null;
    }

    return (
        <nav
            className="bottom-nav"
            aria-label="Navigasi undangan"
        >
            {items.map((item) => {

                /* =====================================
                   GET ICON WITH FALLBACK
                ===================================== */

                const Icon =
                    navigationIcons[item.icon] ??
                    MailOpen;

                const isActive =
                    active === item.id;

                return (
                    <button
                        key={item.id}
                        type="button"
                        className={
                            `nav-item ${isActive
                                ? "nav-active"
                                : ""
                            }`
                        }
                        aria-current={
                            isActive
                                ? "location"
                                : undefined
                        }
                        aria-label={item.label}
                        onClick={() => {
                            onNavigate(item.id);
                        }}
                    >
                        {/* NAVIGATION ICON */}

                        <span className="nav-icon">
                            <Icon
                                size={18}
                                strokeWidth={1.6}
                            />
                        </span>

                        {/* NAVIGATION LABEL */}

                        <span className="nav-label">
                            {item.label}
                        </span>
                    </button>
                );
            })}
        </nav>
    );
}