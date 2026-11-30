import type { Ship, Mission } from '../types/space';

// Начальный список кораблей
export const INITIAL_SHIPS: Ship[] = [
  {
    id: 'ship-1',
    name: 'USS Horizon',
    type: 'Explorer',
    crew: 12,
    maxCapacity: 15,
    fuel: 85,
    status: 'Operational',
    currentMission: 'Kepler-186f Survey',
  },
  {
    id: 'ship-2',
    name: 'Ares Vanguard',
    type: 'Destroyer',
    crew: 40,
    maxCapacity: 40,
    fuel: 15,
    status: 'Operational',
    currentMission: 'Asteroid Belt Patrol',
  },
  {
    id: 'ship-3',
    name: 'Titan Hauler',
    type: 'Transporter',
    crew: 6,
    maxCapacity: 10,
    fuel: 60,
    status: 'Maintenance Required',
    currentMission: 'Mars Colony Supply',
  },
  {
    id: 'ship-4',
    name: 'Curiosity Lab IX',
    type: 'Research',
    crew: 0,
    maxCapacity: 8,
    fuel: 95,
    status: 'Damaged',
    currentMission: 'Europa Ice Core Analysis',
  },
];

// Начальный список миссий
export const INITIAL_MISSIONS: Mission[] = [
  {
    id: 'm-1',
    title: 'Kepler-186f Survey',
    destination: 'Kepler-186f',
    dangerLevel: 'Medium',
    requiredCrew: 10,
    status: 'In Progress',
  },
  {
    id: 'm-2',
    title: 'Mars Colony Supply',
    destination: 'Mars',
    dangerLevel: 'Low',
    requiredCrew: 5,
    status: 'Completed',
  },
  {
    id: 'm-3',
    title: 'Black Hole Event Horizon',
    destination: 'Cygnus X-1',
    dangerLevel: 'Extreme',
    requiredCrew: 25,
    status: 'Planned',
  },
];