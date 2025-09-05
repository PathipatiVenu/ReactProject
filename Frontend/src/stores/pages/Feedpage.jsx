// frontend/src/pages/Feedpage.jsx
import React, { useState } from "react";
import Navbar from "../components/Navbar";

const Feedpage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [feedbacks, setFeedbacks] = useState([]);
  const [showList, setShowList] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Submit failed");
      }

      const saved = await res.json();
      alert("✅ Feedback submitted");
      setForm({ name: "", email: "", message: "" });
      if (showList) setFeedbacks((s) => [saved, ...s]);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  const fetchFeedbacks = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/feedback");
      if (!res.ok) throw new Error("Could not fetch feedbacks");
      const data = await res.json();
      setFeedbacks(data);
      setShowList(true);
    } catch (err) {
      console.error(err);
      alert("Failed to load feedbacks");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="feedback-container">
        <h2 className="feedback-title">💬 Feedback Form</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="feedback-input"
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="feedback-input"
            value={form.email}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Feedback"
            className="feedback-textarea"
            value={form.message}
            onChange={handleChange}
          />
          <button type="submit" className="feedback-button">
            Submit Feedback
          </button>
        </form>

        <button onClick={fetchFeedbacks} className="view-button">
          {loading ? "Loading..." : "View Feedback"}
        </button>

        {showList && (
          <div className="feedback-list">
            <h3 className="feedback-list-title">📋 Submitted Feedbacks</h3>
            {feedbacks.length === 0 ? (
              <p>No feedbacks yet</p>
            ) : (
              feedbacks.map((fb) => (
                <div className="feedback-card" key={fb._id}>
                  <p><strong>{fb.name}</strong> ({fb.email})</p>
                  <p>{fb.message}</p>
                  <small>{new Date(fb.createdAt).toLocaleString()}</small>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Feedpage;
