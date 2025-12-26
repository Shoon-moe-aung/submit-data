import { useRef, useState } from "react";

export default function SubmitData() {
  const usernameRef = useRef();
  const firstnameRef = useRef();
  const lastnameRef = useRef();
  const hobbyRefs = useRef([]);

  const [gender, setGender] = useState("Male");
  const [role, setRole] = useState("General Staff");
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState({});

  const hobbies = ["Music", "Movies", "Plastic Models"];

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedHobbies = hobbyRefs.current
      .filter((h) => h?.checked)
      .map((h) => h.value);

    setResult({
      username: usernameRef.current.value,
      firstname: firstnameRef.current.value,
      lastname: lastnameRef.current.value,
      gender,
      hobbies: selectedHobbies,
      role,
    });

    setSubmitted(true);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#1e1e1e",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div style={{
        background: "#fff",
        padding: "20px",
        width: "280px",
        fontFamily: "Times New Roman",
        fontSize: "14px"
      }}>
        {!submitted ? (
          <>
            <div>
              <label>Username</label><br />
              <input ref={usernameRef} />
            </div>

            <div>
              <label>Firstname</label><br />
              <input ref={firstnameRef} />
            </div>

            <div>
              <label>Lastname</label><br />
              <input ref={lastnameRef} />
            </div>

            <div>
              <b>Gender</b><br />
              <label><input type="radio" name="gender" value="Male" onChange={() => setGender("Male")} /> Male</label><br />
              <label><input type="radio" name="gender" value="Female" onChange={() => setGender("Female")} /> Female</label><br />
              <label><input type="radio" name="gender" value="Others" onChange={() => setGender("Others")} /> Others</label>
            </div>

            <div>
              <b>Hobbies</b><br />
              {hobbies.map((h, i) => (
                <label key={h}>
                  <input
                    type="checkbox"
                    value={h}
                    ref={(el) => (hobbyRefs.current[i] = el)}
                  /> {h}
                  <br />
                </label>
              ))}
            </div>

            <div>
              <label>Role</label><br />
              <select onChange={(e) => setRole(e.target.value)}>
                <option>General Staff</option>
                <option>Developer</option>
                <option>System Analyst</option>
              </select>
            </div>

            <br />
            <button onClick={handleSubmit}>Submit</button>
          </>
        ) : (
          <>
            <p>Username: <span style={{ color: "red" }}>{result.username}</span></p>
            <p>Firstname: <span style={{ color: "red" }}>{result.firstname}</span></p>
            <p>Lastname: <span style={{ color: "red" }}>{result.lastname}</span></p>
            <p>Gender: <span style={{ color: "red" }}>{result.gender}</span></p>
            <p>Hobbies: <span style={{ color: "red" }}>{result.hobbies.join(", ")}</span></p>
            <p>Role: <span style={{ color: "red" }}>{result.role}</span></p>

            <button onClick={() => setSubmitted(false)}>Back to form</button>
          </>
        )}
      </div>
    </div>
  );
}