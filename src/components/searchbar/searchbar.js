import "./searchbar.css";
import { FaSearch } from "react-icons/fa";
import { FishPopup } from "../fishpopup/fishpopup";
import {useState} from "react"

const SearchBar = ({cartList,setCartList,displayedList,setDisplayedList,display,setDisplay}) => {
    const [isPopupOpened,setIsPopupOpened]=useState(false)
    const onClickSearch=()=>{
        setIsPopupOpened(true)
    }
    console.log(displayedList,"roy")
    return (
        <div className="searchbar-container">
            <input 
                type="text" 
                className="search-input" 
                placeholder="Search for fish, products..."
                onClick={onClickSearch}
            />
            <button className="search-button">
                <FaSearch />
            </button>
        {isPopupOpened && (<FishPopup cartList={cartList} setCartList={setCartList} setIsPopupOpened={setIsPopupOpened} displayedList={displayedList} setDisplayedList={setDisplayedList} display={display} setDisplay={setDisplay}/>)}

        </div>
    );
};

export default SearchBar;
