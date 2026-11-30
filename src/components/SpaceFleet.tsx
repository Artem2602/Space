import { useState } from 'react';
import type { Ship, FilterOption } from '../types/space';
import { FleetFilters } from './FleetFilters';
import { ShipCard } from './ShipCard';
import { ShipDetails } from './ShipDetails';

interface SpaceFleetProps {
  ships: Ship[];
  onUpdateShip: (updatedShip: Ship) => void;
}

export function SpaceFleet({ ships, onUpdateShip }: SpaceFleetProps) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [selectedShipId, setSelectedShipId] = useState<string | null>(null);

  // Фильтрация кораблей 
  const filteredShips = ships.filter((ship) => {
    if (filter === 'All') return true;
    if (filter === 'Maintenance') return ship.status !== 'Operational';
    if (filter === 'LowFuel') return ship.fuel < 30;
    return ship.type === filter;
  });

  // Поиск выбранного корабля для панели управления
  let selectedShip: Ship | null = null;
  for (let i = 0; i < ships.length; i++) {
    if (ships[i].id === selectedShipId) {
      selectedShip = ships[i];
      break;
    }
  }

  

  // Выбор или закрытие карточки при нажатии
  function handleSelectShip(id: string) {
    if (selectedShipId === id) {
      setSelectedShipId(null);
    } else {
      setSelectedShipId(id);
    }
  }

  return (
    <section className="panel">
      <h2>Космический флот</h2>

      <FleetFilters currentFilter={filter} onFilterChange={setFilter} />

      {selectedShip && (
        <ShipDetails
          ship={selectedShip}
          onUpdateShip={onUpdateShip}
          onClose={() => setSelectedShipId(null)}
        />
      )}

      {filteredShips.length === 0 ? (
        <p className="text-muted">Нет кораблей, подходящих под фильтр.</p>
      ) : (
        <div className="ships-grid">
          {filteredShips.map((ship) => (
            <ShipCard
              key={ship.id}
              ship={ship}
              isSelected={ship.id === selectedShipId}
              onSelect={handleSelectShip}
            />
          ))}
        </div>
      )}
    </section>
  );
}