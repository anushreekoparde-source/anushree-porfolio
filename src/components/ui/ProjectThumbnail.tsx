import React, { useState } from 'react';
import {
  Globe,
  CloudSun,
  GraduationCap,
  CheckSquare,
  Link2,
  ShieldCheck,
  FileText,
  Timer,
  ArrowLeftRight,
  HelpCircle,
  Receipt,
  Braces,
  Brain,
  FileSearch,
  Hand,
  UserCheck,
  Wallet,
  BookOpen,
  Stethoscope,
  Compass,
} from 'lucide-react';

interface ProjectThumbnailProps {
  src?: string;
  alt: string;
  iconName: string;
  category: 'minor' | 'major';
  className?: string;
  imgClassName?: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  SunCloud: CloudSun,
  GraduationCap,
  CheckSquare,
  Link2,
  ShieldCheck,
  FileText,
  Timer,
  ArrowLeftRight,
  HelpCircle,
  Receipt,
  Braces,
  Brain,
  FileSearch,
  Hand,
  UserCheck,
  Wallet,
  BookOpen,
  Stethoscope,
  Compass,
};

export const ProjectThumbnail: React.FC<ProjectThumbnailProps> = ({
  src,
  alt,
  iconName,
  category,
  className = 'w-full h-full',
  imgClassName = 'w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105',
}) => {
  const [hasError, setHasError] = useState(false);
  const Icon = iconMap[iconName] || Globe;

  if (!src || hasError) {
    const isMajor = category === 'major';
    return (
      <div
        className={`${className} relative flex flex-col items-center justify-center p-4 overflow-hidden select-none ${
          isMajor
            ? 'bg-gradient-to-br from-blue-50 via-white to-yellow-50'
            : 'bg-gradient-to-br from-yellow-50 via-white to-blue-50'
        }`}
      >
        {/* Subtle architectural grid pattern */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(37, 99, 235, 0.18) 1px, transparent 0)',
            backgroundSize: '18px 18px',
          }}
        />
        <div
          className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm border ${
            isMajor
              ? 'bg-blue-600 text-white border-blue-700'
              : 'bg-yellow-400 text-slate-900 border-yellow-500/50'
          } transition-transform duration-300 group-hover:scale-105`}
        >
          <Icon className="w-6 h-6" />
        </div>
        <span className="relative z-10 mt-2.5 text-xs font-semibold text-slate-800 text-center line-clamp-1 max-w-[90%]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={imgClassName}
    />
  );
};
