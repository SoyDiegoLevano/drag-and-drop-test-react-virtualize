import React from "react";
import type { DraggableProvided } from "@hello-pangea/dnd";
import type { Quote, AuthorColors } from "../utils/types";

const getBackgroundColor = (
    isDragging: boolean,
    isGroupedOver: boolean,
    authorColors: AuthorColors
): string => {
    if (isDragging) {
        return authorColors.soft;
    }

    if (isGroupedOver) {
        return "hsl(var(--muted))";
    }

    return "hsl(var(--card))";
};

const getBorderColor = (isDragging: boolean, authorColors: AuthorColors): string =>
    isDragging ? authorColors.hard : "transparent";

function getStyle(
    provided: DraggableProvided,
    style?: React.CSSProperties
): React.CSSProperties {
    if (!style) {
        return provided.draggableProps.style || {};
    }

    return {
        ...provided.draggableProps.style,
        ...style
    };
}

interface QuoteItemProps {
    quote: Quote;
    isDragging: boolean;
    isGroupedOver?: boolean;
    provided: DraggableProvided;
    style?: React.CSSProperties;
    isClone?: boolean;
    index?: number;
}

function QuoteItem({
    quote,
    isDragging,
    isGroupedOver,
    provided,
    style,
    isClone,
    index
}: QuoteItemProps) {
    const containerStyle = getStyle(provided, style);
    const backgroundColor = getBackgroundColor(isDragging, isGroupedOver || false, quote.author.colors);
    const borderColor = getBorderColor(isDragging, quote.author.colors);

    return (
        <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            style={{
                ...containerStyle,
                backgroundColor,
                borderColor,
            }}
            className={`
                rounded-md border-2 border-transparent box-border p-2 min-h-[40px] mb-2 select-none cursor-grab
                text-foreground no-underline flex transition-all duration-200
                hover:text-foreground hover:no-underline hover:-translate-y-px hover:shadow-md
                active:text-foreground active:no-underline active:cursor-grabbing
                focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                ${isDragging ? 'shadow-md' : ''}
            `}
            data-is-dragging={isDragging}
            data-testid={quote.id}
            data-index={index}
            onClick={(e: React.MouseEvent) => e.preventDefault()}
        >
            <img 
                src={quote.author.avatarUrl} 
                alt={quote.author.name}
                className="w-10 h-10 rounded-full mr-2 flex-shrink-0 flex-grow-0 border-2 border-white shadow-sm"
            />
            {isClone && (
                <div className="bg-green-500 border-2 border-green-600 rounded-full box-border text-xs absolute -right-3 -top-3 transform rotate-45 h-10 w-10 flex justify-center items-center font-bold z-10 text-white">
                    Clone
                </div>
            )}
            <div className="flex-grow flex-basis-full flex flex-col">
                <div className="italic leading-relaxed mb-2 before:content-[open-quote] before:text-lg before:opacity-70 after:content-[close-quote] after:text-lg after:opacity-70">
                    {quote.content}
                </div>
                <div className="flex mt-auto items-center gap-2">
                    <small 
                        className="flex-grow-0 m-0 font-medium rounded px-2 py-1 text-xs"
                        style={{ 
                            color: quote.author.colors.hard, 
                            backgroundColor: quote.author.colors.soft 
                        }}
                    >
                        {quote.author.name}
                    </small>
                    <small className="flex-grow flex-shrink m-0 font-normal truncate text-right text-muted-foreground text-[10px]">
                        id:{quote.id}
                    </small>
                </div>
            </div>
        </div>
    );
}

export default React.memo(QuoteItem);