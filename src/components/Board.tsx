import React, { useReducer } from "react";
import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import Column from "./Column";
import { reorderQuoteMap } from "../utils/reorder";
import QuoteCountSlider from "./QuoteCountSlider";
import { generateQuoteMap } from "../utils/data";
import type { BoardState, BoardAction, Quote } from "../utils/types";

function getColumnKeys(quoteMap: Record<string, Quote[]>): string[] {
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
        <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-600 to-purple-800 p-5">
            {/* Header */}
            <header className="text-center mb-8 text-white">
                <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent drop-shadow-lg">
                    Adventure Time Quotes Board
                </h1>
                <p className="text-xl font-light opacity-90">
                    High-Performance Virtualized Drag & Drop with @hello-pangea/dnd
                </p>
            </header>

            {/* Stats Bar */}
            <div className="flex justify-center gap-5 mb-6 flex-wrap">
                <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl px-5 py-3 text-white font-medium text-center min-w-[120px] shadow-lg">
                    <div className="text-2xl font-bold">
                        {totalItems.toLocaleString()}
                    </div>
                    <div className="text-xs opacity-80">
                        Total Items
                    </div>
                </div>
                <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl px-5 py-3 text-white font-medium text-center min-w-[120px] shadow-lg">
                    <div className="text-2xl font-bold">
                        {state.columnKeys.length}
                    </div>
                    <div className="text-xs opacity-80">
                        Columns
                    </div>
                </div>
                <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl px-5 py-3 text-white font-medium text-center min-w-[120px] shadow-lg">
                    <div className="text-2xl font-bold">
                        {dragCount}
                    </div>
                    <div className="text-xs opacity-80">
                        Moves Made
                    </div>
                </div>
                <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl px-5 py-3 text-white font-medium text-center min-w-[120px] shadow-lg">
                    <div className="text-2xl font-bold">
                        🚀
                    </div>
                    <div className="text-xs opacity-80">
                        Virtualized
                    </div>
                </div>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex justify-center flex-wrap gap-4 p-4 min-h-[600px]">
                    {state.columnKeys.map(key => {
                        const quotes = state.quoteMap[key];
                        return <Column key={key} quotes={quotes} columnId={key} />;
                    })}
                </div>
            </DragDropContext>

            <QuoteCountSlider
                library="@hello-pangea/dnd + react-virtualized"
                count={state.itemCount}
                onCountChange={count =>
                    dispatch({ type: "CHANGE_COUNT", payload: count })
                }
            />
        </div>
    );
}

export default Board;