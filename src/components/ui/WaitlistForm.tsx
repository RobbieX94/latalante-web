import { useState } from "react";
import styles from "./WaitlistForm.module.css";

type Status = "idle" | "error" | "success";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function WaitlistForm({ id = "waitlist" }: { id?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [msg, setMsg] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setStatus("error");
      setMsg("Introduce un email válido para reservar tu sitio.");
      return;
    }
    // Demo capture: persist locally. Swap for a real endpoint when the API is live.
    try {
      const key = "latalante.waitlist";
      const list: string[] = JSON.parse(localStorage.getItem(key) || "[]");
      if (!list.includes(value)) list.push(value);
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      /* storage unavailable — still confirm to the user */
    }
    setStatus("success");
    setMsg("Estás en la lista. Te escribiremos antes de la Primera Travesía.");
  }

  if (status === "success") {
    return (
      <div className={styles.success} role="status" aria-live="polite">
        <span className={styles.tick} aria-hidden="true">✦</span>
        <p className={styles.successTitle}>Bienvenido a bordo.</p>
        <p className={styles.successBody}>{msg}</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.field}>
        <label htmlFor={id} className="sr-only">
          Tu correo electrónico
        </label>
        <input
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="tu@email.com"
          value={email}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? `${id}-err` : undefined}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          className={`${styles.input} ${status === "error" ? styles.inputError : ""}`}
        />
        <button type="submit" className={styles.submit}>
          <span>Reservar mi sitio</span>
        </button>
      </div>
      {status === "error" && (
        <p id={`${id}-err`} className={styles.error} role="alert">
          {msg}
        </p>
      )}
      <p className={styles.fine}>
        Sin spam. Solo el diario de marca y el aviso del lanzamiento.
      </p>
    </form>
  );
}
