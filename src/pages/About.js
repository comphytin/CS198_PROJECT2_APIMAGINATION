import React, { useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import hiphopAlbums from "../img/90shiphop.png";
import './About.css';
import axios from "axios";

/*
        try {
            const response = await axios.post('http://localhost:5001/api/recommend', formData);
            setRecommendations(response.data.recommendations);
            setSubmitted(true);
        } catch (error) {
            console.error('Error:', error);
            alert('Server error. Make sure backend is running on port 5001');
        } finally {
            setLoading(false);
        }
*/

function About() {
    const {textColor} = useContext(ThemeContext);

    return <div id="" style={{color: textColor}}>
        <title>goodoldhiphop | About</title>
        <h1 style={{marginLeft: "10px", marginRight: "10px"}}>About</h1>
        <h3 style={{fontFamily:"sans-serif", textAlign: "left", marginLeft: "10px", marginRight: "10px"}}>Welcome to goodoldhiphop, a website that allows you to rediscover a new taste in hip hop music.
            We specifcally recommend hip hop songs from the 1990s + the year 2000 as we believe that hip hop had drastically evolved during that time period.
            There's boom bap, G-funk, instrumental hip-hop, lofi hip-hop, pop rap. You name it. You deserve to listen to some good old classics from that time period.
        </h3>
        <img id="person_smiling" src={hiphopAlbums} alt="Person Smiling" />
       
        <h1>Some of Our Favorite Songs:</h1>
        <iframe className="youtube_vids" width="560" height="315" src="https://www.youtube.com/embed/yoYZf-lBF_U?si=K_tXMfS5UFYBnGkS" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        
        <iframe className="youtube_vids" width="560" height="315" src="https://www.youtube.com/embed/fJuapp9SORA?si=HY_TF2EPS2jj17p8" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        
        <iframe className="youtube_vids" width="560" height="315" src="https://www.youtube.com/embed/-XaUiMcDFZs?si=EoprLtTOaDH9jlx7" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
    </div>
}

export default About;