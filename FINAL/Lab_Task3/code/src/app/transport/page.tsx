"use client";

import { useEffect, useState } from "react";
import { validate, emptyValues, routes, slots, Values } from "./validate";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard, { Pass } from "./components/PassCard";

const STORAGE_KEY = "lastTransportPass";

const inputStyles = {
  normal: "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200",
  error: "w-full rounded-xl border border-red-500 bg-red-50 px-4 py-2.5 text-sm shadow-sm outline-none focus:ring-2 focus:ring-red-200",
  valid: "w-full rounded-xl border border-green-500 bg-green-50 px-4 py-2.5 text-sm shadow-sm outline-none focus:ring-2 focus:ring-green-200",
};

export default function TransportPage() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [pass, setPass] = useState<Pass | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Bonus: show last saved application after reload
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setPass(JSON.parse(saved));
    } catch {}
  }, []);

  const errors = validate(values);
  const hasErrors = Object.keys(errors).length > 0;
  const visibleErrorCount = Object.keys(errors).filter((k) => touched[k]).length;

  function errorFor(name: keyof Values) {
    return touched[name] ? errors[name] : undefined;
  }

  function inputClass(name: keyof Values) {
    if (!touched[name]) return inputStyles.normal;
    return errors[name] ? inputStyles.error : inputStyles.valid;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value, type } = e.target;
    const newValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setValues({ ...values, [name]: newValue });
  }

  function handleBlur(
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setTouched({ ...touched, [e.target.name]: true });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const allTouched: Record<string, boolean> = {};
    Object.keys(values).forEach((k) => (allTouched[k] = true));
    setTouched(allTouched);

    if (Object.keys(validate(values)).length > 0) return;

    const newPass: Pass = {
      fullName: values.fullName,
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: values.months,
    };
    setPass(newPass);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newPass));
    } catch {}
  }

  function handleReset() {
    setValues(emptyValues);
    setTouched({});
    setPass(null);
    setShowPassword(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  const buttonClass = hasErrors
    ? "w-full cursor-not-allowed rounded-xl bg-gray-300 py-3 font-semibold text-gray-500"
    : "w-full rounded-xl bg-blue-600 py-3 font-semibold text-white shadow-md hover:bg-blue-700";

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-sky-50 to-indigo-100 px-4 py-8 sm:px-8 lg:px-16">
      <div className="mx-auto w-full max-w-7xl">
        <h1 className="text-3xl font-bold text-gray-900">AIUB Transport Pass</h1>
        <p className="mb-8 mt-1 text-gray-600">Apply for your monthly bus pass online.</p>

        {pass ? (
          <div className="mx-auto max-w-xl">
            <PassCard pass={pass} onReset={handleReset} />
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full rounded-3xl border border-white bg-white/90 p-6 shadow-xl sm:p-10"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <FormField label="Full Name" htmlFor="fullName" error={errorFor("fullName")}>
                <input id="fullName" name="fullName" type="text" value={values.fullName}
                  onChange={handleChange} onBlur={handleBlur} className={inputClass("fullName")} />
              </FormField>

              <FormField label="Student ID" htmlFor="studentId" error={errorFor("studentId")}>
                <input id="studentId" name="studentId" type="text" placeholder="23-51234-1"
                  value={values.studentId} onChange={handleChange} onBlur={handleBlur}
                  className={inputClass("studentId")} />
              </FormField>

              <FormField label="AIUB Email" htmlFor="email" error={errorFor("email")}>
                <input id="email" name="email" type="email" value={values.email}
                  onChange={handleChange} onBlur={handleBlur} className={inputClass("email")} />
              </FormField>

              <FormField label="Mobile" htmlFor="mobile" error={errorFor("mobile")}>
                <input id="mobile" name="mobile" type="tel" value={values.mobile}
                  onChange={handleChange} onBlur={handleBlur} className={inputClass("mobile")} />
              </FormField>

              <FormField label="Route" htmlFor="route" error={errorFor("route")}>
                <select id="route" name="route" value={values.route}
                  onChange={handleChange} onBlur={handleBlur} className={inputClass("route")}>
                  <option value="">-- Select --</option>
                  {routes.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Months (1-6)" htmlFor="months" error={errorFor("months")}>
                <input id="months" name="months" type="number" value={values.months}
                  onChange={handleChange} onBlur={handleBlur} className={inputClass("months")} />
              </FormField>

              <div className="md:col-span-2 lg:col-span-3">
                <FormField label="Pickup Slot" htmlFor="slot" error={errorFor("slot")}>
                  <div className="flex flex-wrap gap-4 text-sm">
                    {slots.map((s) => (
                      <label key={s} className="flex items-center gap-2">
                        <input type="radio" name="slot" value={s}
                          checked={values.slot === s}
                          onChange={handleChange} onBlur={handleBlur} />
                        {s}
                      </label>
                    ))}
                  </div>
                </FormField>
              </div>

              <FormField label="Password" htmlFor="password" error={errorFor("password")}>
                <div className="flex gap-2">
                  <input id="password" name="password"
                    type={showPassword ? "text" : "password"}
                    value={values.password} onChange={handleChange} onBlur={handleBlur}
                    className={inputClass("password")} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="rounded-lg border border-gray-300 px-2 text-sm"
                    aria-label="Show or hide password">
                    {showPassword ? "🙈" : "👁"}
                  </button>
                </div>
                <StrengthMeter password={values.password} />
              </FormField>

              <FormField label="Confirm Password" htmlFor="confirmPassword"
                error={errorFor("confirmPassword")}>
                <input id="confirmPassword" name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  value={values.confirmPassword} onChange={handleChange} onBlur={handleBlur}
                  className={inputClass("confirmPassword")} />
              </FormField>

              <div className="md:col-span-2 lg:col-span-3">
                <FormField label="" htmlFor="terms" error={errorFor("terms")}>
                  <label className="flex items-center gap-2 text-sm">
                    <input id="terms" name="terms" type="checkbox" checked={values.terms}
                      onChange={handleChange} onBlur={handleBlur} />
                    I accept the transport rules
                  </label>
                </FormField>
              </div>
            </div>

            {visibleErrorCount > 0 && (
              <p className="mt-4 text-sm font-medium text-red-600">
                {visibleErrorCount} {visibleErrorCount === 1 ? "field needs" : "fields need"} attention
              </p>
            )}

            <button type="submit" disabled={hasErrors} className={"mt-6 " + buttonClass}>
              Apply
            </button>
          </form>
        )}
      </div>
    </main>
  );
}