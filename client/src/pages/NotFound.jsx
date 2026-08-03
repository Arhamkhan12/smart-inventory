import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center"
      style={{
        height: "100vh",
        background: "#f8f9fa",
      }}
    >
      <h1
        className="display-1 fw-bold text-primary"
      >
        404
      </h1>

      <h3 className="mb-3">
        Page Not Found
      </h3>

      <p className="text-muted mb-4">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link
        to="/dashboard"
        className="btn btn-primary"
      >
        Back To Dashboard
      </Link>
    </div>
  );
}

export default NotFound;