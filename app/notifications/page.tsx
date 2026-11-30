"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import { ChevronLeft, Megaphone, FileText } from "lucide-react";

import {
    INITIAL_NOTIFICATIONS,
    NOTIFICATION_GROUPS,
    type NotificationItem,
} from "@/data/notificationsMock";
import "./notifications.css";

const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
});

const notoSansThai = Noto_Sans_Thai({
    subsets: ["thai"],
    weight: ["400", "500", "600", "700", "800"],
});

export default function NotificationsPage() {
    const router = useRouter();
    const [items, setItems] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

    const handleMarkAsRead = (id: string) => {
        setItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
        );
    };

    return (
        <div className={`${inter.className} ${notoSansThai.className} notif-page`}>
            <div aria-hidden="true" className="notif-glow" />
            <img
                src="/images/architectural-linework.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="notif-linework"
            />

            <div className="notif-shell">
                <header className="notif-header">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        aria-label="Go back"
                        className="notif-back-btn"
                    >
                        <ChevronLeft size={22} />
                    </button>

                    <h1 className="notif-heading">Notifications</h1>
                </header>

                <div className="notif-groups">
                    {NOTIFICATION_GROUPS.map((group) => {
                        const groupItems = items.filter((item) => item.group === group);
                        if (groupItems.length === 0) return null;

                        return (
                            <section key={group}>
                                <h2 className="notif-group-title">{group}</h2>

                                <div className="notif-list">
                                    {groupItems.map((item) => (
                                        <div
                                            key={item.id}
                                            onClick={() => handleMarkAsRead(item.id)}
                                            role="button"
                                            tabIndex={0}
                                            className="notif-card"
                                        >
                                            {item.unread && <span className="notif-unread-dot" />}

                                            <div className="notif-thumb">
                                                {item.type === "event" && item.image ? (
                                                    <img
                                                        src={item.image}
                                                        alt={item.title}
                                                        className="notif-thumb-img"
                                                    />
                                                ) : item.type === "announcement" ? (
                                                    <Megaphone size={22} color="#FFFFFF" />
                                                ) : (
                                                    <FileText size={22} color="#FFFFFF" />
                                                )}
                                            </div>

                                            <div
                                                className={`notif-content ${item.unread ? "has-dot" : ""}`}
                                            >
                                                <div className="notif-title">{item.title}</div>
                                                <p className="notif-desc">{item.description}</p>
                                                <div className="notif-meta">{item.meta}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}