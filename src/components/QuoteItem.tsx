import React from "react";
import styled from "@emotion/styled";
import type { DraggableProvided } from "@hello-pangea/dnd";
import { colors, grid, borderRadius } from "../utils/constants";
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
        return colors.N30;
    }

    return colors.N0;
};

const getBorderColor = (isDragging: boolean, authorColors: AuthorColors): string =>
    isDragging ? authorColors.hard : "transparent";

const imageSize = 40;

const CloneBadge = styled.div`
  background: ${colors.G100};
  bottom: ${grid / 2}px;
  border: 2px solid ${colors.G200};
  border-radius: 50%;
  box-sizing: border-box;
  font-size: 10px;
  position: absolute;
  right: -${imageSize / 3}px;
  top: -${imageSize / 3}px;
  transform: rotate(40deg);
  height: ${imageSize}px;
  width: ${imageSize}px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
  z-index: 10;
`;

interface ContainerProps {
    isDragging: boolean;
    isGroupedOver?: boolean;
    colors: AuthorColors;
}

const Container = styled.div<ContainerProps>`
  border-radius: ${borderRadius}px;
  border: 2px solid transparent;
  border-color: ${props => getBorderColor(props.isDragging, props.colors)};
  background-color: ${props =>
        getBackgroundColor(props.isDragging, props.isGroupedOver || false, props.colors)};
  box-shadow: ${({ isDragging }) =>
        isDragging ? `2px 2px 1px ${colors.N70}` : "none"};
  box-sizing: border-box;
  padding: ${grid}px;
  min-height: ${imageSize}px;
  margin-bottom: ${grid}px;
  user-select: none;
  cursor: grab;

  /* anchor overrides */
  color: ${colors.N900};
  text-decoration: none;

  &:hover {
    color: ${colors.N900};
    text-decoration: none;
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  &:active {
    color: ${colors.N900};
    text-decoration: none;
    cursor: grabbing;
  }

  &:focus {
    outline: none;
    border-color: ${props => props.colors.hard};
    box-shadow: 0 0 0 2px ${props => props.colors.soft};
  }

  /* flexbox */
  display: flex;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
`;

const Avatar = styled.img`
  width: ${imageSize}px;
  height: ${imageSize}px;
  border-radius: 50%;
  margin-right: ${grid}px;
  flex-shrink: 0;
  flex-grow: 0;
  border: 2px solid white;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
`;

const Content = styled.div`
  /* flex child */
  flex-grow: 1;
  /*
    Needed to wrap text in ie11
    https://stackoverflow.com/questions/35111090/why-ie11-doesnt-wrap-the-text-in-flexbox
  */
  flex-basis: 100%;
  /* flex parent */
  display: flex;
  flex-direction: column;
`;

const BlockQuote = styled.div`
  font-style: italic;
  line-height: 1.4;
  margin-bottom: ${grid}px;
  
  &::before {
    content: open-quote;
    font-size: 1.2em;
    opacity: 0.7;
  }
  &::after {
    content: close-quote;
    font-size: 1.2em;
    opacity: 0.7;
  }
`;

const Footer = styled.div`
  display: flex;
  margin-top: auto;
  align-items: center;
  gap: ${grid}px;
`;

interface AuthorStyledProps {
    colors: AuthorColors;
}

const Author = styled.small<AuthorStyledProps>`
  color: ${props => props.colors.hard};
  flex-grow: 0;
  margin: 0;
  background-color: ${props => props.colors.soft};
  border-radius: ${borderRadius}px;
  font-weight: 500;
  padding: ${grid / 2}px;
  font-size: 11px;
`;

const QuoteId = styled.small`
  flex-grow: 1;
  flex-shrink: 1;
  margin: 0;
  font-weight: normal;
  text-overflow: ellipsis;
  text-align: right;
  color: ${colors.N200};
  font-size: 10px;
`;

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
    return (
        <Container
            isDragging={isDragging}
            isGroupedOver={isGroupedOver}
            colors={quote.author.colors}
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            style={getStyle(provided, style)}
            data-is-dragging={isDragging}
            data-testid={quote.id}
            data-index={index}
            onClick={(e) => e.preventDefault()}
        >
            <Avatar src={quote.author.avatarUrl} alt={quote.author.name} />
            {isClone ? <CloneBadge>Clone</CloneBadge> : null}
            <Content>
                <BlockQuote>{quote.content}</BlockQuote>
                <Footer>
                    <Author colors={quote.author.colors}>{quote.author.name}</Author>
                    <QuoteId>id:{quote.id}</QuoteId>
                </Footer>
            </Content>
        </Container>
    );
}

export default React.memo(QuoteItem);