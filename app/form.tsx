"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { schema, Fields } from "./schema";
import { services } from "./data";
import Link from "next/link";
export default function Form({ demo }: { demo: boolean }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Fields>({ resolver: zodResolver(schema) });
  const [status, set] = useState("");
  async function submit(data: Fields) {
    set("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.status === 429)
        return set("Too many requests. Try again in ten minutes.");
      if (!response.ok) throw Error();
      set(
        (await response.json()).demo
          ? "Demo complete. Nothing was sent to ALNTRA."
          : "Thank you. Your enquiry has been sent.",
      );
      reset();
    } catch {
      set("Unable to submit. Please try again or contact us by email.");
    }
  }
  return (
    <form noValidate onSubmit={handleSubmit(submit)}>
      {demo && <p>Demo mode. No enquiry will be sent to ALNTRA.</p>}
      <input hidden tabIndex={-1} autoComplete="off" {...register("website")} />
      {(
        [
          "name",
          "company",
          "email",
          "phone",
          "service",
          "requirements",
          "privacy",
        ] as const
      ).map((key, i) => {
        const attr = {
          ...register(key),
          "aria-invalid": !!errors[key],
          "aria-describedby": key + "Error",
        };
        return (
          <label key={key}>
            {key === "privacy" ? (
              <>
                <input type="checkbox" {...attr} /> I acknowledge the{" "}
                <Link
                  className="underline !inline"
                  href="/privacy-policy"
                  target="_blank"
                >
                  privacy policy
                </Link>
                .
              </>
            ) : (
              <>
                {
                  [
                    "Full name",
                    "Company name",
                    "Work email",
                    "Phone number (optional)",
                    "Service of interest",
                    "Project requirements",
                  ][i]
                }
                {key === "service" ? (
                  <select {...attr}>
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.url}>{s.name}</option>
                    ))}
                  </select>
                ) : key === "requirements" ? (
                  <textarea rows={5} {...attr} />
                ) : (
                  <input
                    type={
                      key === "email"
                        ? "email"
                        : key === "phone"
                          ? "tel"
                          : "text"
                    }
                    {...attr}
                  />
                )}
              </>
            )}
            <small id={key + "Error"} role="alert">
              {errors[key]?.message}
            </small>
          </label>
        );
      })}
      <button className="btn" disabled={isSubmitting}>
        {isSubmitting ? "Checking…" : "Request a Consultation"}
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
