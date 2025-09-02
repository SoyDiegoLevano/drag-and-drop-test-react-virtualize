import React from "react";
import { List, type ListRowProps } from "react-virtualized";
import styled from "@emotion/styled";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import Title from "./Title";
import QuoteItem from "./QuoteItem";
import { grid, borderRadius, colors } from "../utils/constants";
import type { Quote } from "../utils/types";

// Import react-virtualized CSS
import "react-virtualized/styles.css";

const getBackgroundColor = (isDraggingOver: boolean, isDraggingFrom: boolean): string => {
    if (isDraggingOver) {
        return colors.R50;
    }
    if (isDraggingFrom) {
        return colors.T50;
    }
    return colors.N30;
};

const ColumnContainer = styled.div`
  border-radius: ${borderRadius + 4}px;
  background-color: ${colors.N0};
  flex-shrink: 0;
  margin: ${grid}px;
  display: flex;
  flex-direction: column;
  width: 320px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const HeaderContainer = styled.div`
  background-color: ${colors.N30};
  border-bottom: 1px solid ${colors.N200};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${grid}px ${grid * 2}px;
`;

const ItemCount = styled.span`
  background-color: ${colors.P100};
  color: white;
  padding: ${grid / 2}px ${grid}px;
  border-radius: ${borderRadius + 8}px;
  font-size: 12px;
  font-weight: 600;
`;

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
            left: (style.left as number) + grid,
            top: (style.top as number) + grid,
            width: `calc(${style.width} - ${grid * 2}px)`,
            height: (style.height as number) - grid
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
        <ColumnContainer>
            <HeaderContainer>
                <Title>{columnId}</Title>
                <ItemCount>{quotes.length.toLocaleString()}</ItemCount>
            </HeaderContainer>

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

                    return (
                        <div
                            ref={droppableProvided.innerRef}
                            style={{
                                backgroundColor: getBackgroundColor(
                                    snapshot.isDraggingOver,
                                    Boolean(snapshot.draggingFromThisWith)
                                ),
                                transition: "background-color 0.2s ease",
                                outline: "none"
                            }}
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
        </ColumnContainer>
    );
});

export default Column;