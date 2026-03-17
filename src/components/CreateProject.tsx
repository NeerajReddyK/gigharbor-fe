
import { useState } from "react";
import "../styles/CreateProject.css";
import { useMutation } from "@tanstack/react-query";

export const CreateProject = () => {
  const beUrl = import.meta.env.VITE_BE_URL;
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    budgetMin: 0,
    budgetMax: 0,
    deadline: "" 
  });
  const token = localStorage.getItem("token");

  // create mutation inside.
  const createProject = async () => {
    const response = await fetch(`${beUrl}/projects`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    return await response.json();
  }
  const mutation = useMutation({
    mutationFn: createProject
  });
  if(mutation.isSuccess && mutation.data.error_details) {
    console.log("error_details: ", mutation.data.error_details);
  }
  if(mutation.isSuccess && mutation.data.data) {
    console.log("data: ", mutation.data.data);
  }

  return (
    <div className="create-project-container">
      <div>
        <label htmlFor="title">Title: </label>
        <input type="text" id="title" onChange={(e) => setFormData({...formData, title: e.target.value})} />
      </div>
      <div>
        <label htmlFor="description">Description: </label>
        <input type="text" id="description" onChange={(e) => setFormData({...formData, description: e.target.value})} />
      </div>
      <div>
        <label htmlFor="category">Category: </label>
        <input type="text" id="category" onChange={(e) => setFormData({...formData, category: e.target.value})} />
      </div>
      <div>
        <label htmlFor="budgetMin">Minimum Budget: </label>
        <input type="text" id="budgetMin" onChange={(e) => setFormData({...formData, budgetMin: Number(e.target.value)})} />
      </div>
      <div>
        <label htmlFor="budgetMax">Maximum Budget: </label>
        <input type="text" id="budgetMax" onChange={(e) => setFormData({...formData, budgetMax: Number(e.target.value)})} />
      </div>
      <div>
        <label htmlFor="deadline">Deadline: </label>
        <input type="date" id="deadline" onChange={(e) => setFormData({...formData, deadline: e.target.value})} />
      </div>
      <button onClick={() => mutation.mutate()}>create project</button>
      {
        mutation.isSuccess && mutation.data.success && (
          <div>Project created</div>
        )
      }
    </div>
  );
}