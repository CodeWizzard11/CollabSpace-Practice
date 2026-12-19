import ProjectCard from "../components/ProjectCard";
import { useState } from "react";

const Dashboard = (props) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [showForm, setShowForm] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    if(!title.trim() || !description.trim()){
        alert("Please Provide the Project Title and Description")
        return
    }
    const newProject = {
      id: Date.now(),
      title: title,
      description: description,
      techStack: techStack.split(",").map((tech) => tech.trim()).filter((tech) => tech != ""),
      category: category,
      creator : "Arpan",
      createdAt : new Date().toISOString().split("T")[0]
    };
    props.setProjectList((prevProject) => [...prevProject, newProject])
    setTitle("");
    setDescription("");
    setTechStack("");
    setCategory("Web Development");
    setShowForm(false);
    console.log(newProject);
  };

  return (
    <>
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold text-white">My Dashboard</h1>
        <p className="text-slate-400 mt-2">
          Manage your projects and track your collaboration activity.
        </p>
        <button
          className="bg-violet-500 hover:bg-violet-600 mt-6 px-6 py-3 rounded-lg w-full"
          onClick={() => setShowForm(true)}
        >
          + Create Project
        </button>
        {showForm && (
          <form onSubmit={handleSubmit} className="w-full max-w-2xl mt-8 p-6 md:p-8 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col gap-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your project title"
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-violet-500 transition"
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter Project Description"
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-violet-500 transition min-h-32 resize-y" 
            />
            <input
              type="text"
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
              placeholder="Enter technologies (e.g. React, Java, Spring Boot)"
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-violet-500 transition"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-violet-500 transition"
            >
              <option value="Web Development">Web Development</option>
              <option value="Mobile">Mobile</option>
              <option value="AI/ML">AI/ML</option>
              <option value="Backend">Backend</option>
              <option value="Other">Other</option>
            </select>
            <button type="submit" className="bg-violet-500 hover:bg-violet-600 text-white font-semibold py-3 rounded-lg transition duration-300" >Create Project</button>
          </form>
        )}
        <div className="text-xl text-slate-400 mt-2">
          Total Projects : {props.projectList.length}
        </div>
        <div>
          <h1 className="mx-auto w-full max-w-6xl text-white md:text-4xl text-center text-2xl mt-6">
            Your Project
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {props.projectList.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
