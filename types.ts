
export enum RobotType {
  AMR = 'AMR',
  RoboticArm = 'Robotic Arm',
}

export enum RobotStatus {
  Idle = 'Idle',
  Active = 'Active',
  Error = 'Error',
  Charging = 'Charging',
}

export interface Task {
  id: string;
  name: string;
  description: string;
}

export interface Robot {
  id: string;
  name: string;
  type: RobotType;
  status: RobotStatus;
  batteryLevel?: number; // Optional, only for AMRs
  currentTask: Task | null;
  errorLog?: string;
  location?: string; 
}
