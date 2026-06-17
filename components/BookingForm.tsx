"use client";

import { Check } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import {
  calculateEstimate,
  formatPrice,
  petBreedOptions,
  petTypeOptions,
  serviceOptions,
  timeOptions,
  weightOptions,
  type BookingRequest,
  type BookingResponse
} from "@/lib/booking";

type FormState = BookingRequest;

const initialFormState: FormState = {
  petName: "",
  phone: "",
  petType: "dog",
  petBreed: "",
  weight: "small",
  service: "puppy",
  date: "",
  time: "10:00-12:00",
  contact: "",
  note: ""
};

function todayISO() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

export function BookingForm() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [minDate] = useState(todayISO);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const estimate = useMemo(
    () =>
      calculateEstimate({
        petType: form.petType,
        weight: form.weight,
        service: form.service
      }),
    [form.petType, form.service, form.weight]
  );

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function updatePetType(value: FormState["petType"]) {
    setForm((current) => ({ ...current, petType: value, petBreed: "" }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });
      const data = (await response.json()) as BookingResponse;

      if (!response.ok || !data.ok) {
        setMessage(!data.ok ? data.error : "提交失败，请稍后再试。");
        return;
      }

      setMessage(data.message);
      setForm(initialFormState);
    } catch {
      setMessage("提交失败，请稍后再试或直接拨打门店电话。");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="rounded-lg border border-[#e7d9ca] bg-white p-6 shadow-[0_18px_50px_rgba(55,44,34,0.12)]"
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label className="text-sm font-black text-[#374541]" htmlFor="petName">
            宠物名字
          </label>
          <input
            className="min-h-11 rounded-lg border border-[#d9cbbc] bg-[#fffdf9] px-3 py-2.5 text-[#26302f] outline-none focus:border-[#2d8c7e] focus:shadow-[0_0_0_3px_rgba(45,140,126,0.14)]"
            id="petName"
            name="petName"
            autoComplete="off"
            placeholder="例如：奶盖"
            value={form.petName}
            onChange={(event) => updateField("petName", event.target.value)}
          />
        </div>

        <div className="grid gap-1.5">
          <label className="text-sm font-black text-[#374541]" htmlFor="phone">
            联系电话
          </label>
          <input
            className="min-h-11 rounded-lg border border-[#d9cbbc] bg-[#fffdf9] px-3 py-2.5 text-[#26302f] outline-none focus:border-[#2d8c7e] focus:shadow-[0_0_0_3px_rgba(45,140,126,0.14)]"
            id="phone"
            name="phone"
            inputMode="tel"
            autoComplete="tel"
            placeholder="用于确认时段"
            required
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
          />
        </div>

        <div className="grid gap-1.5">
          <label className="text-sm font-black text-[#374541]" htmlFor="petType">
            宠物类型
          </label>
          <select
            className="min-h-11 rounded-lg border border-[#d9cbbc] bg-[#fffdf9] px-3 py-2.5 text-[#26302f] outline-none focus:border-[#2d8c7e] focus:shadow-[0_0_0_3px_rgba(45,140,126,0.14)]"
            id="petType"
            name="petType"
            value={form.petType}
            onChange={(event) =>
              updatePetType(event.target.value as FormState["petType"])
            }
          >
            {petTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-1.5">
          <label className="text-sm font-black text-[#374541]" htmlFor="petBreed">
            宠物品种
          </label>
          <input
            className="min-h-11 rounded-lg border border-[#d9cbbc] bg-[#fffdf9] px-3 py-2.5 text-[#26302f] outline-none focus:border-[#2d8c7e] focus:shadow-[0_0_0_3px_rgba(45,140,126,0.14)]"
            id="petBreed"
            name="petBreed"
            list="petBreedOptions"
            autoComplete="off"
            placeholder={form.petType === "dog" ? "例如：比熊" : "例如：布偶"}
            value={form.petBreed}
            onChange={(event) => updateField("petBreed", event.target.value)}
          />
          <datalist id="petBreedOptions">
            {petBreedOptions[form.petType].map((breed) => (
              <option key={breed} value={breed} />
            ))}
          </datalist>
        </div>

        <div className="grid gap-1.5">
          <label className="text-sm font-black text-[#374541]" htmlFor="weight">
            体重范围
          </label>
          <select
            className="min-h-11 rounded-lg border border-[#d9cbbc] bg-[#fffdf9] px-3 py-2.5 text-[#26302f] outline-none focus:border-[#2d8c7e] focus:shadow-[0_0_0_3px_rgba(45,140,126,0.14)]"
            id="weight"
            name="weight"
            value={form.weight}
            onChange={(event) =>
              updateField("weight", event.target.value as FormState["weight"])
            }
          >
            {weightOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-1.5">
          <label className="text-sm font-black text-[#374541]" htmlFor="service">
            服务项目
          </label>
          <select
            className="min-h-11 rounded-lg border border-[#d9cbbc] bg-[#fffdf9] px-3 py-2.5 text-[#26302f] outline-none focus:border-[#2d8c7e] focus:shadow-[0_0_0_3px_rgba(45,140,126,0.14)]"
            id="service"
            name="service"
            value={form.service}
            onChange={(event) =>
              updateField("service", event.target.value as FormState["service"])
            }
          >
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-1.5">
          <label className="text-sm font-black text-[#374541]" htmlFor="date">
            希望日期
          </label>
          <input
            className="min-h-11 rounded-lg border border-[#d9cbbc] bg-[#fffdf9] px-3 py-2.5 text-[#26302f] outline-none focus:border-[#2d8c7e] focus:shadow-[0_0_0_3px_rgba(45,140,126,0.14)]"
            id="date"
            name="date"
            type="date"
            min={minDate}
            required
            value={form.date}
            onChange={(event) => updateField("date", event.target.value)}
          />
        </div>

        <div className="grid gap-1.5">
          <label className="text-sm font-black text-[#374541]" htmlFor="time">
            希望时段
          </label>
          <select
            className="min-h-11 rounded-lg border border-[#d9cbbc] bg-[#fffdf9] px-3 py-2.5 text-[#26302f] outline-none focus:border-[#2d8c7e] focus:shadow-[0_0_0_3px_rgba(45,140,126,0.14)]"
            id="time"
            name="time"
            value={form.time}
            onChange={(event) =>
              updateField("time", event.target.value as FormState["time"])
            }
          >
            {timeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-1.5">
          <label className="text-sm font-black text-[#374541]" htmlFor="contact">
            称呼
          </label>
          <input
            className="min-h-11 rounded-lg border border-[#d9cbbc] bg-[#fffdf9] px-3 py-2.5 text-[#26302f] outline-none focus:border-[#2d8c7e] focus:shadow-[0_0_0_3px_rgba(45,140,126,0.14)]"
            id="contact"
            name="contact"
            autoComplete="name"
            placeholder="例如：陈女士"
            value={form.contact}
            onChange={(event) => updateField("contact", event.target.value)}
          />
        </div>

        <div className="grid gap-1.5 sm:col-span-2">
          <label className="text-sm font-black text-[#374541]" htmlFor="note">
            宠物状态
          </label>
          <textarea
            className="min-h-24 resize-y rounded-lg border border-[#d9cbbc] bg-[#fffdf9] px-3 py-2.5 text-[#26302f] outline-none focus:border-[#2d8c7e] focus:shadow-[0_0_0_3px_rgba(45,140,126,0.14)]"
            id="note"
            name="note"
            placeholder="例如：怕吹风、耳朵敏感、最近掉毛多"
            value={form.note}
            onChange={(event) => updateField("note", event.target.value)}
          />
        </div>
      </div>

      <div className="my-4 grid gap-2 rounded-lg bg-[#f2fbf8] px-4 py-3.5 font-black text-[#1d6f64] sm:flex sm:items-center sm:justify-between sm:gap-4">
        <span>当前预估</span>
        <b className="text-[26px] leading-tight whitespace-nowrap">
          {formatPrice(estimate)} 起
        </b>
      </div>

      <button
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#eb826e] px-4 py-3 font-black text-white shadow-[0_14px_30px_rgba(235,130,110,0.26)] outline-none transition hover:-translate-y-px hover:bg-[#db705e] focus-visible:-translate-y-px focus-visible:bg-[#db705e] disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
        type="submit"
        disabled={isSubmitting}
      >
        <Check size={18} strokeWidth={2.2} aria-hidden="true" />
        {isSubmitting ? "提交中" : "提交预约意向"}
      </button>

      <p
        className="mt-3.5 min-h-6 font-extrabold text-[#2d8c7e]"
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}
