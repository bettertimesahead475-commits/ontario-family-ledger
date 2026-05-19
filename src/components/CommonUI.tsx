import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ActionItem } from '../constants';

export const Badge = React.memo(({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`inline-flex items-center gap-2 border border-gold text-gold-lt text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-full bg-gold/10 ${className}`}>
    <span className="w-1.5 h-1.5 bg-gold-lt rounded-full animate-pulse" />
    {children}
  </div>
));
Badge.displayName = 'Badge';

export const Button = React.memo(({ children, variant = 'gold', onClick, className = "", icon }: { 
  children: React.ReactNode, 
  variant?: 'gold' | 'ghost' | 'unlock',
  onClick?: () => void,
  className?: string,
  icon?: React.ReactNode
}) => {
  const base = "font-sans font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer";
  const variants = {
    gold: "bg-linear-to-br from-gold to-gold-lt text-ink hover:shadow-lg hover:shadow-gold/40 active:scale-95 py-4 px-10 text-base",
    ghost: "bg-transparent text-txt-2 border border-white/10 hover:text-txt hover:border-txt-2 py-2.5 px-6 text-[13px]",
    unlock: "bg-linear-to-br from-gold to-gold-lt text-ink hover:scale-[1.02] py-3 px-5 text-sm"
  };

  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      {icon}
    </button>
  );
});
Button.displayName = 'Button';

export const CheckItem = React.memo(({ item, isDone, onToggle }: { 
  item: ActionItem, 
  isDone: boolean, 
  onToggle: (id: string) => void 
}) => (
  <div 
    onClick={() => onToggle(item.id)}
    className={`group flex items-start gap-4 p-5 rounded-xl border cursor-pointer transition-all duration-200
      ${isDone 
        ? 'bg-green/5 border-green/30' 
        : 'bg-ink-2 border-white/5 hover:border-white/20'
      }
    `}
  >
    <div className={`mt-1 h-5 w-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors
      ${isDone ? 'bg-green-lt border-green-lt' : 'border-txt-3 group-hover:border-txt-2'}
    `}>
      {isDone && <CheckCircle2 className="text-ink" size={14} />}
    </div>
    
    <div className="grow">
      <div className="flex flex-wrap items-center gap-3 mb-1">
        <span className={`text-[14px] font-semibold transition-colors ${isDone ? 'text-txt-3 line-through' : 'text-txt'}`}>
          {item.title}
        </span>
        <span className={`text-[10px] font-bold tracking-tighter px-2 py-0.5 rounded-sm border
          ${item.tag === 'URGENT' ? 'bg-red/10 border-red text-red-lt' : item.tag === 'LEGAL' ? 'bg-gold/10 border-gold text-gold-lt' : item.tag === 'DOCUMENT' ? 'bg-blue-400/10 border-blue-400 text-blue-400' : 'bg-white/5 border-white/20 text-txt-3'}
        `}>
          {item.tag}
        </span>
      </div>
      <p className={`text-[12px] leading-relaxed transition-colors ${isDone ? 'text-txt-3/50' : 'text-txt-3'}`}>
        {item.note}
      </p>
    </div>
  </div>
), (prev, next) => {
  return prev.isDone === next.isDone && prev.item.id === next.item.id;
});
CheckItem.displayName = 'CheckItem';
