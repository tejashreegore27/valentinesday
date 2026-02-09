import { useState } from "react";
import { useParams } from "react-router-dom";

export default function Container1(props){
    const [noVisible, setNoVisible] = useState(true);
    const { name } = useParams();

    function handleMouseOver(){
        setNoVisible(false);
    }

    function handleMouseOut(){
        setNoVisible(true);
    }

    return (
        <div className="c1">
            <span className="ques">{name}, will you be my valentine?</span>
            <div className="buttons">
                <button className="button" 
                        onClick={props.handleYes}>Yes</button>
                <button className="button" 
                        style={{opacity: noVisible ? 1 : 0}}
                        onMouseOver={handleMouseOver}
                        onMouseOut={handleMouseOut}>No</button>
            </div>
        </div>
    );
}