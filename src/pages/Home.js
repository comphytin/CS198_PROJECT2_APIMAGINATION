import React, { useContext, useState, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import './Home.css';
import { Link } from "react-router-dom";
import axios from 'axios';

import logo from "../goodoldhiphop.png";
import nas_pic from "../img/nastransparent.png";
import mobbdeep_pic from "../img/mobbdeep_transparent.png";
import mosdef_pic from "../img/mosdef_blackonbothsides.jpg";
import pharcyde_pic from "../img/pharcyde_labcabincalifornia.jpg";

function Home() {
    const {textColor} = useContext(ThemeContext);
    // Fetch the user's Github username using Axios
    const [person, setPerson] = useState("");
    useEffect(() => {
        axios.get('https://api.github.com/users/comphytin')
        .then(response => {
            const fetchedPerson = response.data.name;
            setPerson(fetchedPerson);
        })
        .catch(error => {
            console.error('Error fetching data:', error);
        });}, []);
    return <div>
        <title>goodoldhiphop | Home</title>
        <img src={pharcyde_pic} className="rapper" id="pharcyde_pic" alt="Rich Brian - Amen [ALBUM" />
        <img src={logo} className="App-logo" alt="Logo" />
        <img src={mosdef_pic} className="rapper" id="mosdef_pic" alt="Mos Def - Black on Both Sides [Album]" />
        <img src={mobbdeep_pic} className="rapper" id="mobbdeep_pic" alt="Mobb Deep" />
        <h1 style={{color: textColor}} id="caption">Find your new taste in hiphop!</h1>
        <img src={nas_pic} className="rapper" id="nasir_pic"alt="Nasir" />
        <button id="start_searching"><Link id="start_searching_text" to="/survey">Start Searching</Link></button>
        <h1>Made by: {person}</h1>
    </div>
}

export default Home;