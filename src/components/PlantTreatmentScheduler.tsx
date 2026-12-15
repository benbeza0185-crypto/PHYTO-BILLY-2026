"use client";

import { useEffect, useState } from "react";

type TreatmentOption = {
  name: string;
  type: "Biological" | "Chemical";
};

type TreatmentPlan = {
  id: number;
  plant: string;
  disease: string;
  medicine: string;
  medicineType: string;
  nextDate: string;
  intervalDays: number;
  remainingApplications: number;
  completed: boolean;
};

const STORAGE_KEY = "phyto-net-treatment-plans";
const SENT_KEY = "phyto-net-treatment-notifications";

function today() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(dateString: string, days: number) {
  const date = new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function PlantTreatmentScheduler({
  plantName,
  diseaseName,
  treatmentOptions,
}: {
  plantName: string;
  diseaseName: string;
  treatmentOptions: TreatmentOption[];
}) {
  const [plans, setPlans] = useState<TreatmentPlan[]>([]);
  const [medicine, setMedicine] = useState("");
  const [firstDate, setFirstDate] = useState("");
  const [interval, setInterval] = useState("7");
  const [applications, setApplications] = useState("1");
  const [permission, setPermission] = useState("default");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setPlans(JSON.parse(saved));
    } catch {
      setPlans([]);
    }

    if ("Notification" in window) {
      setPermission(Notification.permission);
    } else {
      setPermission("unsupported");
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
  }, [plans, ready]);

  useEffect(() => {
    if (!ready || permission !== "granted") return;

    let sent: string[] = [];

    try {
      sent = JSON.parse(localStorage.getItem(SENT_KEY) || "[]");
    } catch {
      sent = [];
    }

    plans
      .filter(
        (plan) =>
          !plan.completed &&
          plan.nextDate <= today() &&
          !sent.includes(`${plan.id}-${plan.nextDate}`)
      )
      .forEach((plan) => {
        new Notification("PHYTO-NET Treatment Reminder", {
          body: `${plan.plant}: ${plan.medicine} is scheduled for today.`,
        });

        sent.push(`${plan.id}-${plan.nextDate}`);
      });

    localStorage.setItem(SENT_KEY, JSON.stringify(sent));
  }, [plans, ready, permission]);

  async function enableNotifications() {
    if (!("Notification" in window)) {
      setPermission("unsupported");
      return;
    }

    const result = await Notification.requestPermission();
    setPermission(result);
  }

  function createPlan() {
    const selected = treatmentOptions.find(
      (option) => option.name === medicine
    );

    const intervalDays = Number(interval);
    const totalApplications = Number(applications);

    if (
      !selected ||
      !firstDate ||
      firstDate < today() ||
      !Number.isInteger(intervalDays) ||
      intervalDays < 0 ||
      !Number.isInteger(totalApplications) ||
      totalApplications < 1 ||
      totalApplications > 20
    ) {
      return;
    }

    const plan: TreatmentPlan = {
      id: Date.now(),
      plant: plantName,
      disease: diseaseName,
      medicine: selected.name,
      medicineType: selected.type,
      nextDate: firstDate,
      intervalDays,
      remainingApplications: totalApplications,
      completed: false,
    };

    setPlans((previous) => [...previous, plan]);
    setMedicine("");
    setFirstDate("");
    setApplications("1");
  }

  function confirmApplication(id: number) {
    setPlans((previous) =>
      previous.map((plan) => {
        if (plan.id !== id || plan.completed) return plan;

        if (plan.remainingApplications <= 1) {
          return {
            ...plan,
            remainingApplications: 0,
            completed: true,
          };
        }

        return {
          ...plan,
          remainingApplications: plan.remainingApplications - 1,
          nextDate: addDays(plan.nextDate, plan.intervalDays),
        };
      })
    );
  }

  const activePlans = plans.filter((plan) => !plan.completed);
  const completedPlans = plans.filter((plan) => plan.completed);

  return (
    <section className="mt-7 rounded-2xl border border-[#e4dce8] bg-white p-5 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-700">
        PLANT MEDICINE MANAGEMENT
      </p>

      <h3 className="mt-2 text-xl font-semibold text-[#251b30]">
        Treatment and application schedule
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#716879]">
        Plant: {plantName} · Condition: {diseaseName}
      </p>

      <div className="mt-5 rounded-xl bg-[#f5f1e9] p-4">
        <p className="font-semibold text-[#493457]">
          Treatment recommendations
        </p>

        {treatmentOptions.length === 0 ? (
          <p className="mt-2 text-sm leading-6 text-[#716879]">
            No treatment options were returned for this assessment.
            Confirm the condition with an agricultural specialist before
            creating a treatment plan.
          </p>
        ) : (
          <>
            <label className="mt-4 block text-sm font-medium text-[#493457]">
              Select a suggested treatment
            </label>

            <select
              value={medicine}
              onChange={(event) => setMedicine(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#d9cedf] bg-white px-4 py-3 text-sm text-[#251b30]"
            >
              <option value="">Choose a treatment</option>
              {treatmentOptions.map((option, index) => (
                <option key={`${option.type}-${index}`} value={option.name}>
                  {option.type}: {option.name}
                </option>
              ))}
            </select>
          </>
        )}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-[#493457]">
            First application date
          </label>
          <input
            type="date"
            min={today()}
            value={firstDate}
            onChange={(event) => setFirstDate(event.target.value)}
            className="mt-2 w-full rounded-xl border border-[#d9cedf] px-4 py-3 text-sm text-[#251b30]"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-[#493457]">
            Days between applications
          </label>
          <input
            type="number"
            min="0"
            max="365"
            value={interval}
            onChange={(event) => setInterval(event.target.value)}
            className="mt-2 w-full rounded-xl border border-[#d9cedf] px-4 py-3 text-sm text-[#251b30]"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-[#493457]">
            Total planned applications
          </label>
          <input
            type="number"
            min="1"
            max="20"
            value={applications}
            onChange={(event) => setApplications(event.target.value)}
            className="mt-2 w-full rounded-xl border border-[#d9cedf] px-4 py-3 text-sm text-[#251b30]"
          />
        </div>
      </div>

      <p className="mt-3 text-xs leading-6 text-[#716879]">
        Enter the interval and number of applications from the verified
        product label or agricultural specialist. Do not guess these values.
        Confirm suitability and precautions before using any treatment.
      </p>

      <button
        type="button"
        disabled={
          !medicine ||
          !firstDate ||
          firstDate < today() ||
          Number(interval) < 0 ||
          Number(applications) < 1 ||
          Number(applications) > 20
        }
        onClick={createPlan}
        className="mt-5 w-full rounded-full bg-[#2a1c37] px-5 py-4 text-sm font-semibold text-white disabled:opacity-40"
      >
        Create treatment schedule
      </button>

      <div className="mt-6 rounded-xl bg-[#f5f1e9] p-4">
        <p className="font-semibold text-[#493457]">
          Treatment notifications
        </p>

        <p className="mt-2 text-sm text-[#716879]">
          {permission === "granted"
            ? "Browser notifications are enabled."
            : permission === "denied"
              ? "Notifications are blocked in browser settings."
              : permission === "unsupported"
                ? "This browser does not support notifications."
                : "Enable notifications to receive reminders when treatment is due."}
        </p>

        {permission === "default" && (
          <button
            type="button"
            onClick={enableNotifications}
            className="mt-3 rounded-full bg-[#493457] px-5 py-3 text-sm font-semibold text-white"
          >
            Enable treatment notifications
          </button>
        )}
      </div>

      <div className="mt-7">
        <h4 className="font-semibold text-[#251b30]">
          Active treatment plans
        </h4>

        {activePlans.length === 0 && (
          <p className="mt-3 text-sm text-[#716879]">
            No active treatment plans yet.
          </p>
        )}

        <div className="mt-3 space-y-3">
          {activePlans.map((plan) => (
            <article
              key={plan.id}
              className="rounded-xl border border-[#e4dce8] p-4"
            >
              <p className="font-semibold text-[#493457]">
                {plan.medicine}
              </p>
              <p className="mt-1 text-xs text-[#716879]">
                {plan.medicineType} · {plan.disease}
              </p>
              <p className="mt-3 text-sm text-[#251b30]">
                Next application: <strong>{plan.nextDate}</strong>
              </p>
              <p className="mt-1 text-sm text-[#716879]">
                Applications remaining: {plan.remainingApplications}
              </p>

              <button
                type="button"
                onClick={() => confirmApplication(plan.id)}
                className="mt-4 rounded-full bg-[#493457] px-5 py-3 text-sm font-semibold text-white"
              >
                Confirm application completed
              </button>
            </article>
          ))}
        </div>
      </div>

      {completedPlans.length > 0 && (
        <div className="mt-6">
          <h4 className="font-semibold text-[#251b30]">
            Completed treatment plans
          </h4>
          {completedPlans.map((plan) => (
            <p key={plan.id} className="mt-2 text-sm text-[#716879]">
              {plan.plant}: {plan.medicine} — completed.
            </p>
          ))}
        </div>
      )}

      <p className="mt-5 text-xs leading-6 text-[#716879]">
        Plans are saved in this browser. Due notifications are checked when
        PHYTO-NET is open or revisited. They are not guaranteed when the
        browser is closed.
      </p>
    </section>
  );
}
