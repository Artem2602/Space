import { useState, useEffect } from 'react';
import type { Ship, Mission, MissionStatus } from './types/space';
import { INITIAL_SHIPS, INITIAL_MISSIONS } from './data/initialData';
import { Header } from './components/Header';
import { FleetStatistics } from './components/FleetStatistics';
import { SpaceFleet } from './components/SpaceFleet';
import { ShipRegistration } from './components/ShipRegistration';
import { MissionRegistration } from './components/MissionRegistration';
import { MissionBoard } from './components/MissionBoard';
import { AlertSystem } from './components/AlertSystem';
import './App.css';

const SHIPS_STORAGE_KEY = 'space_fleet_ships';
const MISSIONS_STORAGE_KEY = 'space_fleet_missions';

export function App() {
  const [ships, setShips] = useState<Ship[]>(() => {
    const saved = localStorage.getItem(SHIPS_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved) as Ship[];
    }
    return INITIAL_SHIPS;
  });

  const [missions, setMissions] = useState<Mission[]>(() => {
    const saved = localStorage.getItem(MISSIONS_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved) as Mission[];
    }
    return INITIAL_MISSIONS;
  });

  useEffect(() => {
    localStorage.setItem(SHIPS_STORAGE_KEY, JSON.stringify(ships));
  }, [ships]);

  useEffect(() => {
    localStorage.setItem(MISSIONS_STORAGE_KEY, JSON.stringify(missions));
  }, [missions]);

  // Добавление нового корабля
  function handleRegisterShip(newShip: Ship) {
    const updatedList = [newShip, ...ships];
    setShips(updatedList);
  }

  // Добавление новой миссии
  function handleAddMission(newMission: Mission) {
    const updatedList = [newMission, ...missions];
    setMissions(updatedList);
  }

  // Обновление характеристик корабля
  function handleUpdateShip(updatedShip: Ship) {
    const updatedList: Ship[] = [];

    for (let i = 0; i < ships.length; i++) {
      if (ships[i].id === updatedShip.id) {
        updatedList.push(updatedShip);
      } else {
        updatedList.push(ships[i]);
      }
    }

    setShips(updatedList);
  }

  // Изменение статуса миссии
  function handleUpdateMissionStatus(missionId: string, newStatus: MissionStatus) {
    const updatedMissions: Mission[] = [];

    for (let i = 0; i < missions.length; i++) {
      const current = missions[i];
      if (current.id === missionId) {
        const changedMission: Mission = {
          id: current.id,
          title: current.title,
          destination: current.destination,
          dangerLevel: current.dangerLevel,
          requiredCrew: current.requiredCrew,
          status: newStatus,
        };
        updatedMissions.push(changedMission);
      } else {
        updatedMissions.push(current);
      }
    }

    setMissions(updatedMissions);
  }

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <FleetStatistics ships={ships} missions={missions} />
        <AlertSystem ships={ships} />

        <div className="dashboard-grid">
          <div className="left-column">
            <SpaceFleet ships={ships} onUpdateShip={handleUpdateShip} />
          </div>

          <div className="right-column">
            <ShipRegistration onRegisterShip={handleRegisterShip} />
            <MissionRegistration onAddMission={handleAddMission} />
            <MissionBoard
              missions={missions}
              onUpdateMissionStatus={handleUpdateMissionStatus}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;