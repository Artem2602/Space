import type { Ship, AlertItem } from '../types/space';

interface AlertSystemProps {
  ships: Ship[];
}

export function AlertSystem({ ships }: AlertSystemProps) {
  const alerts: AlertItem[] = [];

  // Проверка каждого корабля на проблемы
  for (let i = 0; i < ships.length; i++) {
    const ship = ships[i];

    if (ship.fuel < 20) {
      alerts.push({
        id: `${ship.id}-fuel`,
        shipName: ship.name,
        message: `Топливо ниже 20% (${ship.fuel}%)`,
        severity: 'warning',
      });
    }

    if (ship.crew === 0) {
      alerts.push({
        id: `${ship.id}-crew-zero`,
        shipName: ship.name,
        message: 'Экипаж отсутствует (0 чел.)',
        severity: 'warning',
      });
    }

    if (ship.crew > ship.maxCapacity) {
      alerts.push({
        id: `${ship.id}-crew-max`,
        shipName: ship.name,
        message: `Превышена вместимость (${ship.crew}/${ship.maxCapacity})`,
        severity: 'critical',
      });
    }

    if (ship.status !== 'Operational') {
      alerts.push({
        id: `${ship.id}-status`,
        shipName: ship.name,
        message: `Неисправность: ${ship.status}`,
        severity: 'critical',
      });
    }
  }

  return (
    <section className="panel alert-panel">
      <h2>Система предупреждений ({alerts.length})</h2>
      {alerts.length === 0 ? (
        <p className="text-muted">Угроз не обнаружено. Все системы в норме.</p>
      ) : (
        <ul className="alert-list">
          {alerts.map((alert) => (
            <li key={alert.id} className={`alert-item alert-${alert.severity}`}>
              <strong>[{alert.shipName}]</strong> {alert.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}