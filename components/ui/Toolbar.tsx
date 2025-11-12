'use client';

import { useState } from 'react';
import {
    MousePointerClick,
    Square,
    Circle,
    Triangle,
    ChevronsUpDown,
    PenTool,
    Type,
    Spline
} from 'lucide-react';
import ToolbarButton from '../ui/ToolbarButton'; // Import the separate component

const Toolbar = () => {
    const [activeTool, setActiveTool] = useState<string>('select');

    const tools = [
        { id: 'select', icon: MousePointerClick, title: 'Select (V)' },
        { id: 'frame', icon: Square, title: 'Frame (F)' },
        { id: 'shape', icon: ChevronsUpDown, title: 'Shape ▼' }, // Dropdown trigger
        { id: 'pen', icon: PenTool, title: 'Pen (P)' },
        { id: 'text', icon: Type, title: 'Text (T)' },
        { id: 'vector', icon: Spline, title: 'Vector Network (V)' },
    ];

    return (
        <div className="flex items-center gap-1 px-3 py-2 bg-gray-800 border-b border-gray-700">
            {tools.map((tool) => (
                <ToolbarButton
                    key={tool.id}
                    icon={tool.icon}
                    isActive={activeTool === tool.id}
                    title={tool.title}
                    onClick={() => setActiveTool(tool.id)}
                />
            ))}
        </div>
    );
};

export default Toolbar;