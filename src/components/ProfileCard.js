import "./ProfileCard.css";
import profile from "../assets/profile.jpg";

export default function ProfileCard() {
  return (
    <div className="card">

      {/* === HEADER === */}
      <div className="card-header">
        <h2>Jas 🔥</h2>
        <span className="age"></span>
      </div>

      {/* === AVATAR === */}
      <div className="avatar-wrapper">
        <img src={profile} alt="Jas" className="avatar" />
      </div>

      {/* === BIO === */}
      <p className="subtitle">
        Ultra rich. Investor in vibes.
      </p>

      {/* === LOCATION + STATUS */}
      <p className="status">📍 India • Available for Luxury Dates</p>

      {/* === INTERESTS === */}
      <div className="chips">
        <span>💎 Luxury </span>
        <span>✈️ Private Jets</span>
        <span>🍷 Champagne </span>
        <span>🏎️ Cars</span>
      </div>

      {/* === ACTION BUTTONS === */}
      <div className="actions">
        <button className="btn nope">❌</button>
        <button className="btn like">❤️</button>
        <button className="btn star">⭐</button>
      </div>

      {/* === LINK === */}
      <a
        
      >
        
      </a>

    </div>
  );
}
