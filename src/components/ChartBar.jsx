import React from 'react';
import { Line, LineChart, YAxis, XAxis } from 'recharts';


const result = [
  {
    "id": 1,
    "name": "Ayesha Khan",
    "physics": 78,
    "chemistry": 82,
    "math": 91
  },
  {
    "id": 2,
    "name": "Rahim Uddin",
    "physics": 65,
    "chemistry": 70,
    "math": 75
  },
  {
    "id": 3,
    "name": "Nusrat Jahan",
    "physics": 88,
    "chemistry": 85,
    "math": 92
  },
  {
    "id": 4,
    "name": "Tanvir Alam",
    "physics": 55,
    "chemistry": 60,
    "math": 58
  },
  {
    "id": 5,
    "name": "Mitu Akter",
    "physics": 92,
    "chemistry": 89,
    "math": 95
  },
  {
    "id": 6,
    "name": "Hasibul Haque",
    "physics": 73,
    "chemistry": 68,
    "math": 80
  },
  {
    "id": 7,
    "name": "Shila Rani",
    "physics": 84,
    "chemistry": 79,
    "math": 87
  },
  {
    "id": 8,
    "name": "Imran Hossain",
    "physics": 61,
    "chemistry": 72,
    "math": 69
  },
  {
    "id": 9,
    "name": "Farhana Akter",
    "physics": 90,
    "chemistry": 94,
    "math": 88
  },
  {
    "id": 10,
    "name": "Rafiul Islam",
    "physics": 76,
    "chemistry": 81,
    "math": 85
  }
]

const ChartBar = () => {
    return (
        <div>
            <LineChart width={800} height={500} data={result}>
                <XAxis dataKey="name" stroke="#8884d8" />
                <YAxis></YAxis>
                <Line dataKey="math"></Line>
                 <Line dataKey="chemistry" stroke='red'></Line>
            </LineChart>
        </div>
    );
};

export default ChartBar;