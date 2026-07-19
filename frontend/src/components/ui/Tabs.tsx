import type { ReactNode } from "react";

export interface Tab {
  key: string;
  label: string;
  icon?: string;
}

interface Props {
  tabs: Tab[];
  active: string;
  onChange: (key: string) => void;
  children: ReactNode;
}

export default function Tabs({ tabs, active, onChange, children }: Props) {
  return (
    <div>
      <div className="border-b border-gray-200 flex gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors -mb-px ${
              active === tab.key
                ? "border-brand-600 text-brand-700"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.icon && <span>{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-6">{children}</div>
    </div>
  );
}
