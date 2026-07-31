function SearchProduct({ search, setSearch }) {
  return (
    <div className="card shadow mt-4">

      <div className="card-body">

        <input
          type="text"
          className="form-control"
          placeholder="🔍 Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

    </div>
  );
}

export default SearchProduct;