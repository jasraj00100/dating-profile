import ProfileCard from "./components/ProfileCard";
import "./App.css";

export default function App() {
  return (
    <div className="page">
      {/* LEFT + RIGHT Layout */}
      <div className="top-layout">
        {/* Left Side */}
        <div className="left-panel">
          <ProfileCard />
        </div>

        {/* Right Side */}
        <div className="right-panel">
          <h1 className="heading">Jas Lifestyle 💎</h1>
          <p className="desc">
            Welcome to the ultra-rich dating profile experience. Cars. Jets.
            Champagne. CEO vibes only.
          </p>

          <div className="info-box">
            <h3>🔥 What I Bring</h3>
            <ul>
              <li>Private jet mindset ✈</li>
              <li>Gym + Code discipline 💪</li>
              <li>Luxury lifestyle jokes 💎</li>
              <li>Main character energy 😈</li>
            </ul>
          </div>

          <a
            className="big-link"
            href="https://jas-ultra-view.lovable.app/"
            target="_blank"
            rel="noreferrer"
          >
            🌍 Open Full Lifestyle Gallery →
          </a>
        </div>
      </div>

      {/* BELOW SECTION */}
      <div className="bottom-section">
        <h2>About Jas</h2>
        <p>
          Not here for small dreams. If you love ambition, luxury vibes, and
          savage humor — welcome.
        </p>

        <h2>Signature Prompts</h2>
        <div className="prompt-grid">
          <div className="prompt-card">
            ✨ Perfect date: Private jet + chai stall.
          </div>
          <div className="prompt-card">🚩 Red flag: No ambition.</div>
          <div className="prompt-card">
            💚 Green flag: Loyal + savage humor.
          </div>
        </div>
      </div>

      {/* PHOTO FEED */}
      <div className="gallery-section">
        <h2>Luxury Feed</h2>

        <div className="gallery-grid">
          <a
            className="photo-card"
            href="https://crimson-chase-visions.lovable.app"
            target="_blank"
            rel="noreferrer"
          >
            🏎 Bugatti Night Ride
          </a>

          <a
            className="photo-card"
            href="https://champagne-dream-lounge.lovable.app/champagne"
            target="_blank"
            rel="noreferrer"
          >
            🍾 Champagne Party
          </a>

          <a
            className="photo-card"
            href="https://champagne-dream-lounge.lovable.app/"
            target="_blank"
            rel="noreferrer"
          >
            ✈ Jet Takeoff
          </a>

          <a
            className="photo-card"
            href="https://ocean-vibe-luxury.lovable.app/"
            target="_blank"
            rel="noreferrer"
          >
            🏝 Yacht Life
          </a>

          <a
            className="photo-card"
            href="https://jewel-vault-collection.lovable.app/diamond"
            target="_blank"
            rel="noreferrer"
          >
            💎 Diamond Lifestyle
          </a>

          <a
            className="photo-card"
            href="https://penthouse-dreams-come-true.lovable.app"
            target="_blank"
            rel="noreferrer"
          >
            🌆 Penthouse View
          </a>
        </div>
      </div>
    </div>
  );
}
