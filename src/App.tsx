import './App.css'
import {useState} from "react";
import Board from "./components/Board/Board.tsx";
import Reset from "./components/Reset/Reset.tsx";

interface Item {
    hasItem: boolean;
    clicked: boolean;
}
const App = () => {

    const createItems = (): Item[] => {

        const items: Item[] = [];
        for (let i = 0; i < 36; i++) {
            items.push({hasItem: false, clicked: false});
        }

        const randomNumber = Math.floor(Math.random() * 36);
        items[randomNumber].hasItem = true;

        return items;
    }

    const [items, setItems] = useState<Item[]>(createItems());

    const handleSlotClick = (index: number) => {
        const itemsCopy = [...items];
        if (!itemsCopy[index].clicked) {
            itemsCopy[index].clicked = true;
        }
        setItems(itemsCopy);
    }

    const resetItems = () => {
        setItems(createItems());
    }

  return (
    <>
        <Reset onButtonClick={resetItems} />
        <Board itemsProp={items} onSlotClick={handleSlotClick}/>
    </>
  )
};

export default App
