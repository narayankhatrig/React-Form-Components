import React, { useState } from 'react';

const ContactUsForm = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const onNameChange = (e) => {
        console.log("name changed", e.target.value);
        setName(e.target.value);
    };

    const onEmailChange = (e) => {
        console.log("email changed", e.target.value);
        setEmail(e.target.value);
    };
    const onMessageChange = (e) => {
        console.log("message changed", e.target.value);
        setMessage(e.target.value);
    };

    const onSubmit = async (e) => {
        const data = {
            name,
            email,
            message,
        };
        e.preventDefault();
        console.log("form submitted", data);
        //await fetch("http://localhost:8080/api/contact-us", {
         //   method: "POST",
          //  body: JSON.stringify(data),
        //});
    };

  return (
    <div style={{
        width:'300px', 
        margin: '0px auto', 
        border:'1px solid gray',
        borderRadius: '10px',
        padding:'20px 20px',
        boxSizing: 'border-box'
        }}
    >
        <h5>Send us a message</h5>
        <form
        onSubmit={onSubmit}
            style={{
                display:'flex', 
                flexDirection: 'column', 
                alignItems: 'start',
                gap: '10px'
                }}
        >

            <div style={{
                display:'flex', 
                flexDirection: 'column', 
                alignItems: 'start',
                gap: '6px',
                width: "100%"
                }}
            >
                <label>Full Name</label>
                <input style={{width: "100%" , padding: '10px 5px'}} type="Text" required={true} placeholder='John Doe' onChange={onNameChange} name="name" autoComplete='true' />
            </div>

            <div style={{
                display:'flex', 
                flexDirection: 'column', 
                alignItems: 'start',
                gap: '6px',
                width: "100%"
                }}
            >
                <label>Email</label>
                <input style={{width: "100%", padding: '10px 5px'}} type="email" required={true} placeholder='johndoe@gmail.com' onChange={onEmailChange} name="email" autoComplete='true' />
            </div>

            

            <div style={{
                display:'flex', 
                flexDirection: 'column', 
                alignItems: 'start',
                gap: '6px',
                width: "100%"
                }}
            >
                <label>Message</label>
                <textarea 
                style={{width: "100%", padding:'10px 5px'}} 
                type="Text" 
                required={true}
                placeholder='John Doe'
                onChange={onMessageChange}
                name={"message"} />
            </div>

            <button style={{marginTop: "10px", padding: "10px 5px", width: "100%"}}>Send Message</button>
        </form>
    </div>

  );
};

export default ContactUsForm;
