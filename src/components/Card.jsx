import React from 'react';

import Feature from '../Feature';

const Card = ({pricing}) => {
    const {name,price,description, features} = pricing;
    return (
        <div className='flex flex-col border p-4 bg-amber-600 rounded-2xl'>
            <div >
                <h1 className='text-7xl'>{name}</h1>
                <h4 className='text-3xl'>{price}</h4>
            </div>
            <div className='bg-amber-400 rounded-2xl mt-10 p-4 flex-1'>
                <p >{description}</p>
                {
                    features.map((feature, index) => <Feature key={index} feature={feature}></Feature>)
                }
            </div>
            <button className='btn w-full mt-4'>Subscribe</button>
        </div>
    );
};

export default Card;