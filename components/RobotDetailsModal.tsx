import React, { useState, useCallback } from 'react';
import { Robot, RobotStatus, RobotType } from '../types';
import { ICONS } from '../constants';
import StatusBadge from './StatusBadge';
import Spinner from './Spinner';
import { diagnoseError } from '../services/geminiService';

interface RobotDetailsModalProps {
  robot: Robot | null;
  onClose: () => void;
  onAssignTask: (robotId: string) => void;
}

const RobotDetailsModal: React.FC<RobotDetailsModalProps> = ({ robot, onClose, onAssignTask }) => {
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<string | null>(null);

  const handleDiagnose = useCallback(async () => {
    if (!robot || !robot.errorLog) return;
    setIsDiagnosing(true);
    setDiagnosis(null);
    const result = await diagnoseError(robot.name, robot.errorLog);
    setDiagnosis(result);
    setIsDiagnosing(false);
  }, [robot]);

  if (!robot) return null;
  
  const getIcon = (type: RobotType) => {
    return type === RobotType.AMR ? ICONS.amr : ICONS.roboticArm;
  };

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50 transition-opacity"
        onClick={onClose}
    >
      <div 
        className="bg-brand-secondary rounded-lg border border-brand-border shadow-xl w-full max-w-2xl transform transition-all"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6 border-b border-brand-border flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="text-brand-accent text-2xl">{getIcon(robot.type)}</span>
            <div>
              <h2 className="text-2xl font-bold text-brand-text-primary">{robot.name}</h2>
              <p className="text-brand-text-secondary">{robot.type}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-brand-text-secondary hover:text-white transition-colors">{ICONS.close}</button>
        </div>
        
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-brand-text-primary mb-2">Status</h4>
              <StatusBadge status={robot.status} />
            </div>
            <div>
              <h4 className="font-bold text-brand-text-primary mb-2">Location</h4>
              <p className="text-brand-text-secondary">{robot.location}</p>
            </div>
            <div className="col-span-1 md:col-span-2">
              <h4 className="font-bold text-brand-text-primary mb-2">Current Task</h4>
              {robot.currentTask ? (
                <div className="bg-brand-primary p-3 rounded-md border border-brand-border">
                  <p className="font-semibold text-brand-accent">{robot.currentTask.name}</p>
                  <p className="text-brand-text-secondary text-sm mt-1">{robot.currentTask.description}</p>
                </div>
              ) : (
                <p className="text-brand-text-secondary italic">No active task.</p>
              )}
            </div>
            {robot.type === RobotType.AMR && robot.batteryLevel !== undefined && (
              <div>
                <h4 className="font-bold text-brand-text-primary mb-2">Battery</h4>
                 <p className="text-brand-text-secondary">{robot.batteryLevel}%</p>
              </div>
            )}
            
            {robot.status === RobotStatus.Error && (
              <div className="col-span-1 md:col-span-2">
                <h4 className="font-bold text-red-500 mb-2">Error Log</h4>
                <p className="bg-brand-primary p-3 rounded-md border border-brand-border text-red-400 font-mono text-sm">{robot.errorLog}</p>
                <div className="mt-4">
                  <button 
                    onClick={handleDiagnose}
                    disabled={isDiagnosing}
                    className="w-full flex items-center justify-center bg-brand-accent text-brand-text-accent font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isDiagnosing ? (
                      <>
                        <Spinner size="sm" />
                        <span className="ml-2">Diagnosing...</span>
                      </>
                    ) : (
                      <>
                        {ICONS.ai}
                        <span className="ml-2">Diagnose with AI</span>
                      </>
                    )}
                  </button>
                </div>
                {diagnosis && (
                  <div className="mt-4 p-4 bg-brand-primary rounded-md border border-brand-border">
                    <h5 className="font-bold text-brand-accent mb-2">AI Diagnosis Result</h5>
                    <div className="text-brand-text-secondary whitespace-pre-wrap">{diagnosis}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="p-6 bg-brand-primary rounded-b-lg border-t border-brand-border">
           <button 
            onClick={() => onAssignTask(robot.id)}
            className="w-full bg-status-green text-white font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity"
           >
            Assign New Task
           </button>
        </div>
      </div>
    </div>
  );
};

export default RobotDetailsModal;