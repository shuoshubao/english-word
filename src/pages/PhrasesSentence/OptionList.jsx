const optionValue = option => option.slice(0, 1);

export default function OptionList({ options, picked, answer, onPick }) {
    return (
        <div className="flex flex-col gap-1.5 mt-2">
            {options.map(option => {
                const value = optionValue(option);
                const isPicked = picked === value;
                let tone = 'border-[#ededf3] hover:border-[#6652d1]';
                if (picked) {
                    if (value === answer) {
                        tone = 'border-green-500 bg-green-50 text-green-700';
                    } else if (isPicked) {
                        tone = 'border-red-500 bg-red-50 text-red-700';
                    }
                }
                const handleClick = () => {
                    onPick(value);
                };
                return (
                    <button
                        key={value}
                        type="button"
                        aria-pressed={isPicked}
                        className={`text-left text-sm px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${tone}`}
                        onClick={handleClick}
                    >
                        {option}
                    </button>
                );
            })}
        </div>
    );
}
