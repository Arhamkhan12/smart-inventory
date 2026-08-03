import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

import SearchStockHistory from "../components/forms/SearchStockHistory";
import StockHistoryTable from "../components/tables/StockHistoryTable";

function StockHistory() {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");

  const fetchHistory = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/stock-history"
      );

      setHistory(res.data);

    } catch (error) {
      toast.error("Failed to load Stock History");
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const filteredHistory = history.filter((item) => {
    return (
      item.productName
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||

      item.action
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );
  });

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container-fluid p-4">

          <h2 className="fw-bold mb-4">
            Stock History
          </h2>

          <SearchStockHistory
            search={search}
            setSearch={setSearch}
          />

          <StockHistoryTable
            history={filteredHistory}
          />

        </div>

      </div>

    </div>
  );
}

export default StockHistory;