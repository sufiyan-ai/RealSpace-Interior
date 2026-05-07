"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";

interface Option {
  id: string | number;
  label: string;
  description?: string;
}

interface CustomDropdownProps {
  options: string[] | Option[];
  selected: string;
  onSelect: (value: string) => void;
  placeholder?: string;
}

export function CustomDropdown({ options, selected, onSelect, placeholder = "Select an option" }: CustomDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const normalizedOptions: Option[] = typeof options[0] === "string" 
    ? (options as string[]).map((opt, i) => ({ id: i, label: opt }))
    : (options as Option[]);

  const handleSelect = (option: Option) => {
    onSelect(option.label);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Dropdown Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 rounded-lg bg-[#faf8f5] border border-gray-200 flex items-center justify-between group transition-all duration-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none"
      >
        <span className={`text-sm ${selected ? "text-gray-800" : "text-gray-400"}`}>
          {selected || placeholder}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </motion.div>
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 w-full mt-2 rounded-xl border border-gray-200 bg-white shadow-2xl overflow-hidden max-h-60 overflow-y-auto"
          >
            {normalizedOptions.map((option, index) => (
              <motion.button
                key={option.id}
                type="button"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                onClick={() => handleSelect(option)}
                className={`w-full px-5 py-3 text-left transition-colors duration-200 flex items-center justify-between group
                  ${selected === option.label ? "bg-amber-50 text-amber-600" : "hover:bg-gray-50 text-gray-700"}
                  ${index !== normalizedOptions.length - 1 ? "border-b border-gray-100" : ""}
                `}
              >
                <div>
                  <div className="font-medium text-sm">{option.label}</div>
                  {option.description && (
                    <div className="text-xs text-gray-400 group-hover:text-gray-500">
                      {option.description}
                    </div>
                  )}
                </div>
                {selected === option.label && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    <Check className="w-4 h-4" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
