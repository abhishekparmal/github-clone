import React, { useState } from "react";
import axios from "axios";

const CreateRepo = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const owner = localStorage.getItem("userId");
    if (!owner) return alert("User not logged in");

    try {
      const res = await axios.post("http://localhost:3000/repo/create", {
        owner,
        name,
        description,
        visibility,
      });

      alert("Repository Created!");
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert("Error creating repository");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create New Repository</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Repository Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <select onChange={(e) => setVisibility(e.target.value === "public")}>
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>

        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default CreateRepo;
