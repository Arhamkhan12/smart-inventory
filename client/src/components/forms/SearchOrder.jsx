function SearchOrder({ search, setSearch }) {
  return (
    <div className="card shadow mb-4">
      <div className="card-body">
        <input
          type="text"
          className="form-control"
          placeholder="Search by Customer or Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>
  );
}

export default SearchOrder;