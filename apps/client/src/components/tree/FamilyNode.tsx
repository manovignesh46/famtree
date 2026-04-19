import { memo, useState } from 'react';
import { Handle, Position } from 'reactflow';
import { UserPlus, Heart, Users, Baby } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Person } from '../../types/family';

interface FamilyNodeProps {
  data: {
    person: Person;
    onAddRelative: (type: string, person: Person) => void;
  };
}

const FamilyNode = ({ data }: FamilyNodeProps) => {
  const [showMenu, setShowMenu] = useState(false);
  const { person } = data;

  const menuItems = [
    { type: 'parent', icon: <UserPlus className="w-4 h-4" />, label: 'Add Parent', delay: 0 },
    { type: 'partner', icon: <Heart className="w-4 h-4" />, label: 'Add Partner', delay: 0.1 },
    { type: 'sibling', icon: <Users className="w-4 h-4" />, label: 'Add Sibling', delay: 0.2 },
    { type: 'child', icon: <Baby className="w-4 h-4" />, label: 'Add Child', delay: 0.3 },
  ];

  return (
    <div 
      className="relative group/node"
      onMouseEnter={() => setShowMenu(true)}
      onMouseLeave={() => setShowMenu(false)}
    >
      <AnimatePresence>
        {showMenu && (
          <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
            {menuItems.map((item, i) => {
              const angle = (i * (360 / menuItems.length)) - 90;
              const radius = 110;
              const x = Math.cos(angle * (Math.PI / 180)) * radius;
              const y = Math.sin(angle * (Math.PI / 180)) * radius;

              return (
                <motion.button
                  key={item.type}
                  initial={{ scale: 0, x: 0, y: 0, opacity: 0 }}
                  animate={{ scale: 1, x, y, opacity: 1 }}
                  exit={{ scale: 0, x: 0, y: 0, opacity: 0 }}
                  transition={{ 
                    delay: item.delay, 
                    type: 'spring', 
                    stiffness: 400, 
                    damping: 15 
                  }}
                  className="radial-menu-item pointer-events-auto shadow-xl"
                  title={item.label}
                  onClick={(e) => {
                    e.stopPropagation();
                    data.onAddRelative(item.type, person);
                  }}
                >
                  {item.icon}
                </motion.button>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <div className="glass-card w-[320px] transition-all duration-500 group-hover/node:scale-105 group-hover/node:shadow-brand/20 group-hover/node:shadow-2xl">
        <Handle type="target" position={Position.Top} className="!bg-brand" />
        
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/5 bg-muted shrink-0 shadow-inner group-hover/node:border-brand/40 transition-colors duration-500">
            {person.photo_url ? (
              <img src={person.photo_url} alt={person.first_name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-2xl font-bold font-heading text-foreground/20 bg-gradient-to-br from-white/5 to-white/10 uppercase">
                {person.first_name[0]}{person.last_name[0]}
              </div>
            )}
          </div>
          <div className="text-left overflow-hidden">
            <div className="inline-block px-2 py-0.5 rounded-md bg-brand/10 text-brand text-[9px] font-bold uppercase tracking-wider mb-1">
                {person.relationship_type}
            </div>
            <h3 className="font-heading font-semibold text-xl leading-tight text-foreground group-hover/node:text-brand transition-colors duration-500 truncate">
              {person.first_name} {person.last_name}
            </h3>
            <p className="text-xs text-muted-foreground mt-1 font-sans font-medium tracking-wide">
              {person.birth_date ? new Date(person.birth_date).getFullYear() : 'Birth'}
              {person.death_date ? ` — ${new Date(person.death_date).getFullYear()}` : ''}
            </p>
          </div>
        </div>

        <Handle type="source" position={Position.Bottom} className="!bg-brand" />
      </div>
    </div>

  );
};

export default memo(FamilyNode);
