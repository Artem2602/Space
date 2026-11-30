import type { FilterOption } from '../types/space';

interface FleetFiltersProps {
  currentFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
}

const FILTERS: { label: string; value: FilterOption }[] = [
  { label: 'Все корабли', value: 'All' },
  { label: 'Исследовательские', value: 'Explorer' },
  { label: 'Боевые', value: 'Destroyer' },
  { label: 'Транспортные', value: 'Transporter' },
  { label: 'Требуют обслуживания', value: 'Maintenance' },
  { label: 'Меньше 30%', value: 'LowFuel' },
];

export function FleetFilters({ currentFilter, onFilterChange }: FleetFiltersProps) {
  return (
    <div className="filters-bar">
      {FILTERS.map((item) => (
        <button
          key={item.value}
          className={`filter-btn ${currentFilter === item.value ? 'active' : ''}`}
          onClick={() => onFilterChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>

    
  );
}