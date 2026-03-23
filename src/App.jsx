import { useEffect, useState } from "react"

function App() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
  }, [])

  return (
    <div style={{ padding: "40px", background: "#121212", minHeight: "100vh", color: "white"}}>
      <h1>Users List</h1>

      {
        users.map((tampil) => (
          <div key={tampil.id} style={{ marginTop: "15px" }}>
            <h3>{tampil.name}</h3>
            <p>{tampil.email}</p>
            <p>{tampil.address.geo.lat} {tampil.address.geo.lng}</p>
          </div>
        ))
      }
    </div>

    // <div style={styles.container}>
    //   <ProfileCard
    //     name="I Wayan Andika Pranayoga, S.Kom"
    //     role="Data Analyst | Full Stack Developer | Business Intelligence"
    //   />
    // </div>
  )
}

export default App