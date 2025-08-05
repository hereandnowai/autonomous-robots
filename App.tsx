import React, { useState, useCallback } from 'react';
import { Robot, Task, RobotStatus } from './types';
import { INITIAL_ROBOTS, ICONS, SOCIAL_ICONS } from './constants';
import RobotCard from './components/RobotCard';
import RobotDetailsModal from './components/RobotDetailsModal';
import TaskCreationModal from './components/TaskCreationModal';
import StatCard from './components/StatCard';

const App: React.FC = () => {
  const [robots, setRobots] = useState<Robot[]>(INITIAL_ROBOTS);
  const [selectedRobot, setSelectedRobot] = useState<Robot | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskTargetRobotId, setTaskTargetRobotId] = useState<string | null>(null);

  const socialLinks = [
    { name: 'Blog', url: 'https://hereandnowai.com/blog', icon: SOCIAL_ICONS.blog },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/hereandnowai/', icon: SOCIAL_ICONS.linkedin },
    { name: 'Instagram', url: 'https://instagram.com/hereandnow_ai', icon: SOCIAL_ICONS.instagram },
    { name: 'GitHub', url: 'https://github.com/hereandnowai', icon: SOCIAL_ICONS.github },
    { name: 'X', url: 'https://x.com/hereandnow_ai', icon: SOCIAL_ICONS.x },
    { name: 'YouTube', url: 'https://youtube.com/@hereandnow_ai', icon: SOCIAL_ICONS.youtube },
  ];

  const handleSelectRobot = useCallback((robot: Robot) => {
    setSelectedRobot(robot);
  }, []);

  const handleCloseDetails = useCallback(() => {
    setSelectedRobot(null);
  }, []);

  const handleOpenTaskModal = useCallback(() => {
    setTaskTargetRobotId(null);
    setIsTaskModalOpen(true);
  }, []);

  const handleAssignTaskFromDetails = useCallback((robotId: string) => {
    setSelectedRobot(null); // Close details modal
    setTaskTargetRobotId(robotId);
    setIsTaskModalOpen(true);
  }, []);

  const handleCloseTaskModal = useCallback(() => {
    setIsTaskModalOpen(false);
    setTaskTargetRobotId(null);
  }, []);
  
  const handleTaskCreate = useCallback((robotId: string, task: Task) => {
    setRobots(prevRobots =>
      prevRobots.map(robot =>
        robot.id === robotId
          ? { ...robot, currentTask: task, status: RobotStatus.Active }
          : robot
      )
    );
    setIsTaskModalOpen(false);
  }, []);

  const stats = {
    total: robots.length,
    active: robots.filter(r => r.status === RobotStatus.Active).length,
    idle: robots.filter(r => r.status === RobotStatus.Idle).length,
    error: robots.filter(r => r.status === RobotStatus.Error).length,
  };

  return (
    <div className="min-h-screen bg-brand-primary text-brand-text-primary flex flex-col">
      <header className="bg-brand-secondary border-b border-brand-border p-4 shadow-lg">
        <div className="container mx-auto flex items-center space-x-4">
            <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" alt="HERE AND NOW AI Logo" className="h-10"/>
            <h1 className="text-xl font-bold">Autonomous Robots</h1>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-6 flex-grow">
        {/* Stats Section */}
        <section className="mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total Robots" value={stats.total} icon={ICONS.robot} color="#FFDF00"/>
                <StatCard title="Active" value={stats.active} icon={<div className="w-6 h-6"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 00-9 0v3.75M13.5 10.5h1.875a4.5 4.5 0 010 9H6.75a4.5 4.5 0 010-9H8.625" /></svg></div>} color="#4CAF50"/>
                <StatCard title="Idle" value={stats.idle} icon={<div className="w-6 h-6"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>} color="#FFC107"/>
                <StatCard title="Errors" value={stats.error} icon={<div className="w-6 h-6"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" /></svg></div>} color="#F44336"/>
            </div>
        </section>

        {/* Robot Fleet Section */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold">Robot Fleet</h2>
            <button 
              onClick={handleOpenTaskModal}
              className="bg-brand-accent text-brand-text-accent font-bold py-2 px-4 rounded-md hover:opacity-90 transition-opacity"
            >
              + Create Task
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {robots.map(robot => (
              <RobotCard key={robot.id} robot={robot} onSelect={handleSelectRobot} />
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-brand-secondary border-t border-brand-border p-6 text-center text-brand-text-secondary">
        <div className="container mx-auto">
            <div className="flex justify-center items-center space-x-6 mb-4">
                {socialLinks.map(social => (
                    <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name} className="text-brand-text-secondary hover:text-brand-accent transition-colors">
                        {social.icon}
                    </a>
                ))}
            </div>
            <p className="font-semibold italic text-sm">"designed with passion for innovation"</p>
            <p className="mt-2 text-xs">&copy; {new Date().getFullYear()} HERE AND NOW AI - Artificial Intelligence Research Institute</p>
            <p className="mt-2 text-xs">Developed by muni chandra</p>
        </div>
      </footer>

      <RobotDetailsModal 
        robot={selectedRobot} 
        onClose={handleCloseDetails} 
        onAssignTask={handleAssignTaskFromDetails}
      />
      
      <TaskCreationModal 
        isOpen={isTaskModalOpen}
        onClose={handleCloseTaskModal}
        onTaskCreate={handleTaskCreate}
        robots={robots.filter(r => r.status !== RobotStatus.Error)}
        targetRobotId={taskTargetRobotId}
      />
    </div>
  );
};

export default App;