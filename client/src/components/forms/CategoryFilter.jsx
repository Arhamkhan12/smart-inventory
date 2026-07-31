function CategoryFilter({ category, setCategory }) {
  return (
    <div className="card shadow mt-3">

      <div className="card-body">

        <select
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >

          <option value="All">
            All Categories
          </option>

          <option value="Electronics">
            Electronics
          </option>

          <option value="Grocery">
            Grocery
          </option>

          <option value="Fashion">
            Fashion
          </option>

          <option value="Sports">
            Sports
          </option>

          <option value="Furniture">
            Furniture
          </option>

        </select>

      </div>

    </div>
  );
}

export default CategoryFilter;