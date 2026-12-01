import { useState } from "react";
import SiteHeader from "../components/SiteHeader";

export default function RequestDemoPage() {
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrorMessage("");
    const formData = new FormData(event.currentTarget);
    const value = (key) => String(formData.get(key) || "").trim();
    const payload = {
      name: value("name"),
      email: value("email"),
      phone: value("phone"),
      association_name: value("association_name"),
      city: value("city"),
      number_of_units: value("number_of_units"),
      current_management_status: value("current_management_status"),
      services_requested: value("services_requested"),
      biggest_challenge: value("message"),
      message: [
        "Title / Role: " + value("role"),
        "Property Type: " + value("property_type"),
        "Preferred Demonstration Format: " + value("demo_format"),
        "Preferred Timeframe: " + value("timeframe"),
        "",
        "Current Challenges / Request:",
        value("message")
      ].join("\n"),
    };
    try {
      const response = await fetch("/api/spm/request-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to submit demonstration request.");
      }
    } catch (error) {
      console.error("SPM demo request submit error:", error);
      setErrorMessage("Something went wrong while submitting your request. Please try again.");
      setSubmitting(false);
      return;
    }
    // The request is saved; navigate without inviting duplicate submissions.
    window.location.assign("/demo-thank-you");
  }

  const fields = [
    { name: "name", label: "Full Name", required: true, autoComplete: "name" },
    { name: "email", label: "Email Address", type: "email", required: true, autoComplete: "email" },
    { name: "phone", label: "Telephone Number", type: "tel", autoComplete: "tel" },
    { name: "association_name", label: "Association Name", required: true },
    { name: "role", label: "Your Title / Board Position", options: ["Board President", "Vice President", "Treasurer", "Secretary", "Board Member", "Association Manager", "Homeowner", "Other"] },
    { name: "city", label: "Community Location (City / County)" },
    { name: "property_type", label: "Property Type", options: ["Condominium", "HOA", "Townhome", "Mixed Community", "Other"] },
    { name: "number_of_units", label: "Approximate Number of Units" },
    { name: "current_management_status", label: "Current Management Arrangement", options: ["Professionally Managed", "Self-Managed", "On-Site Management", "Other / Not Sure"] },
    { name: "services_requested", label: "What are you most interested in?", options: ["Full-Service Management", "Financial Management and Collections", "Proactive Operations and Maintenance", "Board Support and Governance", "BOSai Software and Ava", "Exploring Management Options"] },
    { name: "demo_format", label: "Preferred Demonstration Format", options: ["Virtual Demonstration", "On-Site Demonstration", "Not Sure Yet"] },
    { name: "timeframe", label: "Preferred Timeframe", options: ["Immediately", "Within 30 Days", "30–90 Days", "Researching Options"] },
  ];

  return (
    <div style={styles.page}>
      <SiteHeader />
      <main className="spm-demo-page">
        <section style={styles.hero}>
          <div style={styles.heroInner}>
            <p style={styles.eyebrow}>Schedule Your Personalized Demonstration</p>
            <h1 style={styles.heroTitle}>Experience the Future of Community Association Management.</h1>
            <p style={styles.heroText}>Discover how Stoutt Property Management℠ combines decades of experienced leadership with the intelligent capabilities of BOSai Software℠ to support condominium and HOA communities.</p>
          </div>
        </section>
        <section style={styles.noticeSection}>
          <div style={styles.noticeCard}>
            <p style={styles.sectionLabel}>A Demonstration Tailored to Your Community</p>
            <h2 style={styles.sectionTitle}>See how proactive management works in practice.</h2>
            <p style={styles.bodyText}>We begin by understanding your association, board priorities, and current challenges. Your demonstration can focus on financial transparency, collections, maintenance oversight, board communication, homeowner services, and Ava's AI-assisted telephone intake.</p>
          </div>
        </section>
        <section style={styles.formSection}>
          <div className="spm-demo-grid" style={styles.formGrid}>
            <div>
              <p style={styles.sectionLabel}>Before the Demo</p>
              <h2 style={styles.sectionTitle}>Tell us about your community.</h2>
              <p style={styles.bodyText}>Share a few details so we can prepare a meaningful demonstration around your community's needs. After submitting your request, you can select an available date and time through our online scheduler.</p>
              <p style={styles.bodyText}>Prefer to discuss a management proposal? <a href="/proposal" style={{color:"#d4af37",textDecoration:"underline"}}>Request a Proposal</a>.</p>
            </div>
            <form className="spm-demo-form" style={styles.form} onSubmit={handleSubmit}>
              {fields.map(({ name, label, options, type, required, autoComplete }) => (
                <label key={name} style={styles.label}>
                  {label}{required ? " *" : ""}
                  {options ? (
                    <select style={styles.input} name={name} defaultValue="">
                      <option value="">Select one</option>
                      {options.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  ) : (
                    <input style={styles.input} type={type || "text"} name={name} required={required} autoComplete={autoComplete} />
                  )}
                </label>
              ))}
              <label style={styles.label}>
                What would you like to improve about your community's management?
                <textarea style={styles.textarea} name="message" rows="6" />
              </label>
              {errorMessage && <p role="alert" style={styles.errorText}>{errorMessage}</p>}
              <button type="submit" style={styles.submitButton} disabled={submitting}>
                {submitting ? "Submitting..." : "Request My Personalized Demonstration"}
              </button>
              <p style={{ ...styles.bodyText, fontSize: "14px", marginBottom: 0 }}>Next: choose your demonstration date and time. Submitting this form does not book an appointment.</p>
            </form>
          </div>
        </section>
      </main>
      <style jsx global>{`
        @media (max-width: 900px) {
          .spm-demo-page h1 { font-size: 44px !important; }
          .spm-demo-page h2 { font-size: 34px !important; }
          .spm-demo-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 28px !important; }
        }
        @media (max-width: 620px) {
          .spm-demo-page section { padding-left: 20px !important; padding-right: 20px !important; }
          .spm-demo-page h1 { font-size: 36px !important; }
          .spm-demo-page h2 { font-size: 30px !important; }
          .spm-demo-form { padding: 20px !important; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#020817",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
  },
  hero: {
    padding: "72px 28px 76px",
    background:
      "radial-gradient(circle at top, rgba(212,175,55,.22), transparent 42%), linear-gradient(135deg,#020817 0%,#07132d 55%,#020817 100%)",
    borderBottom: "1px solid rgba(212,175,55,.45)",
  },
  heroInner: {
    maxWidth: "1120px",
    margin: "0 auto",
    textAlign: "center",
  },
  eyebrow: {
    color: "#d4af37",
    textTransform: "uppercase",
    letterSpacing: "4px",
    fontWeight: "bold",
    fontSize: "15px",
    marginBottom: "22px",
  },
  heroTitle: {
    fontFamily: "Georgia, serif",
    color: "#ffffff",
    fontSize: "56px",
    lineHeight: "1.08",
    margin: "0 auto 24px",
    maxWidth: "1120px",
  },
  heroText: {
    color: "rgba(255,255,255,.82)",
    fontSize: "21px",
    lineHeight: "1.75",
    maxWidth: "940px",
    margin: "0 auto",
  },
  noticeSection: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "34px 30px 0",
  },
  noticeCard: {
    padding: "32px",
    borderRadius: "18px",
    background:
      "radial-gradient(circle at left, rgba(212,175,55,.14), transparent 35%), #07132d",
    border: "1px solid rgba(212,175,55,.65)",
  },
  formSection: {
    padding: "48px 30px 80px",
    background: "#030b1f",
  },
  formGrid: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.15fr)",
    gap: "60px",
    alignItems: "start",
  },
  sectionLabel: {
    color: "#d4af37",
    textTransform: "uppercase",
    letterSpacing: "3px",
    fontWeight: "bold",
    fontSize: "14px",
    marginBottom: "16px",
  },
  sectionTitle: {
    fontFamily: "Georgia, serif",
    fontSize: "42px",
    lineHeight: "1.18",
    margin: 0,
  },
  bodyText: {
    color: "rgba(255,255,255,.78)",
    fontSize: "18px",
    lineHeight: "1.85",
  },
  form: {
    padding: "34px",
    borderRadius: "22px",
    background: "#07132d",
    border: "1px solid rgba(212,175,55,.65)",
  },
  label: {
    display: "block",
    color: "#d4af37",
    fontWeight: "bold",
    marginBottom: "18px",
    lineHeight: "1.5",
  },
  input: {
    width: "100%",
    marginTop: "8px",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid rgba(212,175,55,.45)",
    background: "#020817",
    color: "#ffffff",
    fontSize: "16px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    marginTop: "8px",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid rgba(212,175,55,.45)",
    background: "#020817",
    color: "#ffffff",
    fontSize: "16px",
    boxSizing: "border-box",
    resize: "vertical",
  },
  errorText: {
    color: "#ffb4b4",
    fontSize: "15px",
    lineHeight: "1.5",
    marginBottom: "16px",
  },
  submitButton: {
    width: "100%",
    background: "linear-gradient(180deg,#f1cd62,#d4af37)",
    color: "#020817",
    padding: "16px 28px",
    borderRadius: "10px",
    border: "none",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
  },
};
