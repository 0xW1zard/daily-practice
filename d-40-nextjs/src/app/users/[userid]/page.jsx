import React from 'react';

const page = async ({params}) => {
    const {userid} = await params;
    console.log(userid);
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userid}`);
    const user = await res.json();
    console.log('show user:', user);
    return (
        <div>
            <h1>{user.phone}</h1>
            <p>{user.email}</p>
        </div>
    );
};

export default page;