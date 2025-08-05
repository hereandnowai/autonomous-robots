import React, { useState, useCallback, useEffect } from 'react';
import { Robot, Task } from '../types';
import { ICONS } from '../constants';
import { generateTaskDescription } from '../services/geminiService';
import Spinner from './Spinner';

interface TaskCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTaskCreate: (robotId: string, task: Task) => void;
  robots: Robot[];
  targetRobotId?: string | null;
}

const TaskCreationModal: React.FC<TaskCreationModalProps> = ({ isOpen, onClose, onTaskCreate, robots, targetRobotId }) => {
  const [taskName, setTaskName] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [selectedRobotId, setSelectedRobotId] = useState<string>(targetRobotId || '');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (targetRobotId) {
      setSelectedRobotId(targetRobotId);
    }
  }, [targetRobotId]);

  const handleGenerateDesc = useCallback(async () => {
    if (!taskName) return;
    setIsGenerating(true);
    const description = await generateTaskDescription(taskName);
    setTaskDescription(description);
    setIsGenerating(false);
  }, [taskName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName || !taskDescription || !selectedRobotId) {
      alert("Please fill all fields and select a robot.");
      return;
    }
    const newTask: Task = {
      id: `task-${Date.now()}`,
      name: taskName,
      description: taskDescription,
    };
    onTaskCreate(selectedRobotId, newTask);
    // Reset form
    setTaskName('');
    setTaskDescription('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
      <div className="bg-brand-secondary rounded-lg border border-brand-border shadow-xl w-full max-w-lg"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6 border-b border-brand-border flex justify-between items-center">
          <h2 className="text-2xl font-bold text-brand-text-primary">Create New Task</h2>
          <button onClick={onClose} className="text-brand-text-secondary hover:text-white transition-colors">{ICONS.close}</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="taskName" className="block text-sm font-medium text-brand-text-secondary mb-1">Task Name</label>
              <input 
                type="text"
                id="taskName"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                className="w-full bg-brand-primary border border-brand-border rounded-md px-3 py-2 text-brand-text-primary focus:outline-none focus:ring-2 focus:ring-brand-accent"
                placeholder="e.g., Weld Chassis Frame"
                required
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="taskDescription" className="block text-sm font-medium text-brand-text-secondary">Description</label>
                <button 
                  type="button"
                  onClick={handleGenerateDesc}
                  disabled={!taskName || isGenerating}
                  className="text-xs flex items-center text-brand-accent hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
                >
                  {isGenerating ? <Spinner size="sm"/> : ICONS.ai}
                  <span className="ml-1">{isGenerating ? 'Generating...' : 'Generate with AI'}</span>
                </button>
              </div>
              <textarea
                id="taskDescription"
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                rows={3}
                className="w-full bg-brand-primary border border-brand-border rounded-md px-3 py-2 text-brand-text-primary focus:outline-none focus:ring-2 focus:ring-brand-accent"
                placeholder="Describe the task or use AI to generate it."
                required
              />
            </div>
             <div>
              <label htmlFor="robotSelect" className="block text-sm font-medium text-brand-text-secondary mb-1">Assign to Robot</label>
              <select
                id="robotSelect"
                value={selectedRobotId}
                onChange={(e) => setSelectedRobotId(e.target.value)}
                className="w-full bg-brand-primary border border-brand-border rounded-md px-3 py-2 text-brand-text-primary focus:outline-none focus:ring-2 focus:ring-brand-accent"
                required
              >
                <option value="" disabled>Select a robot</option>
                {robots.map(robot => (
                  <option key={robot.id} value={robot.id}>{robot.name} ({robot.type})</option>
                ))}
              </select>
            </div>
          </div>
          <div className="p-6 bg-brand-primary rounded-b-lg border-t border-brand-border">
            <button
              type="submit"
              className="w-full bg-brand-accent text-brand-text-accent font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!taskName || !taskDescription || !selectedRobotId}
            >
              Create and Assign Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskCreationModal;