import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

function Reports() {
  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container-fluid mt-4">

          <div className="card shadow">

            <div className="card-header bg-primary text-white">
              <h3>Sales Reports</h3>
            </div>

            <div className="card-body">

              <h5>
                Sales Reports Module
              </h5>

              <p>
                This page will show all sales reports,
                revenue analytics, monthly reports,
                PDF export and Excel export.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Reports;