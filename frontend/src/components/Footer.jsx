export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <strong>CleanEase</strong> · Professional cleaning, booked online.
        <div className="muted">© {new Date().getFullYear()} CleanEase.</div>
      </div>
    </footer>
  );
}
