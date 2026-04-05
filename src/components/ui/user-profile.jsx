import { ActiveStatus } from "./active-status";

const UserProfile = (props) => {
//destructuring
//const UserProfile = ({ name, address, email }) => {
//object
//const UserProfile = ({ user }) => {
    //console.log(props);
    //props.name = "hari"; //props are immutable
    //let {name, address, email} = props; //destructuring
    //name = "kale" // after destructuring, we can change the value of name
    console.log(props);
    return (
        <div>
            {/*<p>Name: {props.name}</p>
            <p>Email: {props.email}</p>
            <p>Address: {props.address}</p>*/}

            <p>Name: {props.user.name}</p>
            <p>Email: {props.user.email}</p>
            <p>Address: {props.user.address}</p>
            <ActiveStatus/>
        </div>
    );
};

export default UserProfile;