function Footer() {
  return (
    <footer
      className="bg-dark text-white text-center py-3 mt-4"
      style={{
        borderTop: "2px solid #0d6efd",
      }}
    >
      <p className="mb-1">
        © 2026 Smart Inventory System
      </p>

      <p className="mb-1">
        Developed by <strong>Arham Khan</strong>
      </p>

      <small className="text-secondary">
        Version 1.0.0
      </small>
    </footer>
  );
}

export default Footer;