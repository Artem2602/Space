import type { Mission, MissionStatus } from '../types/space';
import { MissionCard } from './MissionCard';

interface MissionBoardProps {
  missions: Mission[];
  onUpdateMissionStatus: (missionId: string, newStatus: MissionStatus) => void;
}

export function MissionBoard({ missions, onUpdateMissionStatus }: MissionBoardProps) {
  return (
    <section className="panel">
      <h2>Космические миссии</h2>
      <div className="missions-list">
        {missions.map((mission) => (
          <MissionCard
            key={mission.id}
            mission={mission}
            onStatusChange={onUpdateMissionStatus}
          />
        ))}
      </div>
    </section>
  );
}