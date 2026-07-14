import Footer from "../components/Footer";
import "../styles/Portfolio.css";

export default function SocialPage({ navigate }) {
  return (
    <>
      <div className="page-hero">
        <h1 className="large-title">Social Media</h1>
      </div>

      <div className="under-construction">
        <p>This page is currently under construction. Check back soon!</p>
      </div>

      <div className="divider" />
      <Footer />
    </>
  );
}