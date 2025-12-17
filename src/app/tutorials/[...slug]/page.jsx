import Title from '@/Components/Title';
import React from 'react';

const TutorialPage =async ({params}) => {
    const {technology,topic,page_no,subject}=await params
    return (
        <div>
            <Title>{technology} tutorials</Title>
            <h2>{topic}</h2><hr />
            <div className='flex justify-between'> 
                <h2>{subject}</h2>
                <p>{page_no}</p>
            </div>
        </div>
    );
};

export default TutorialPage;