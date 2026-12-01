"use client";

import {
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
  startTransition,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import Link from "next/link";

import { type ContactState, submitContact } from "@/app/actions/contact";
import { buttonVariants } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";
import {
  CONTACT_BUDGETS,
  CONTACT_LIMITS,
  type ContactField,
  type ContactFieldErrors,
  contactSchema,
  toFieldErrors,
} from "@/lib/validations/contact";

import { Icon } from "./icons";

type FormText = Dictionary["contact"]["form"];

type Values = {
  name: string;
  email: string;
  whatsapp: string;
  service: string;
  budget: string;
  message: string;
  consent: boolean;
};

const EMPTY: Values = {
  name: "",
  email: "",
  whatsapp: "",
  service: "",
  budget: "",
  message: "",
  consent: false,
};

const INITIAL_STATE: ContactState = { status: "idle" };

const inputClass =
  "bg-background/60 border-line placeholder:text-foreground/35 focus:border-brand/60 focus:ring-brand/15 w-full rounded-lg border px-3.5 text-sm transition-[border-color,box-shadow] outline-none focus:ring-4 aria-invalid:border-red-500/60 aria-invalid:focus:ring-red-500/15";

export function ContactForm({
  t,
  locale,
  services,
  privacyHref,
}: {
  t: FormText;
  locale: string;
  services: { value: string; label: string }[];
  privacyHref: string;
}) {
  const [state, dispatch, pending] = useActionState(submitContact, INITIAL_STATE);
  const [values, setValues] = useState<Values>(EMPTY);
  const [clientErrors, setClientErrors] = useState<ContactFieldErrors>({});
  // State sukses yang sudah ditutup lewat "Kirim pesan lain".
  const [dismissed, setDismissed] = useState<ContactState | null>(null);
  const startedAtRef = useRef(0);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const formId = useId();

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const showSuccess = state.status === "success" && state !== dismissed;

  const serverErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const errors = { ...serverErrors, ...clientErrors };

  function errorText(field: ContactField) {
    const code = errors[field];
    if (!code) return undefined;
    const limits = CONTACT_LIMITS[field as keyof typeof CONTACT_LIMITS];
    return t.errors[code]
      .replace("{min}", String(limits?.min ?? ""))
      .replace("{max}", String(limits?.max ?? ""));
  }

  function onChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value, type } = event.target;
    const next =
      type === "checkbox" ? (event.target as HTMLInputElement).checked : (value as string);
    setValues((current) => ({ ...current, [name]: next }));
    // Hapus error field ini begitu pengguna memperbaikinya.
    if (clientErrors[name as ContactField]) {
      setClientErrors((current) => ({ ...current, [name]: undefined }));
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors = toFieldErrors(parsed.error);
      setClientErrors(fieldErrors);
      document.getElementById(`${formId}-${Object.keys(fieldErrors)[0]}`)?.focus();
      return;
    }
    setClientErrors({});
    startTransition(() =>
      dispatch({
        ...values,
        website: honeypotRef.current?.value ?? "",
        startedAt: startedAtRef.current,
        locale,
      }),
    );
  }

  if (showSuccess) {
    return (
      <div role="status" className="animate-enter flex flex-col items-center py-10 text-center">
        <span className="flex size-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <Icon name="check" className="size-7" />
        </span>
        <h3 className="mt-5 text-xl font-semibold">{t.successTitle}</h3>
        <p className="text-foreground/60 mt-2 max-w-sm text-sm">{t.successMessage}</p>
        <button
          type="button"
          onClick={() => {
            setDismissed(state);
            setValues(EMPTY);
            startedAtRef.current = Date.now();
          }}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-6")}
        >
          {t.sendAnother}
        </button>
      </div>
    );
  }

  const fieldProps = (field: ContactField) => ({
    id: `${formId}-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${formId}-${field}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {state.status === "error" && state.error !== "invalid" && (
        <p
          role="alert"
          className="animate-enter rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-700 dark:text-red-300"
        >
          {t.status[state.error]}
        </p>
      )}

      {/* Jebakan bot: disembunyikan dari pengguna & pembaca layar */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website
          <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={t.name}
          htmlFor={`${formId}-name`}
          error={errorText("name")}
          errorId={`${formId}-name-error`}
        >
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            maxLength={CONTACT_LIMITS.name.max}
            placeholder={t.namePlaceholder}
            value={values.name}
            onChange={onChange}
            className={cn(inputClass, "h-11")}
          />
        </Field>
        <Field
          label={t.email}
          htmlFor={`${formId}-email`}
          error={errorText("email")}
          errorId={`${formId}-email-error`}
        >
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            value={values.email}
            onChange={onChange}
            className={cn(inputClass, "h-11")}
          />
        </Field>
        <Field
          label={t.whatsapp}
          hint={t.optional}
          htmlFor={`${formId}-whatsapp`}
          error={errorText("whatsapp")}
          errorId={`${formId}-whatsapp-error`}
        >
          <input
            {...fieldProps("whatsapp")}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder={t.whatsappPlaceholder}
            value={values.whatsapp}
            onChange={onChange}
            className={cn(inputClass, "h-11")}
          />
        </Field>
        <Field
          label={t.service}
          htmlFor={`${formId}-service`}
          error={errorText("service")}
          errorId={`${formId}-service-error`}
        >
          <Select {...fieldProps("service")} value={values.service} onChange={onChange}>
            <option value="" disabled>
              {t.servicePlaceholder}
            </option>
            {services.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field
        label={t.budget}
        hint={t.optional}
        htmlFor={`${formId}-budget`}
        error={errorText("budget")}
        errorId={`${formId}-budget-error`}
      >
        <Select {...fieldProps("budget")} value={values.budget} onChange={onChange}>
          <option value="">{t.budgetPlaceholder}</option>
          {CONTACT_BUDGETS.map((budget) => (
            <option key={budget} value={budget}>
              {t.budgets[budget]}
            </option>
          ))}
        </Select>
      </Field>

      <Field
        label={t.message}
        htmlFor={`${formId}-message`}
        error={errorText("message")}
        errorId={`${formId}-message-error`}
        counter={`${values.message.trim().length}/${CONTACT_LIMITS.message.max}`}
      >
        <textarea
          {...fieldProps("message")}
          rows={5}
          maxLength={CONTACT_LIMITS.message.max}
          placeholder={t.messagePlaceholder}
          value={values.message}
          onChange={onChange}
          className={cn(inputClass, "resize-y py-3 leading-relaxed")}
        />
      </Field>

      <div>
        <label className="text-foreground/70 flex cursor-pointer items-start gap-3 text-sm">
          <input
            {...fieldProps("consent")}
            type="checkbox"
            checked={values.consent}
            onChange={onChange}
            className="accent-brand mt-0.5 size-4 shrink-0 cursor-pointer"
          />
          <span>
            {t.consentPrefix}{" "}
            <Link href={privacyHref} target="_blank" className="text-brand hover:underline">
              {t.consentLink}
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p
            id={`${formId}-consent-error`}
            className="mt-1.5 text-xs text-red-600 dark:text-red-400"
          >
            {errorText("consent")}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className={cn(buttonVariants({ variant: "brand", size: "lg" }), "group w-full sm:w-auto")}
      >
        {pending ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
            {t.sending}
          </>
        ) : (
          <>
            {t.submit}
            <Icon
              name="arrowRight"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </>
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  hint,
  htmlFor,
  error,
  errorId,
  counter,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor: string;
  error?: string;
  errorId: string;
  counter?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline gap-1.5 text-sm font-medium">
        {label}
        {hint && <span className="text-foreground/40 text-xs font-normal">({hint})</span>}
      </label>
      {children}
      {(error || counter) && (
        <div className="mt-1.5 flex justify-between gap-3 text-xs">
          <p id={errorId} className="text-red-600 dark:text-red-400">
            {error}
          </p>
          {counter && <span className="text-foreground/40 shrink-0 font-mono">{counter}</span>}
        </div>
      )}
    </div>
  );
}

function Select(props: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        {...props}
        className={cn(
          inputClass,
          "h-11 cursor-pointer appearance-none pr-10",
          "[&>option]:text-foreground",
          !props.value && "text-foreground/40",
        )}
      />
      <Icon
        name="chevronDown"
        className="text-foreground/40 pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
      />
    </div>
  );
}
