import React from 'react';

const Title = ({children}) => {
    return (
        <div className='bg-linear-60 from-sky-50 to-sky-200 p-3 rounded
        text-black'>
            <div className='text-5xl font-bold'>{children}</div>
        </div>
    );
};

export default Title;