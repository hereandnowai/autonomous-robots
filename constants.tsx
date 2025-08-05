import React from 'react';
import { Robot, RobotStatus, RobotType } from './types';

export const INITIAL_ROBOTS: Robot[] = [
  {
    id: 'amr-001',
    name: 'Pathfinder 1',
    type: RobotType.AMR,
    status: RobotStatus.Active,
    batteryLevel: 88,
    currentTask: { id: 't-01', name: 'Material Transport', description: 'Transporting silicon wafers from Station A to Assembly Line 3.' },
    location: 'Warehouse Section A',
  },
  {
    id: 'arm-001',
    name: 'Dexter',
    type: RobotType.RoboticArm,
    status: RobotStatus.Idle,
    currentTask: null,
    location: 'Assembly Line 1',
  },
  {
    id: 'amr-002',
    name: 'Rover-X',
    type: RobotType.AMR,
    status: RobotStatus.Charging,
    batteryLevel: 22,
    currentTask: null,
    location: 'Charging Bay 3',
  },
  {
    id: 'arm-002',
    name: 'Cyclops',
    type: RobotType.RoboticArm,
    status: RobotStatus.Error,
    currentTask: { id: 't-02', name: 'Component Welding', description: 'Welding chassis components for model G-12.' },
    errorLog: 'ERROR_CODE: 502 - Actuator joint C failed to achieve target pressure. Hydraulic fluid levels are nominal. Suspect sensor malfunction.',
    location: 'Welding Station 2',
  },
    {
    id: 'amr-003',
    name: 'Courier',
    type: RobotType.AMR,
    status: RobotStatus.Idle,
    batteryLevel: 95,
    currentTask: null,
    location: 'Staging Area',
  },
  {
    id: 'arm-003',
    name: 'Precision-Hand',
    type: RobotType.RoboticArm,
    status: RobotStatus.Active,
    currentTask: { id: 't-03', name: 'Microchip Placement', description: 'Placing CPUs onto motherboards.' },
    location: 'Clean Room B',
  },
];

export const ICONS = {
  amr: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  roboticArm: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>,
  close: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>,
  ai: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" /></svg>,
  robot: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V3m0 18v-3M5.636 5.636l1.414 1.414m10.606 10.606l-1.414-1.414M18.364 5.636l-1.414 1.414M5.636 18.364l1.414-1.414M9 12a3 3 0 116 0 3 3 0 01-6 0z" /></svg>,
};

export const SOCIAL_ICONS = {
  blog: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
  linkedin: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-2.199 1.561-4.049 3.492-4.049 2.054 0 3.512 1.899 3.512 4.639v7.809h4.988v-10.131c0-4.87-2.72-7.87-6.5-7.87-3.3 0-5.16 1.77-6.002 3.425z" /></svg>,
  instagram: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>,
  github: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>,
  x: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H4.83l4.744 6.343L14.444 2.25h3.8zm-2.42 17.54h1.693L7.042 4.027H5.216l10.608 15.763z" /></svg>,
  youtube: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg>,
};