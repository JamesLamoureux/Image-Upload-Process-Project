import React, {useState, useEffect } from 'react'

// useState: use state variable (from the BE)
// useEffect: use the same state variable to render the data on the page (from the BE)

function App() {
  // data = actual variable
  // setData - what to use to manipulate variable (manipulate the state)
  const [data, setData] = useState([{}]);

  useEffect(() => {
    fetch("/members").then(
      res => res.json()
    ).then(
      data => {
        setData(data);
        console.log("data", data);
      }
    )
  }, []);
  
  return (
    <div>
      {(typeof data.members === "undefined") ? (
        <p>Loading...</p>
      ) : (
        data.members.map((member, i) => (
          <p key={i}>{member}</p>
        ))
      )}
    </div>
  )
}

export default App