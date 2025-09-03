import React from "react";

interface TitleProps {
    children: React.ReactNode;
}

const Title: React.FC<TitleProps> = ({ children }) => {
    return (
        <h4 className="p-2 transition-colors duration-200 flex-grow select-none relative m-0 font-semibold focus:outline-2 focus:outline-primary focus:outline-offset-2">
            {children}
        </h4>
    );
};

export default Title;