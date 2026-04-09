import React, { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import axios from "axios";
import './SurveyCont.css';

function SurveyCont() {

    let webpage_title = "goodoldhiphop | Survey Questions";

    const {textColor, recommendColor} = useContext(ThemeContext);

    const [formData, setFormData] = useState({
        years: '',
        region: '',
        mood: '',
    });

    

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [recommendations, setRecommendations] = useState([]);

    const handleChange = (e) => {
        const {id, name} = e.target;

        const valueMap = {
            //Era
            early90s: '1990-1995',
            mid90s: '1996-2000',
            
            //Region
            west_coast: 'West Coast',
            east_coast: 'East Coast',
            
            //Mood
            energetic: 'Energetic',
            rebellious: 'Rebellious',
            relaxing: 'Relaxing',
            depressive: 'Depressive',
           
        }

        setFormData({
            ...formData,
            [name]: valueMap[id] || id
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.years || !formData.region || !formData.mood) {
            alert('All questions must be answered!');
            console.log(formData.years);
            console.log(formData.region);
            console.log(formData.mood);
            return;
        }
        setLoading(true);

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
    }

    if (loading) {
        return <div>
            <h2>Some Recommendations for you...</h2>
        </div>
    }

    if (submitted) {
        webpage_title = "goodoldhiphop | Recommendations";
        return <div style={{padding: "40px"}}>
            <title>{webpage_title}</title>
            <h1 style={{color: textColor}}>Here's some recommendations...</h1>
                {recommendations.map((song, index) => (
                    <div className="recommendations" key={index} style={{ 
                        margin: '10px 0', 
                        padding: '10px', 
                        border: '1px solid #ccc',
                        fontSize: '30px',
                        backgroundColor:  recommendColor,
                        color: textColor
                        }}>
                        <strong>{song.name}</strong> - {song.artist}
                    </div>
                ))}
                <button id="retake_survey" onClick={() => setSubmitted(false)}>Take Survey Again</button>
            </div>
        }

    return <div style= {{color: textColor}}>
        <title>{webpage_title}</title>
        <h1 style={{
            textAlign: "left", 
            marginLeft: "10px",
            fontSize: "40px"
        }}>Survey [Multiple-Choice Questions]</h1>
        <form id="hiphop_survey" onSubmit={handleSubmit}>
            <h2>1. Which era of music?</h2>
            <div className="mcQ">
                <input type="radio" id="early90s" name="years" onChange={handleChange}/>
                <label htmlFor="early90s">1990 - 1995</label>
                <br />
                <input type="radio" id="mid90s" name="years" onChange={handleChange}/>
                <label htmlFor="late90s">1996 - 2000</label>
                <br />
            </div>

            <h2>2. Which region of music?</h2>

            <div className="mcQ">
                <input type="radio" id="west_coast" name="region" onChange={handleChange}/>
                <label htmlFor="west_coast" value="West Coast">West Coast</label>
                <br />
                <input type="radio" id="east_coast" name="region" onChange={handleChange}/>
                <label htmlFor="east_coast" value="East Coast">East Coast</label>
                <br />
            </div>

            <h2>3. General mood of the song?</h2>

            <div className="mcQ">
                <input type="radio" id="energetic" name="mood" onChange={handleChange}/>
                <label htmlFor="energetic">Energetic</label>
                <br />
                <input type="radio" id="rebellious" name="mood" onChange={handleChange}/>
                <label htmlFor="rebellious">Rebellious</label>
                <br />
                <input type="radio" id="relaxing" name="mood" onChange={handleChange}/>
                <label htmlFor="relaxing">Relaxing</label>
                <br />
                <input type="radio" id="depressive" name="mood" onChange={handleChange}/>
                <label htmlFor="depressive">Depressive</label>
            </div>

            <input type="submit" id="submit_survey" value="Get Recommendations"></input>

        </form>
    </div>
}

export default SurveyCont;

/*
<form id="hiphop_survey" onSubmit={handleSubmit}>
            <h2>1. Which era of music?</h2>
            <div className="mcQ">
                <input type="radio" id="early90s" name="years" onChange={handleChange}/>
                <label htmlFor="early90s">1990 - 1995</label>
                <br />
                <input type="radio" id="mid90s" name="years" onChange={handleChange}/>
                <label htmlFor="late90s">1996 - 2000</label>
                <br />
                <input type="radio" id="early00s" name="years" onChange={handleChange}/>
                <label htmlFor="early00s">2001 - 2005</label>
                <br />
                <input type="radio" id="late00s" name="years" onChange={handleChange}/>
                <label htmlFor="late00s">2006 - 2009</label>
            </div>

            <h2>2. Which region of music?</h2>

            <div className="mcQ">
                <input type="radio" id="west_coast" name="region" onChange={handleChange}/>
                <label htmlFor="west_coast" value="West Coast">West Coast</label>
                <br />
                <input type="radio" id="east_coast" name="region" onChange={handleChange}/>
                <label htmlFor="east_coast" value="East Coast">East Coast</label>
                <br />
                <input type="radio" id="midwest" name="region" onChange={handleChange}/>
                <label htmlFor="midwest" value="Midwest">Midwest</label>
                <br />
                <input type="radio" id="southern_states" name="region" onChange={handleChange}/>
                <label htmlFor="southern_states" value="Southern U.S.">Southern U.S.</label>
            </div>

            <h2>3. General mood of the song?</h2>

            <div className="mcQ">
                <input type="radio" id="energetic" name="mood" onChange={handleChange}/>
                <label htmlFor="energetic">Energetic</label>
                <br />
                <input type="radio" id="rebellious" name="mood" onChange={handleChange}/>
                <label htmlFor="rebellious">Rebellious</label>
                <br />
                <input type="radio" id="relaxing" name="mood" onChange={handleChange}/>
                <label htmlFor="relaxing">Relaxing</label>
                <br />
                <input type="radio" id="depressive" name="mood" onChange={handleChange}/>
                <label htmlFor="depressive">Depressive</label>
            </div>

            <h2>4. Theme of the song? </h2>

            <div className="mcQ">
                <input type="radio" id="romantic" name="theme" onChange={handleChange}/>
                <label htmlFor="romantic">Romantic</label>
                <br />
                <input type="radio" id="political" name="theme" onChange={handleChange}/>
                <label htmlFor="political">Political</label>
                <br />
                <input type="radio" id="gangsta" name="theme" onChange={handleChange}/>
                <label htmlFor="gangsta">Gangsta</label>
                <br />
                <input type="radio" id="urban_life" name="theme" onChange={handleChange}/>
                <label htmlFor="urban_life">Urban Life</label>
            </div>

            <h2>5. Solo Artist or Hip Hop Group?</h2>

            <div className="mcQ">
                <input type="radio" id="solo_artist" name="artistType" onChange={handleChange}/>
                <label htmlFor="solo_artist">Solo Artist</label>
                <br />
                <input type="radio" id="hiphop_group" name="artistType" onChange={handleChange}/>
                <label htmlFor="hiphop_group">Hip Hop Group</label>
            </div>
            <input type="submit" id="submit_survey" value="Get Recommendations"></input>
        </form>
*/