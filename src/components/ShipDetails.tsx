import { type ChangeEvent } from 'react';
import type { Ship, ShipStatus } from '../types/space';

interface ShipDetailsProps {
  ship: Ship;
  onUpdateShip: (updatedShip: Ship) => void;
  onClose: () => void;
}

export function ShipDetails({ ship, onUpdateShip, onClose }: ShipDetailsProps) {
  // Изменение топлива в границах от 0 до 100
  function changeFuel(amount: number) {
    let newFuel = ship.fuel + amount;
    if (newFuel > 100) newFuel = 100;
    if (newFuel < 0) newFuel = 0;

    const updated: Ship = {
      id: ship.id,
      name: ship.name,
      type: ship.type,
      crew: ship.crew,
      maxCapacity: ship.maxCapacity,
      fuel: newFuel,
      status: ship.status,
      currentMission: ship.currentMission,
    };

    onUpdateShip(updated);
  }

  // Изменение экипажа в границах от 0 до maxCapacity
  function changeCrew(amount: number) {
    let newCrew = ship.crew + amount;
    if (newCrew > ship.maxCapacity) newCrew = ship.maxCapacity;
    if (newCrew < 0) newCrew = 0;

    const updated: Ship = {
      id: ship.id,
      name: ship.name,
      type: ship.type,
      crew: newCrew,
      maxCapacity: ship.maxCapacity,
      fuel: ship.fuel,
      status: ship.status,
      currentMission: ship.currentMission,
    };

    onUpdateShip(updated);
  }

  // Смена состояния корабля
  function changeStatus(e: ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value as ShipStatus;
    const updated: Ship = {
      id: ship.id,
      name: ship.name,
      type: ship.type,
      crew: ship.crew,
      maxCapacity: ship.maxCapacity,
      fuel: ship.fuel,
      status: newStatus,
      currentMission: ship.currentMission,
    };

    onUpdateShip(updated);
  }

  // Смена текущей миссии
  function changeMission(e: ChangeEvent<HTMLInputElement>) {
    const updated: Ship = {
      id: ship.id,
      name: ship.name,
      type: ship.type,
      crew: ship.crew,
      maxCapacity: ship.maxCapacity,
      fuel: ship.fuel,
      status: ship.status,
      currentMission: e.target.value,
    };

    onUpdateShip(updated);
  }

  return (
    <div className="panel ship-details-panel">
      <div className="details-header">
        <h3>Управление: {ship.name}</h3>
        <button className="btn-close" onClick={onClose}>✕</button>
      </div>

      <div className="control-group">
        <label>Топливо ({ship.fuel}%):</label>
        <div className="btn-row">
          <button onClick={() => changeFuel(-10)} disabled={ship.fuel <= 0}>-10%</button>
          <button onClick={() => changeFuel(10)} disabled={ship.fuel >= 100}>+10%</button>
        </div>
      </div>

      <div className="control-group">
        <label>Экипаж ({ship.crew} / {ship.maxCapacity}):</label>
        <div className="btn-row">
          <button onClick={() => changeCrew(-1)} disabled={ship.crew <= 0}>-1 чел.</button>
          <button onClick={() => changeCrew(1)} disabled={ship.crew >= ship.maxCapacity}>+1 чел.</button>
        </div>
      </div>

      <div className="control-group">
        <label>Состояние корабля:</label>
        <select value={ship.status} onChange={changeStatus}>
          <option value="Operational">Operational</option>
          <option value="Maintenance Required">Maintenance Required</option>
          <option value="Damaged">Damaged</option>
        </select>
      </div>

      <div className="control-group">
        <label>Текущая миссия:</label>
        <input
          type="text"
          value={ship.currentMission}
          onChange={changeMission}
          placeholder="Название миссии..."
        />
      </div>
    </div>
  );
}