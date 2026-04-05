import React, { useState } from 'react';
import Button from '../components/ui/button.jsx'
import UserProfile from '../components/ui/user-profile.jsx';
import Counter from '../components/ui/counter.jsx';

const Home = () => {
    const [show, setShow] = useState(true);

    const onClick = () => {
        setShow((prev) => !prev)
    };
    return (
    <div style={{minHeight: "100vh"}}>
    <h1>Home Page</h1>
    <Button onClick={onClick}/>
      {show && <UserProfile 
        user = {{name:'ram', email:'ram@gmail.com', address:'kathmandu'}}
      />}
      
    </div>
    );
};

export default Home;
