import React, { useReducer } from "react";
import styled from "@emotion/styled";
import { Global, css } from "@emotion/react";
import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import Column from "./Column";
import { reorderQuoteMap } from "../utils/reorder";
import { colors, grid } from "../utils/constants";
import QuoteCountSlider from "./QuoteCountSlider";
import { generateQuoteMap } from "../utils/data";
import type { BoardState, BoardAction } from "../utils/types";

const Container = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: ${grid}px;
  padding: ${grid * 2}px;
  min-height: 600px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 30px;
  color: white;
`;

const MainTitle = styled.h1`
  margin: 0 0 10px 0;
  font-size: 3rem;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  background: linear-gradient(45deg, #fff, #e0e7ff);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: 1.2rem;
  opacity: 0.9;
  font-weight: 300;
`;

const StatsBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 12px 20px;
  color: white;
  font-weight: 500;
  text-align: center;
  min-width: 120px;
`;

function getColumnKeys(quoteMap: Record<string, any[]>): string[] {
    return Object.keys(quoteMap).sort();
}

function getInitialState(): BoardState {
    const itemCount = 5000; // Start with 5000 items for virtualization demo
    const quoteMap = generateQuoteMap(itemCount);
    const columnKeys = getColumnKeys(quoteMap);
    return {
        itemCount,
        quoteMap,
        columnKeys
    };
}

function reducer(state: BoardState, action: BoardAction): BoardState {
    if (action.type === "CHANGE_COUNT") {
        const quoteMap = generateQuoteMap(action.payload);
        return {
            itemCount: action.payload,
            quoteMap,
            columnKeys: getColumnKeys(quoteMap)
        };
    }
    if (action.type === "REORDER") {
        return {
            itemCount: state.itemCount,
            quoteMap: action.payload,
            columnKeys: getColumnKeys(action.payload)
        };
    }

    return state;
}

function Board() {
    const [state, dispatch] = useReducer(reducer, undefined, getInitialState);
    const [dragCount, setDragCount] = React.useState(0);

    function onDragEnd(result: DropResult) {
        if (!result.destination) {
            return;
        }
        const source = result.source;
        const destination = result.destination;

        // did not move anywhere - can bail early
        if (
            source.droppableId === destination.droppableId &&
            source.index === destination.index
        ) {
            return;
        }

        const updated = reorderQuoteMap({
            quoteMap: state.quoteMap,
            source,
            destination
        });

        dispatch({ type: "REORDER", payload: updated.quoteMap });
        setDragCount(prev => prev + 1);
    }

    const totalItems = state.itemCount * state.columnKeys.length;

    return (
        <>
            <div style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                padding: "20px"
            }}>
                <Header>
                    <MainTitle>Adventure Time Quotes Board</MainTitle>
                    <Subtitle>
                        High-Performance Virtualized Drag & Drop with @hello-pangea/dnd
                    </Subtitle>
                </Header>

                <StatsBar>
                    <StatCard>
                        <div style={{ fontSize: "24px", fontWeight: "700" }}>
                            {totalItems.toLocaleString()}
                        </div>
                        <div style={{ fontSize: "12px", opacity: 0.8 }}>
                            Total Items
                        </div>
                    </StatCard>
                    <StatCard>
                        <div style={{ fontSize: "24px", fontWeight: "700" }}>
                            {state.columnKeys.length}
                        </div>
                        <div style={{ fontSize: "12px", opacity: 0.8 }}>
                            Columns
                        </div>
                    </StatCard>
                    <StatCard>
                        <div style={{ fontSize: "24px", fontWeight: "700" }}>
                            {dragCount}
                        </div>
                        <div style={{ fontSize: "12px", opacity: 0.8 }}>
                            Moves Made
                        </div>
                    </StatCard>
                    <StatCard>
                        <div style={{ fontSize: "24px", fontWeight: "700" }}>
                            🚀
                        </div>
                        <div style={{ fontSize: "12px", opacity: 0.8 }}>
                            Virtualized
                        </div>
                    </StatCard>
                </StatsBar>

                <DragDropContext onDragEnd={onDragEnd}>
                    <Container>
                        {state.columnKeys.map(key => {
                            const quotes = state.quoteMap[key];
                            return <Column key={key} quotes={quotes} columnId={key} />;
                        })}
                    </Container>
                </DragDropContext>

                <QuoteCountSlider
                    library="@hello-pangea/dnd + react-virtualized"
                    count={state.itemCount}
                    onCountChange={count =>
                        dispatch({ type: "CHANGE_COUNT", payload: count })
                    }
                />
            </div>

            <Global
                styles={css`
          body {
            background: ${colors.B200} !important;
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
              'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
              sans-serif;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }
          
          * {
            box-sizing: border-box;
          }

          /* React Virtualized styles override */
          .ReactVirtualized__List {
            outline: none !important;
          }

          .ReactVirtualized__List:focus {
            outline: none !important;
          }

          /* Custom scrollbar for virtualized lists */
          .ReactVirtualized__List::-webkit-scrollbar {
            width: 8px;
          }

          .ReactVirtualized__List::-webkit-scrollbar-track {
            background: ${colors.N30};
            border-radius: 4px;
          }

          .ReactVirtualized__List::-webkit-scrollbar-thumb {
            background: ${colors.N200};
            border-radius: 4px;
          }

          .ReactVirtualized__List::-webkit-scrollbar-thumb:hover {
            background: ${colors.N400A};
          }
        `}
            />
        </>
    );
}

export default Board;