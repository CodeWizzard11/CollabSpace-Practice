import React ,{useState} from "react";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import { hover } from "motion";

const Explore = () => {
  const[searchItems , setSearchItems] = useState("");
  const[selectCategory , setSelectCategory] = useState("All Projects");
  const filterProject = projects.filter((project) => {
    
      const matchSearch = (project.title.toLowerCase().includes(searchItems.toLowerCase())
      || project.description.toLowerCase().includes(searchItems.toLowerCase()))
      || project.techStack.join(" ").toLowerCase().includes(searchItems.toLowerCase())
      
      const matchCategory = (selectCategory === "All Projects" || project.category === selectCategory)
      return matchSearch && matchCategory
  });
  const getCategoryStyle = ((category)=>{
    return (category == selectCategory) ? "text-white border-violet-500 bg-violet-500" : "border-slate-700 text-slate-300 hover:bg-slate-800"
  });
   
  return (
    <>
      <section className="flex flex-col justify-center items-center min-h-[80vh] px-6">
        <h1 className="bg-linear-to-l from-violet-400 to-cyan-400 bg-clip-text text-transparent text-4xl md:text-6xl font-bold ">
          Explore Projects
        </h1>
        <p className="text-slate-400 text-lg md:text-xl mt-6 text-center max-w-2xl">
          Discover projects, share ideas, and build something amazing together.
        </p>
        <div className="w-full max-w-2xl mt-8">
          <input
            className="w-full px-4 py-3 rounded-b-lg border border-slate-700 bg-slate-900 placeholder:text-slate-300 outline-none focus:border-violet-500 transition duration-300"
            type="text"
            placeholder="Search projects by name, technology, or keyword..." 
            value={searchItems}
            onChange={(e) => setSearchItems(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap justify-center gap-3 mt-6 ">
          <button onClick={() => setSelectCategory("All Projects")} className={`px-5 py-2 rounded-b-lg border hover:text-white transition-all duration-300 cursor-pointer
            ${getCategoryStyle("All Projects")}`}>All Projects</button>

          <button onClick={() => setSelectCategory("Web Development")} className={`px-5 py-2 rounded-b-lg border text-slate-300 hover:text-white transition-all duration-300 cursor-pointer
           ${getCategoryStyle("Web Development")}`}>Web Development</button>

          <button onClick={() => setSelectCategory("AI/ML")} className={`px-5 py-2 rounded-b-lg border hover:text-white transition-all duration-300 cursor-pointer ${getCategoryStyle("AI/ML")}`}>AI/ML</button>

          <button onClick={() => setSelectCategory("Mobile")} className={`px-5 py-2 rounded-b-lg border hover:text-white transition-all duration-300 cursor-pointer
          ${getCategoryStyle("Mobile")}`}
          >Mobile</button>

          <button onClick={() => setSelectCategory("Backend")} className={`px-5 py-2 rounded-b-lg border hover:text-white transition-all duration-300 cursor-pointer
            ${getCategoryStyle("Backend")}`}
            >Backend</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full max-w-7xl mt-10">
          {filterProject.map((project) => (
            <ProjectCard key={project.id} project = {project}/>
          ))}
        </div>  
        
          
        
      </section>
    </>
  );
};

export default Explore;
