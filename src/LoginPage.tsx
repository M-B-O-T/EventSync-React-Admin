import { useState, FormEvent } from "react";
import { useLogin, useNotify } from "react-admin";

export const CustomLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const login = useLogin();
  const notify = useNotify();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login({ username: email, password });
    } catch {
      notify("Identifiants invalides", { type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logoWrap}>
            <div style={styles.logoDot}>🔐</div>
            <div>
              <div style={styles.logoName}>EventSync</div>
              <div style={styles.logoSub}>ADMIN</div>
            </div>
          </div>
          <h1 style={styles.title}>Connexion</h1>
          <p style={styles.subtitle}>Accédez à votre espace d'administration</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label htmlFor="email" style={styles.label}>Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              style={styles.input}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#2ecc71")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#1e1e1e")}
            />
          </div>

          <div style={styles.field}>
            <label htmlFor="password" style={styles.label}>Mot de passe</label>
            <div style={{ position: "relative" }}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{ ...styles.input, paddingRight: 64 }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#2ecc71")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#1e1e1e")}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                style={styles.toggleBtn}
                tabIndex={-1}
              >
                {showPassword ? "Cacher" : "Voir"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.submit,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Connexion…" : "Se connecter"}
          </button>

          <button
            type="button"
            onClick={() => (window.location.href = "http://localhost:3000/")}
            style={styles.backBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#2ecc71";
              e.currentTarget.style.color = "#2ecc71";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#1e1e1e";
              e.currentTarget.style.color = "#555";
            }}
          >
            ← Retour au site
          </button>
        </form>

        <p style={styles.footer}>
          Problème de connexion ?{" "}
          <a href="mailto:support@example.com" style={styles.link}>
            Contactez le support
          </a>
        </p>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#0a0a0a",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  card: {
    width: "100%",
    maxWidth: 400,
    background: "#161616",
    border: "0.5px solid #1e1e1e",
    borderRadius: 16,
    padding: "36px 32px 28px",
  },
  header: {
    textAlign: "center",
    marginBottom: 28,
  },
  logoWrap: {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  logoDot: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#2ecc71",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 16,
  },
  logoName: {
    fontSize: 14,
    fontWeight: 500,
    color: "#fff",
    lineHeight: 1,
    textAlign: "left",
  },
  logoSub: {
    fontSize: 9,
    color: "#555",
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    textAlign: "left",
  },
  title: {
    fontSize: 20,
    fontWeight: 500,
    margin: 0,
    color: "#fff",
    letterSpacing: "-0.01em",
  },
  subtitle: {
    fontSize: 13,
    color: "#555",
    marginTop: 6,
    marginBottom: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: 500,
    color: "#888",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "10px 12px",
    fontSize: 13,
    border: "0.5px solid #1e1e1e",
    borderRadius: 8,
    outline: "none",
    background: "#111",
    color: "#fff",
    transition: "border-color 0.15s ease",
  },
  toggleBtn: {
    position: "absolute",
    right: 8,
    top: "50%",
    transform: "translateY(-50%)",
    background: "transparent",
    border: "none",
    color: "#555",
    fontSize: 11,
    cursor: "pointer",
    padding: "4px 8px",
  },
  submit: {
    marginTop: 4,
    width: "100%",
    padding: "11px 16px",
    background: "#2ecc71",
    color: "#000",
    border: "none",
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
    transition: "opacity 0.15s ease",
  },
  backBtn: {
    width: "100%",
    padding: "10px 16px",
    background: "transparent",
    color: "#555",
    border: "0.5px solid #1e1e1e",
    borderRadius: 8,
    fontSize: 12,
    cursor: "pointer",
    transition: "all 0.15s ease",
  },
  footer: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 12,
    color: "#555",
  },
  link: {
    color: "#2ecc71",
    textDecoration: "none",
    fontWeight: 500,
  },
};