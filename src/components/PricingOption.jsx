import React, { use } from 'react';
import Card from './Card';


const PricingOption = ({PricingPromise}) => {
    const pricingData= use(PricingPromise)
    return (
        <div>
            <h2 className='text-5xl'>Our Membership</h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {
                    pricingData.map(pricing => <Card key={pricing.id} pricing={pricing}></Card>)
                }
            </div>
        </div>
    );
};

export default PricingOption;