
const ToolbarButton = ({
    icon: Icon,
    isActive = false,
    title,
    onClick,
    disabled = false,
}: {
    icon: React.ElementType;
    isActive?: boolean;
    title: string;
    onClick: () => void;
    disabled?: boolean;
}) => (
    <button
        title={title}
        disabled={disabled}
        className={`p-3 rounded-md transition-all ${disabled
            ? 'text-gray-500 cursor-not-allowed'
            : isActive
                ? 'bg-blue-500 text-white'
                : 'text-gray-400 hover:text-gray-100 hover:bg-gray-700'
            }`}
        onClick={onClick}
    >
        <Icon size={18} strokeWidth={1.8} />
    </button>
);

export default ToolbarButton;