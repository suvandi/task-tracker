const FILTERS = ["all", "active", "completed"];

export default function FilterBar({ currentFilter, onFilterChange, remainingCount }) {
  return (
    <div className="filter-bar">
      <span className="remaining-count">
        {remainingCount} {remainingCount === 1 ? "task" : "tasks"} left
      </span>
      <div className="filter-buttons">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`btn-filter ${currentFilter === filter ? "active" : ""}`}
            onClick={() => onFilterChange(filter)}
          >
            {filter[0].toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}