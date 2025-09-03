import React from "react";

const options = [
    { name: "Small", value: 100 },
    { name: "Medium", value: 1000 },
    { name: "Large", value: 5000 },
    { name: "XL", value: 10000 },
    { name: "XXL", value: 25000 }
];

interface QuoteCountSliderProps {
    library: string;
    count: number;
    onCountChange: (count: number) => void;
}

export default function QuoteCountSlider({
    library,
    count,
    onCountChange
}: QuoteCountSliderProps) {
    function onChange(event: React.ChangeEvent<HTMLSelectElement>) {
        const value = Number(event.target.value);
        onCountChange(value);
    }

    const totalItems = count * 4; // 4 authors

    return (
        <div className="bg-card p-4 rounded-lg w-64 flex flex-col fixed bottom-5 right-5 shadow-lg border border-border z-[1000]">
            <h4 className="mb-2 mt-0 text-card-foreground text-sm">
                📊 <code>{library}</code>
            </h4>
            <select 
                onChange={onChange} 
                value={count}
                className="text-sm p-2 rounded border border-border bg-background cursor-pointer focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
                {options.map(option => (
                    <option key={option.name} value={option.value}>
                        {option.name} ({option.value.toLocaleString()})
                    </option>
                ))}
            </select>
            <div className="mt-2 text-xs text-muted-foreground text-center">
                Total items: <strong>{totalItems.toLocaleString()}</strong>
                <br />
                Virtualized for performance ⚡
            </div>
        </div>
    );
}