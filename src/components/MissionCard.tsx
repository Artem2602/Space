import type { Mission, MissionStatus } from '../types/space';

interface MissionCardProps {
  mission: Mission;
  onStatusChange: (missionId: string, newStatus: MissionStatus) => void;
}

export function MissionCard({ mission, onStatusChange }: MissionCardProps) {
  return (
    <div className={`mission-card mission-${mission.status.toLowerCase().replace(' ', '-')}`}>
      <div className="mission-header">
        <h4>{mission.title}</h4>
        <span className={`danger-badge danger-${mission.dangerLevel.toLowerCase()}`}>
          Риск: {mission.dangerLevel}
        </span>
      </div>

      <p>Планета: <strong>{mission.destination}</strong></p>
      <p>Требуемый экипаж: {mission.requiredCrew} чел.</p>

      <div className="mission-footer">
        <label>Статус:</label>
        <select
          value={mission.status}
          onChange={(e) => onStatusChange(mission.id, e.target.value as MissionStatus)}
        >
          <option value="Planned">Planned</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
          <option value="Failed">Failed</option>
        </select>
      </div>
    </div>
  );
}