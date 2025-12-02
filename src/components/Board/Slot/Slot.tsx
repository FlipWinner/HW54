import React from 'react';
import "./Slot.css"

interface Props {
    hasItem: boolean;
    clicked: boolean;
    showSlot: () => void;
}

const Slot: React.FC<Props> = ({hasItem, showSlot, clicked}) => {

    const buttonClass = clicked ? "clicked-slot" : "";

    return (
        <div className="slot">
            <button onClick={showSlot} className={buttonClass} disabled={clicked}>{hasItem && "0"}</button>
        </div>
    );
};

export default Slot;