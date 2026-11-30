import { useState, type FormEvent } from 'react';
import type { Ship, ShipType } from '../types/space';

interface ShipRegistrationProps {
  onRegisterShip: (newShip: Ship) => void;
}

export function ShipRegistration({ onRegisterShip }: ShipRegistrationProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState<ShipType>('Explorer');
  const [maxCapacity, setMaxCapacity] = useState(10);
  const [crew, setCrew] = useState(5);
  const [fuel, setFuel] = useState(100);
  const [currentMission, setCurrentMission] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // Валидация полей формы
    if (!name.trim()) {
      setError('Название корабля не может быть пустым.');
      return;
    }
    if (maxCapacity < 1) {
      setError('Максимальная вместимость должна быть больше 0.');
      return;
    }
    if (crew < 0 || crew > maxCapacity) {
      setError(`Экипаж не может превышать вместимость (0–${maxCapacity}).`);
      return;
    }
    if (fuel < 0 || fuel > 100) {
      setError('Запас топлива должен быть от 0 до 100%.');
      return;
    }

    const newShip: Ship = {
      id: `ship-${Date.now()}`,
      name: name.trim(),
      type: type,
      maxCapacity: maxCapacity,
      crew: crew,
      fuel: fuel,
      status: 'Operational',
      currentMission: currentMission.trim() || 'Ожидание приказа',
    };

    onRegisterShip(newShip);

    // Очистка формы
    setName('');
    setCrew(0);
    setFuel(100);
    setCurrentMission('');
    setError(null);
  }

  return (
    <section className="panel">
      <h2>Регистрация нового корабля</h2>
      <form className="reg-form" onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}

        <div className="form-group">
          <label>Название *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="USS Enterprise"
          />
        </div>

        <div className="form-group">
          <label>Тип корабля</label>
          <select value={type} onChange={(e) => setType(e.target.value as ShipType)}>
            <option value="Explorer">Explorer (Исследовательский)</option>
            <option value="Destroyer">Destroyer (Боевой)</option>
            <option value="Transporter">Transporter (Транспортный)</option>
            <option value="Research">Research (Научная лаборатория)</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Макс. экипаж</label>
            <input
              type="number"
              min={1}
              value={maxCapacity}
              onChange={(e) => setMaxCapacity(Number(e.target.value))}
            />
          </div>

          <div className="form-group">
            <label>Нач. экипаж</label>
            <input
              type="number"
              min={0}
              value={crew}
              onChange={(e) => setCrew(Number(e.target.value))}
            />
          </div>

          <div className="form-group">
            <label>Топливо (%)</label>
            <input
              type="number"
              min={0}
              max={100}
              value={fuel}
              onChange={(e) => setFuel(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Текущая миссия</label>
          <input
            type="text"
            value={currentMission}
            onChange={(e) => setCurrentMission(e.target.value)}
            placeholder="Исследование сектора 7G"
          />
        </div>

        <button type="submit" className="btn-primary">
          Register Ship
        </button>
      </form>
    </section>
  );
}