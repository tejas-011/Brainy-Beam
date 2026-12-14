import { useState } from "react";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api.js";

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      onLogin(await apiRequest("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-page">
      <Link to="/" className="login-back"><ArrowLeft size={16} /> Back to the bakery</Link>
      <section className="login-card">
        <div className="login-brand-mark">3<span>W</span></div>
        <p className="eyebrow">THREE WHISK BAKERY</p>
        <h1>Good to have<br />you <em>back.</em></h1>
        <p className="login-intro">Sign in to your little corner of the bakery.</p>
        <form onSubmit={submit}>
          <label htmlFor="staff-email">Email address</label>
          <input id="staff-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
          <label htmlFor="staff-password">Password</label>
          <input id="staff-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-dark login-submit" disabled={busy}>{busy ? "Signing you in…" : "Sign in"} <ArrowRight size={16} /></button>
        </form>
        <span className="login-secure"><LockKeyhole size={13} /> A secure space for bakery staff</span>
      </section>
    </main>
  );
}
