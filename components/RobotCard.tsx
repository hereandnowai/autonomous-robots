
import React from 'react';
import { Robot, RobotType } from '../types';
import { ICONS } from '../constants';
import StatusBadge from './StatusBadge';

interface RobotCardProps {
  robot: Robot;
  onSelect: (robot: Robot) => void;
}

const RobotCard: React.FC<RobotCardProps> = ({ robot, onSelect }) => {
  const getIcon = (type: RobotType) => {
    return type === RobotType.AMR ? ICONS.amr : ICONS.roboticArm;
  };

  const getBatteryColor = (level: number) => {
    if (level > 50) return 'bg-status-green';
    if (level > 20) return 'bg-status-yellow';
    return 'bg-status-red';
  };

  return (
    <div 
      onClick={() => onSelect(robot)}
      className="bg-brand-secondary border border-brand-border rounded-lg p-4 cursor-pointer hover:border-brand-accent transition-colors duration-200 flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-3">
            <span className="text-brand-accent">{getIcon(robot.type)}</span>
            <h3 className="font-bold text-lg text-brand-text-primary">{robot.name}</h3>
          </div>
          <StatusBadge status={robot.status} />
        </div>
        <p className="text-sm text-brand-text-secondary mt-2">{robot.type}</p>
        <div className="mt-4 text-sm space-y-2">
            <p className="text-brand-text-secondary">Task: <span className="text-brand-text-primary font-medium">{robot.currentTask?.name || 'None'}</span></p>
            <p className="text-brand-text-secondary">Location: <span className="text-brand-text-primary font-medium">{robot.location}</span></p>
        </div>
      </div>
      {robot.type === RobotType.AMR && robot.batteryLevel !== undefined && (
        <div className="mt-4">
          <div className="flex justify-between text-xs text-brand-text-secondary mb-1">
            <span>Battery</span>
            <span>{robot.batteryLevel}%</span>
          </div>
          <div className="w-full bg-brand-border rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${getBatteryColor(robot.batteryLevel)}`} 
              style={{ width: `${robot.batteryLevel}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RobotCard;
