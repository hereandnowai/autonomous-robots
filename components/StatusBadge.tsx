
import React from 'react';
import { RobotStatus } from '../types';

interface StatusBadgeProps {
  status: RobotStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const statusStyles: Record<RobotStatus, string> = {
    [RobotStatus.Active]: 'bg-status-green-bg text-status-green',
    [RobotStatus.Idle]: 'bg-status-yellow-bg text-status-yellow',
    [RobotStatus.Error]: 'bg-status-red-bg text-status-red',
    [RobotStatus.Charging]: 'bg-status-blue-bg text-status-blue',
  };

  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusStyles[status]}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
