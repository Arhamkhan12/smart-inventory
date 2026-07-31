function DashboardCard({ title, value, color, icon }) {
  return (
    <div className="col-md-3 mb-4">
      <div
        className="card shadow border-0"
        style={{
          borderLeft: `6px solid ${color}`,
          borderRadius: "15px",
        }}
      >
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6 className="text-muted">{title}</h6>
              <h2 className="fw-bold">{value}</h2>
            </div>

            <div
              style={{
                fontSize: "40px",
                color: color,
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