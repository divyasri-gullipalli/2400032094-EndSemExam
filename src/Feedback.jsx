import React, { useState } from "react";

function Feed() {
  const [formData, setFormData] = useState({
    name: "",
    roll: "",
    email: "",
    subject: "",
    rating: "",
    comments: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Feedback Submitted Successfully!\n\n" +
      "Name: " + formData.name + "\n" +
      "Roll No: " + formData.roll + "\n" +
      "Email: " + formData.email + "\n" +
      "Subject: " + formData.subject + "\n" +
      "Rating: " + formData.rating + "\n" +
      "Comments: " + formData.comments
    );

    console.log("Student Feedback:", formData);

    // Clear the form
    setFormData({
      name: "",
      roll: "",
      email: "",
      subject: "",
      rating: "",
      comments: ""
    });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Student Feedback Form</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <label>Roll Number</label>
        <input
          type="text"
          name="roll"
          placeholder="Enter roll number"
          value={formData.roll}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <label>Subject</label>
        <select
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          style={styles.input}
        >
          <option value="">Select Subject</option>
          <option value="Maths">Maths</option>
          <option value="Physics">Physics</option>
          <option value="Computer">Computer</option>
          <option value="English">English</option>
        </select>

        <label>Rating</label>
        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          required
          style={styles.input}
        >
          <option value="">Give Rating</option>
          <option value="Excellent">Excellent</option>
          <option value="Good">Good</option>
          <option value="Average">Average</option>
          <option value="Poor">Poor</option>
        </select>

        <label>Comments</label>
        <textarea
          name="comments"
          placeholder="Write your feedback"
          value={formData.comments}
          onChange={handleChange}
          required
          style={styles.textarea}
        />

        <button type="submit" style={styles.button}>
          Submit Feedback
        </button>
      </form>
    </div>
  );
}

// Inline styles
const styles = {
  container: {
    width: "400px",
    margin: "40px auto",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#ffffff",
    boxShadow: "0 0 10px gray",
    fontFamily: "Arial"
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },
  form: {
    display: "flex",
    flexDirection: "column"
  },
  input: {
    padding: "8px",
    margin: "5px 0 10px",
    borderRadius: "5px",
    border: "1px solid #aaa"
  },
  textarea: {
    padding: "8px",
    height: "80px",
    margin: "5px 0 10px",
    borderRadius: "5px",
    border: "1px solid #aaa"
  },
  button: {
    padding: "10px",
    backgroundColor: "green",
    color: "white",
    fontSize: "16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Feed;