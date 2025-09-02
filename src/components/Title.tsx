import styled from "@emotion/styled";
import { colors, grid } from "../utils/constants";

const Title = styled.h4`
  padding: ${grid}px;
  transition: background-color ease 0.2s;
  flex-grow: 1;
  user-select: none;
  position: relative;
  margin: 0;
  font-weight: 600;
  
  &:focus {
    outline: 2px solid ${colors.P100};
    outline-offset: 2px;
  }
`;

export default Title;