import React from 'react';
import Slot from "./Slot/Slot.tsx";
import "./Board.css";

interface Item {
    hasItem: boolean;
    clicked: boolean;
}

interface Props {
    itemsProp: Item[];
    onSlotClick: (index: number) => void;
}

const Board: React.FC<Props> = ({itemsProp, onSlotClick})=> {
    return (
        <div className="board">
            {itemsProp.map((item, index) => (
                <Slot
                    key={index}
                    showSlot={() => onSlotClick(index)}
                    hasItem={item.hasItem}
                    clicked={item.clicked} />
            ))}
        </div>
    );
};

export default Board;