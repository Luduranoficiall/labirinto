import React from 'react';
import { Direction } from '../types/game';

interface VirtualControlsProps {
  onMove: (dir: Direction) => void;
  onAction: () => void;
  showActionButton: boolean;
}

// Touch movement is done by dragging the conductor directly on the board
// (pointer handlers in App.tsx calling GameEngine.dragTowards). The old
// on-screen D-pad was removed: on phones it overlapped the HUD dock and
// the bottom rows of the board. Special-mechanic actions (Space) already
// have their own button in the HUD dock, so nothing is rendered here.
export const VirtualControls: React.FC<VirtualControlsProps> = () => {
  return null;
};
