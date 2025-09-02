import type { DropResult } from "@hello-pangea/dnd";
import type { QuoteMap } from "./types";

// Helper function for reordering arrays
export const reorder = <T>(list: T[], startIndex: number, endIndex: number): T[] => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  
  return result;
};

interface ReorderQuoteMapParams {
  quoteMap: QuoteMap;
  source: DropResult['source'];
  destination: NonNullable<DropResult['destination']>;
}

export const reorderQuoteMap = ({ 
  quoteMap, 
  source, 
  destination 
}: ReorderQuoteMapParams) => {
  const current = [...quoteMap[source.droppableId]];
  const next = [...quoteMap[destination.droppableId]];
  const target = current[source.index];

  // moving to same list
  if (source.droppableId === destination.droppableId) {
    const reordered = reorder(current, source.index, destination.index);
    const result = {
      ...quoteMap,
      [source.droppableId]: reordered
    };
    return {
      quoteMap: result
    };
  }

  // moving to different list
  
  // remove from original
  current.splice(source.index, 1);
  // insert into next
  next.splice(destination.index, 0, target);

  const result = {
    ...quoteMap,
    [source.droppableId]: current,
    [destination.droppableId]: next
  };

  return {
    quoteMap: result
  };
};