import { useNavigate } from "react-router-dom";

function DashboardCard({
  title,
  value,
  color,
  icon,
  link,
}) {
  const navigate = useNavigate();

  return (
    <div className="col-md-3 mb-4">

      <div
        className="card shadow border-0 h-100"
        onClick={() => link && navigate(link)}
        style={{
          borderLeft: `6px solid ${color}`,
          borderRadius: "15px",
          cursor: link ? "pointer" : "default",
          transition: "0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform =
            "translateY(-5px)";
          e.currentTarget.style.boxShadow =
            "0 10px 25px rgba(0,0,0,0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform =
            "translateY(0px)";
          e.currentTarget.style.boxShadow = "";
        }}
      >
        <div className="card-body">

          <div className="d-flex justify-content-between align-items-center">

            <div>

              <h6 className="text-muted">
                {title}
              </h6>

              <h2 className="fw-bold">
                {value}
              </h2>

            </div>

            <div
              style={{
                fontSize: "42px",
                color,
              }}
            >
              {icon}
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}

export default DashboardCard;