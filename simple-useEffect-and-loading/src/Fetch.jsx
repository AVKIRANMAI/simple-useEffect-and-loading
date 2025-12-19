// import React,{useEffect} from "react";
// function Fetch({Username,Email,Phone}){
//     useEffect(()=>{
//         fetch("https://jsonplaceholder.typicode.com/users/1")
//     },[]);
//     return(
//         <div>
//             <h3>UserName:{Username}</h3>
//             <h3>Email:{Email}</h3>
//             <h3>Phone:{Phone}</h3>
//         </div>
//     )
// }
// export default Fetch
import React, { useState, useEffect } from "react";

function UserData() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((response) => response.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching user data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2>User Data</h2>
      {user ? (
        <div>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
        </div>
      ) : (
        <p>No user data available</p>
      )}
    </div>
  );
}

export default UserData;

