import { useState, type FormEvent } from 'react';
import type { Mission, DangerLevel } from '../types/space';

interface MissionRegistrationProps {
  onAddMission: (newMission: Mission) => void;
}

export function MissionRegistration({ onAddMission }: MissionRegistrationProps) {
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [dangerLevel, setDangerLevel] = useState<DangerLevel>('Low');
  const [requiredCrew, setRequiredCrew] = useState(5);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // Проверка обязательных полей
    if (!title.trim()) {
      setError('Название миссии не может быть пустым.');
      return;
    }
    if (!destination.trim()) {
      setError('Укажите планету назначения.');
      return;
    }
    if (requiredCrew < 1) {
      setError('Необходимый экипаж должен быть больше 0.');
      return;
    }

    const newMission: Mission = {
      id: `m-${Date.now()}`,
      title: title.trim(),
      destination: destination.trim(),
      dangerLevel: dangerLevel,
      requiredCrew: requiredCrew,
      status: 'Planned',
    };

    onAddMission(newMission);

    // Очистка формы
    setTitle('');
    setDestination('');
    setDangerLevel('Low');
    setRequiredCrew(5);
    setError(null);
  }

  return (
    <section className="panel">
      <h2>Новая космическая миссия</h2>
      <form className="reg-form" onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}

        <div className="form-group">
          <label>Название миссии *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Например: Разведка Титана"
          />
        </div>

        <div className="form-group">
          <label>Планета назначения *</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Например: Титан"
          />
        </div>

        <div className="form-row-two">
          <div className="form-group">
            <label>Уровень опасности</label>
            <select
              value={dangerLevel}
              onChange={(e) => setDangerLevel(e.target.value as DangerLevel)}
            >
              <option value="Low">Low (Низкий)</option>
              <option value="Medium">Medium (Средний)</option>
              <option value="High">High (Высокий)</option>
              <option value="Extreme">Extreme (Экстремальный)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Необходимый экипаж</label>
            <input
              type="number"
              min={1}
              value={requiredCrew}
              onChange={(e) => setRequiredCrew(Number(e.target.value))}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary">
          Add Mission
        </button>
      </form>
    </section>
  );
}