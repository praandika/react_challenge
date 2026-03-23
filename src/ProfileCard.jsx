import {useState} from "react"

function ProfileCard({name, role}) {
    const [isAvailable, setAvailable] = useState(false)

    function toggleStatus() {
        setAvailable(!isAvailable)
    }

    return (
        <div style={styles.card}>
            <h1>{name}</h1>
            <p>{role}</p>

            <p style={{ marginTop: "15px" }}>
                Status:{" "}
                <strong style={{ color: isAvailable ? "lime" : "red" }}>
                    {isAvailable ? "Available for Hire" : "Not Available"}
                </strong>
            </p>

            <button onClick={toggleStatus} style={styles.button}>
                Toggle Status
            </button>
        </div>
    )
}

const styles = {
    card: {
        padding: "40px",
        backgroundColor: "#1e1e1e",
        borderRadius: "12px",
        textAlign: "center",
        color: "white"
    },

    button: {
        marginTop: "20px",
        padding: "10px 20px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
    }
}

export default ProfileCard