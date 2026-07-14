import Footer from "../components/Footer";
import "../styles/Portfolio.css";

export default function SocialPage({ navigate }) {
  return (
    <div className="social-page-wrapper">
      <div>
        <div className="page-hero">
          <h1 className="large-title">Social Media</h1>
        </div>

        <div className="under-construction">
          <span className="under-construction-icon">🚧</span>
          <p className="under-construction-title">Under Construction</p>
          <p className="under-construction-text">
            This page is currently being built. Check back soon!
          </p>
        </div>
      </div>

      <div>
        <div className="divider" />
        <Footer />
      </div>
    </div>
  );
}