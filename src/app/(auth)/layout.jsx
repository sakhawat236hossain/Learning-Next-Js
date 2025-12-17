import React from 'react';

const AuthLayout = ({children}) => {
    return (
        <div className='flex min-h-screen gap-5'>
            <div className='flex-2'>{children}</div>
            <div className='flex-1 bg-sky-600 p-5 flex justify-center items-center'>
                <h3>welcome for authentication</h3>
            </div>
        </div>
    );
};

export default AuthLayout;