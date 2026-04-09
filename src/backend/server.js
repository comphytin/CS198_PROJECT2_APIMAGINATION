const express = require('express');
const cors = require('cors');
const fs = require('fs');
const mysql = require('mysql2');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// SQL CONNECTION
// TODO: Create MYSQL connection using mysql.createConnection()
// You'll need: host, user, password, and database
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "838838",
    database: "hiphop_survey"
})


connection.connect(function(err) {
    if (err) {
        console.error('Error connecting to MySQL: ' + err.stack);
        return;
    }
    console.log('MySQL connected as id ' + connection.threadId);
})


function receiveRecommendations(answers) {
    const {years, region, mood} = answers;
    const recommendations = {
        '1990-1995-West Coast-Energetic': [
            {name: 'California Love', artist: '2Pac'},
            {name: 'Captain Save a Hoe', artist: 'E-40'},
            {name: 'No Vaseline', artist: 'Ice Cube'},
        ],
        '1990-1995-West Coast-Rebellious': [
            {name: 'Nuthin But a "G" Thang', artist: 'Dr. Dre'},
            {name: 'Who Am I (Whats My Name)?', artist: 'Snoop Dogg'},
            {name: 'The Way We Swing', artist: 'Digital Underground'},
        ],
        '1990-1995-West Coast-Relaxing': [
            {name: '93 til Infinity', artist: 'Souls of Mischief'},
            {name: 'It Was a Good Day', artist: 'Ice Cube'},
            {name: 'Dear Mama', artist: '2pac'},
        ],
        '1990-1995-West Coast-Depressive': [
            {name: 'Rest In Piss', artist: 'Brotha Lynch Hung'},
            {name: '24 Deep', artist: 'Brotha Lynch Hung'},
        ],
        '1990-1995-East Coast-Energetic': [
            {name: 'Live At The Barbeque', artist: 'Main Source'},
            {name: 'O.P.P.', artist: 'Naughty By Nature'},
            {name: 'Scenario', artist: 'A Tribe Called Quest'},
        ],
        '1990-1995-East Coast-Rebellious': [
            {name: 'Throw Ya Gunz', artist: 'Onyx'},
            {name: 'Shook Ones Part II', artist: 'Mobb Deep'},
            {name: 'N.Y. State of Mind', artist: 'Nas'},
        ],
        '1990-1995-East Coast-Relaxing': [
            {name: 'Electric Relaxation', artist: 'A Tribe Called Quest'},
            {name: 'The World Is Yours', artist: 'Nas'},
            {name: 'Breakadawn', artist: 'De La Soul'},
        ],
        '1990-1995-East Coast-Depressive': [
            {name: 'Peer Pressure', artist: 'Mobb Deep'},
            {name: 'Suicidal Thoughts', artist: 'The Notorious B.I.G.'},
            {name: 'Trife Life', artist: 'Mobb Deep'},
        ],


        '1996-2000-West Coast-Energetic': [
            {name: 'Still D.R.E.', artist: 'Dr. Dre'},
            {name: 'Forgot about Dre', artist: 'Dr. Dre'}
        ],
        '1996-2000-West Coast-Rebellious': [
            {name: 'All The Critics in New York', artist: 'Westside Connection'},
            {name: 'Da Real Deal', artist: 'Mac Dre'},
            {name: 'X', artist: 'Xzibit'}
        ],
        '1996-2000-West Coast-Relaxing': [
            {name: 'You Never Knew', artist: 'Hieroglyphics'},
            {name: 'Nobody Does It Better', artist: 'Nate Dogg'}
        ],
        '1996-2000-West Coast-Depressive': [
            {name: 'Life Goes On', aritst: '2Pac'}
        ],
        '1996-2000-East Coast-Energetic': [
            {name: 'Twinz', artist: 'Big Pun'},
            {name: 'Mo Money Mo Problems', artist: 'The Notorious B.I.G.'}
        ],
        '1996-2000-East Coast-Rebellious': [
            {name: "Ruff Ryder's Anthem", artist: 'DMX'},
            {name: 'Ms. Fat Booty', artist: 'Mos Def'}
        ],
        '1996-2000-East Coast-Relaxing': [
            {name: 'Find A Way', artist: 'A Tribe Called Quest'},
            {name: 'Little Brother', artist: 'Black Star'}
        ],
        '1996-2000-East Coast-Depressive': [
            {name: 'Dead Presidents II', artist: 'Jay-Z'},
            {name: 'I Gave You Power', artist: 'Nas'},
            {name: 'Hell on Earth (Front Lines)', artist: 'Mobb Deep'}
        ],
    }
    let key = `${years}-${region}-${mood}`;

    return recommendations[key];
}

function insertSurveyData(answers) {
    const {years, region, mood} = answers;
    
    console.log('📝 Attempting to insert:', {years, region, mood});
    
    const query = "INSERT INTO hiphop_types (years, region, mood) VALUES (?, ?, ?)";
    connection.query(query, [years, region, mood], 
        (err, result) => {
            if (err) {
                console.log("Database Error:", err.message);
                console.log("   SQL State:", err.sqlState);
                console.log("   Error Code:", err.code);
                return;
            }
            console.log("Survey data successfully stored in the database. ID:", result.insertId);
        }
    );
}


const SURVEYS_FILE = path.join(__dirname, 'surveys.json'); 
const NUMBERS_FILE = path.join(__dirname, 'numbers.json');

app.post('/api/recommend', (req, res) => {
    console.log('Received:', req.body);
    
    fs.appendFileSync(SURVEYS_FILE, JSON.stringify({
        timestamp: new Date(),
        answers: req.body
    }) + '\n');
    
    console.log(`✅ Saved to: ${SURVEYS_FILE}`);  
    
    const answers = req.body;
    
    const given_songs = receiveRecommendations(answers);
    insertSurveyData(answers);
    
    res.json({ recommendations: given_songs });
});

const PORT = 5001;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:5001`);
    console.log(`Saving surveys to: ${path.join(__dirname, 'surveys.json')}`);
});