import React from 'react';

interface Reset {
    onButtonClick: () => void;
}

const Reset: React.FC<Reset> = ({onButtonClick}) => {
    return (
        <>
            <button onClick={onButtonClick}>Reset</button>
        </>
    );
};

export default Reset;