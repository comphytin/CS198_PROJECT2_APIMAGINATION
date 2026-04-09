import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import turntable_pic from "../img/turntablism.gif"
import './Survey.css';
import { Link } from "react-router-dom";
function Survey() {
    const {textColor} = useContext(ThemeContext);
    return <div>
        <title>goodoldhiphop | Survey</title>
        <h1 style={{
            marginLeft: "10px", 
            marginRight: "10px",
            color: textColor}}>Find your taste in hip hop by answering three questions.</h1>
        <img src={turntable_pic} alt="Turntablism" />
        <h2 style={{color: textColor}}>
            Disclaimer: You are not required to give out any of your personal data. The following questions on the survey would ask about the years of hip hop, the region and the mood.
        </h2>
        <button id="begin_survey"><Link id="begin_survey_text" to="/surveycont">Begin Survey</Link></button>
    </div>
}

export default Survey;