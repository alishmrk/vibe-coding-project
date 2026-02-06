import React from 'react';
import { 
  Hourglass, 
  Settings, 
  Play, 
  Pause, 
  BarChart2, 
  Waves, 
  Volume2, 
  VolumeX
} from 'lucide-react';

export const HourglassIcon = ({ className }: { className?: string }) => <Hourglass className={className} strokeWidth={1.5} />;
export const SettingsIcon = ({ className }: { className?: string }) => <Settings className={className} strokeWidth={1.5} />;
export const PlayIcon = ({ className }: { className?: string }) => <Play className={className} fill="currentColor" strokeWidth={0} />;
export const PauseIcon = ({ className }: { className?: string }) => <Pause className={className} fill="currentColor" strokeWidth={0} />;
export const StatsIcon = ({ className }: { className?: string }) => <BarChart2 className={className} strokeWidth={1.5} />;
export const SoundIcon = ({ className, muted }: { className?: string, muted?: boolean }) => {
    return muted ? <VolumeX className={className} strokeWidth={1.5} /> : <Waves className={className} strokeWidth={1.5} />;
};
