import React from "react";
import styled from "@emotion/styled";
import { colors, grid, borderRadius } from "../utils/constants";

const options = [
    { name: "Small", value: 100 },
    { name: "Medium", value: 1000 },
    { name: "Large", value: 5000 },
    { name: "XL", value: 10000 },
    { name: "XXL", value: 25000 }
];

const Container = styled.div`
  background-color: ${colors.N0};
  padding: ${grid * 2}px;
  border-radius: ${borderRadius + 4}px;
  width: 250px;
  display: flex;
  flex-direction: column;
  position: fixed;
  bottom: 20px;
  right: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: 1px solid ${colors.N200};
  z-index: 1000;
`;

const Title = styled.h4`
  margin-bottom: ${grid}px;
  margin-top: 0;
  color: ${colors.N900};
  font-size: 14px;
`;

const Select = styled.select`
  font-size: 14px;
  padding: ${grid}px;
  border-radius: ${borderRadius}px;
  border: 1px solid ${colors.N200};
  background-color: white;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: ${colors.P100};
    box-shadow: 0 0 0 2px ${colors.P50};
  }
`;

const Info = styled.div`
  margin-top: ${grid}px;
  font-size: 12px;
  color: ${colors.N400A};
  text-align: center;
`;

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
        <Container>
            <Title>
                📊 <code>{library}</code>
            </Title>
            <Select onChange={onChange} value={count}>
                {options.map(option => (
                    <option key={option.name} value={option.value}>
                        {option.name} ({option.value.toLocaleString()})
                    </option>
                ))}
            </Select>
            <Info>
                Total items: <strong>{totalItems.toLocaleString()}</strong>
                <br />
                Virtualized for performance ⚡
            </Info>
        </Container>
    );
}