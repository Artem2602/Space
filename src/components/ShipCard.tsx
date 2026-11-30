import type { Ship } from '../types/space';

interface ShipCardProps {
  ship: Ship;
  isSelected: boolean;
  onSelect: (shipId: string) => void;
}

export function ShipCard({ ship, isSelected, onSelect }: ShipCardProps) {
  // Выбор стиля карточки в зависимости от состояния корабля
  let statusClass = 'status-ok';
  if (ship.status === 'Maintenance Required') {
    statusClass = 'status-warn';
  } else if (ship.status === 'Damaged') {
    statusClass = 'status-danger';
  }

  return (
    <div
      className={`ship-card ${statusClass} ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(ship.id)}
    >
      <div className="ship-card-header">
        <h3>{ship.name}</h3>
        <span className="badge">{ship.type}</span>
      </div>

      <p>Состояние: <strong>{ship.status}</strong></p>
      <p>Миссия: {ship.currentMission || 'Не назначена'}</p>
      <p>Экипаж: {ship.crew} / {ship.maxCapacity} чел.</p>

      {/* Шкала топлива */}
      <div className="fuel-bar-wrapper">
        <div className="fuel-label">
          <span>Топливо</span>
          <span>{ship.fuel}%</span>
        </div>
        <div className="fuel-track">
          <div
            className="fuel-fill"
            style={{
              width: `${ship.fuel}%`,
              backgroundColor: ship.fuel < 20 ? '#ef4444' : '#3b82f6',
            }}
          />
        </div>
      </div>
    </div>
  );
}