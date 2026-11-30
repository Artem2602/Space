export type ShipType = 'Explorer' | 'Destroyer' | 'Transporter' | 'Research';
export type ShipStatus = 'Operational' | 'Maintenance Required' | 'Damaged';
export type FilterOption = 'All' | 'Explorer' | 'Destroyer' | 'Transporter' | 'Maintenance' | 'LowFuel';

export interface Ship {
  id: string;
  name: string;
  type: ShipType;
  crew: number;
  maxCapacity: number;
  fuel: number;
  status: ShipStatus;
  currentMission: string;
}

export type MissionStatus = 'Planned' | 'In Progress' | 'Completed' | 'Failed';
export type DangerLevel = 'Low' | 'Medium' | 'High' | 'Extreme';

export interface Mission {
  id: string;
  title: string;
  destination: string;
  dangerLevel: DangerLevel;
  requiredCrew: number;
  status: MissionStatus;
}

export interface AlertItem {
  id: string;
  shipName: string;
  message: string;
  severity: 'warning' | 'critical';
}