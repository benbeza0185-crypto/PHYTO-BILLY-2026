"use client";

import { useEffect, useState } from "react";

type Reminder = {
  id: number;
  plant: string;
  date: string;
  note: string;
};

const STORAGE_KEY = "phyto-net-follow-up-reminders";
const SENT_KEY = "phyto-net-notified-reminders";

function getToday() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function PlantFollowUpReminder() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [plant, setPlant] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);
  const [permission, setPermission] = useState("default");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setReminders(JSON.parse(saved));
    } catch {
      setReminders([]);
    }

    if ("Notification" in window) {
      setPermission(Notification.permission);
    } else {
      setPermission("unsupported");
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders));
    }
  }, [reminders, ready]);

  useEffect(() => {
    if (!ready || permission !== "granted") return;

    let sent: number[] = [];

    try {
      sent = JSON.parse(localStorage.getItem(SENT_KEY) || "[]");
    } catch {
      sent = [];
    }

    const due = reminders.filter(
      (item) => item.date <= getToday() && !sent.includes(item.id)
    );

    if (due.length === 0) return;

    for (const item of due) {
      new Notification("PHYTO-NET Plant Checkup", {
        body: `${item.plant}: ${item.note || "Time to review plant health."}`,
      });
      sent.push(item.id);
    }

    localStorage.setItem(SENT_KEY, JSON.stringify(sent));
  }, [reminders, ready, permission]);

  async function enableNotifications() {
    if (!("Notification" in window)) {
      setPermission("unsupported");
      return;
    }

    const result = await Notification.requestPermission();
    setPermission(result);
  }

  function saveReminder() {
    if (!plant.trim() || !date || date < getToday()) return;

    setReminders((previous) =>
      [...previous, {
        id: Date.now(),
        plant: plant.trim(),
        date,
        note: note.trim(),
      }].sort((a, b) => a.date.localeCompare(b.date))
    );

    setPlant("");
    setDate("");
    setNote("");
  }

  const dueReminders = reminders.filter(
    (item) => item.date <= getToday()
  );

  return (
    <section className="rounded-3xl border border-[#e4dce8] bg-white p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b704f]">
        PLANT HEALTH FOLLOW-UP
      </p>

      <h3 className="mt-3 text-xl font-semibold text-[#251b30]">
        Schedule your next plant checkup
      </h3>

      <p className="mt-3 text-sm leading-7 text-[#716879]">
        Save checkup dates and enable browser alerts for reminders that become due.
      </p>

      <div className="mt-5 rounded-2xl bg-[#f5f1e9] p-5">
        <h4 className="font-semibold text-[#493457]">
          Browser notifications
        </h4>

        <p className="mt-2 text-sm text-[#716879]">
          {permission === "granted"
            ? "Notifications are enabled."
            : permission === "denied"
              ? "Notifications are blocked in your browser settings."
              : permission === "unsupported"
                ? "This browser does not support notifications."
                : "Enable notifications to receive alerts when due checkups are detected."}
        </p>

        {permission === "default" && (
          <button
            type="button"
            onClick={enableNotifications}
            className="mt-4 rounded-full bg-[#2a1c37] px-5 py-3 text-sm font-semibold text-white"
          >
            Enable notifications
          </button>
        )}
      </div>

      {dueReminders.length > 0 && (
        <div className="mt-5 rounded-2xl bg-[#f5f1e9] p-5">
          <h4 className="font-semibold text-[#493457]">Checkups due</h4>
          {dueReminders.map((item) => (
            <p key={item.id} className="mt-2 text-sm text-[#716879]">
              {item.plant}: {item.note || "Review plant health."}
            </p>
          ))}
        </div>
      )}

      <div className="mt-6 grid gap-4">
        <input
          value={plant}
          onChange={(event) => setPlant(event.target.value)}
          placeholder="Plant name"
          className="w-full rounded-xl border border-[#d9cedf] px-4 py-3 text-sm text-[#251b30]"
        />

        <input
          type="date"
          min={getToday()}
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="w-full rounded-xl border border-[#d9cedf] px-4 py-3 text-sm text-[#251b30]"
        />

        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="What should you check next time? (Optional)"
          rows={2}
          className="w-full rounded-xl border border-[#d9cedf] px-4 py-3 text-sm text-[#251b30]"
        />

        <button
          type="button"
          onClick={saveReminder}
          disabled={!plant.trim() || !date || date < getToday()}
          className="rounded-full bg-[#2a1c37] px-6 py-4 text-sm font-semibold text-white disabled:opacity-40"
        >
          Save follow-up reminder
        </button>
      </div>

      {reminders.length > 0 && (
        <div className="mt-7">
          <h4 className="font-semibold text-[#251b30]">Saved checkups</h4>

          <div className="mt-4 space-y-3">
            {reminders.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f5f1f7] p-4"
              >
                <div>
                  <p className="font-medium text-[#493457]">{item.plant}</p>
                  <p className="mt-1 text-xs text-[#716879]">
                    {item.date}{item.note ? ` · ${item.note}` : ""}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setReminders((previous) =>
                      previous.filter((entry) => entry.id !== item.id)
                    );
                  }}
                  className="text-sm font-semibold text-[#72578a]"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="mt-5 text-xs leading-6 text-[#716879]">
        Reminders are stored in this browser. Alerts are checked when PHYTO-NET
        is open or revisited; they are not guaranteed while the browser is closed.
      </p>
    </section>
  );
}
