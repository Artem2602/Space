import type { Ship, Mission } from '../types/space';

interface FleetStatisticsProps {
  ships: Ship[];
  missions: Mission[];
}

export function FleetStatistics({ ships, missions }: FleetStatisticsProps) {
  // Подсчет общего экипажа и среднего топлива через reduce
  const totalCrew = ships.reduce((sum, ship) => sum + ship.crew, 0);
  const totalFuel = ships.reduce((sum, ship) => sum + ship.fuel, 0);
  const averageFuel = ships.length > 0 ? Math.round(totalFuel / ships.length) : 0;

  // Подсчет миссий по статусам через filter
  const activeMissions = missions.filter((m) => m.status === 'In Progress').length;
  const completedMissions = missions.filter((m) => m.status === 'Completed').length;

  return (
    <section className="stats-grid">
      <div className="stat-card">
        <span className="stat-label">Всего кораблей</span>
        <strong className="stat-value">{ships.length}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Активные миссии</span>
        <strong className="stat-value">{activeMissions}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Завершённые миссии</span>
        <strong className="stat-value">{completedMissions}</strong>
      </div>
      <div className="stat-card" style={{ backgroundColor: '#ff0000' }}>
        <span className="stat-label">Среднее топливо</span>
        <strong className="stat-value">{averageFuel}л</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Общий экипаж</span>
        <strong className="stat-value">{totalCrew} чел.</strong>
      </div>
    </section>
  );
}