import React from "react";
import { List, type ListRowProps } from "react-virtualized";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import Title from "./Title";
import QuoteItem from "./QuoteItem";
import type { Quote } from "../utils/types";

// Import react-virtualized CSS
import "react-virtualized/styles.css";

const getBackgroundColor = (isDraggingOver: boolean, isDraggingFrom: boolean): string => {
    if (isDraggingOver) {
        return "bg-red-50";
    }
    if (isDraggingFrom) {
        return "bg-blue-50";
    }
    return "bg-background";
};

// Virtual list row height
const ROW_HEIGHT = 110;
const LIST_HEIGHT = 500;

interface ColumnProps {
    columnId: string;
    quotes: Quote[];
}

const Column = React.memo<ColumnProps>(function Column({ columnId, quotes }) {
    // Higher order function to create row renderer with access to quotes
    const getRowRender = (quotes: Quote[]) => ({ index, style }: ListRowProps) => {
        const quote = quotes[index];

        // Handle placeholder for virtual mode
        if (!quote) {
            return null;
        }

        // Add spacing around virtual items
        const patchedStyle: React.CSSProperties = {
            ...style,
            left: (style.left as number) + 8,
            top: (style.top as number) + 8,
            width: `calc(${style.width} - 16px)`,
            height: (style.height as number) - 8
        };

        return (
            <Draggable draggableId={quote.id} index={index} key={quote.id}>
                {(provided, snapshot) => (
                    <QuoteItem
                        provided={provided}
                        quote={quote}
                        isDragging={snapshot.isDragging}
                        isGroupedOver={Boolean(snapshot.combineTargetFor)}
                        style={patchedStyle}
                        index={index}
                    />
                )}
            </Draggable>
        );
    };

    return (
        <div className="rounded-lg bg-card flex-shrink-0 m-2 flex flex-col w-80 shadow-lg overflow-hidden border border-border">
            <div className="bg-muted border-b border-border flex items-center justify-between px-4 py-2">
                <Title>{columnId}</Title>
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {quotes.length.toLocaleString()}
                </span>
            </div>

            <Droppable
                droppableId={columnId}
                mode="virtual"
                renderClone={(provided, snapshot, rubric) => (
                    <QuoteItem
                        provided={provided}
                        isDragging={snapshot.isDragging}
                        quote={quotes[rubric.source.index]}
                        style={{ margin: 0 }}
                        isClone
                    />
                )}
            >
                {(droppableProvided, snapshot) => {
                    const itemCount = snapshot.isUsingPlaceholder
                        ? quotes.length + 1
                        : quotes.length;

                    const bgColorClass = getBackgroundColor(
                        snapshot.isDraggingOver,
                        Boolean(snapshot.draggingFromThisWith)
                    );

                    return (
                        <div
                            ref={droppableProvided.innerRef}
                            className={`${bgColorClass} transition-colors duration-200 outline-none`}
                        >
                            <List
                                height={LIST_HEIGHT}
                                rowCount={itemCount}
                                rowHeight={ROW_HEIGHT}
                                width={320}
                                rowRenderer={getRowRender(quotes)}
                                overscanRowCount={5}
                                scrollToAlignment="start"
                            />
                        </div>
                    );
                }}
            </Droppable>
        </div>
    );
});

export default Column;