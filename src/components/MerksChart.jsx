import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const MerksChart = ({marksPromise}) => {
    const marksData = use(marksPromise)

    //data processing
    const data = marksData.map(s => {
        const avg = (s.physics + s.math)/ 2
        return{
            id:s.id,
            name:s.name,
            physics: s.physics,
            math: s.math,
            chemistry:s.chemistry,
            avg
        }
        
    })
    return (
        <div>
            <BarChart width={500} height={500} data={data }>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                <Bar dataKey="avg" fill="yellow"></Bar>
                <Bar dataKey='chemistry' fill='blue'></Bar>
            </BarChart>
        </div>
    );
};

export default MerksChart;