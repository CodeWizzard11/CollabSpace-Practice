import { useState } from "react";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import { X } from "lucide-react";

const Explore = (props) => {
  const [searchItems, setSearchItems] = useState("");
  const [selectCategory, setSelectCategory] = useState("All Projects");
  const [sortOrder, setSortOrder] = useState("newest");

  const filterProject = props.projectList.filter((project) => {
    const matchSearch =
      project.title.toLowerCase().includes(searchItems.toLowerCase()) ||
      project.description.toLowerCase().includes(searchItems.toLowerCase()) ||
      project.techStack
        .join(" ")
        .toLowerCase()
        .includes(searchItems.toLowerCase());

    const matchCategory =
      selectCategory === "All Projects" || project.category === selectCategory;
    return matchSearch && matchCategory;
  });

  const getCategoryStyle = (category) => {
    return category == selectCategory
      ? "text-white border-violet-500 bg-violet-500"
      : "border-slate-700 text-slate-300 hover:bg-slate-800";
  };
 
  const sortedProjects = [...filterProject].sort((a, b) => {
  if (sortOrder === "newest") {
    return new Date(b.createdAt) - new Date(a.createdAt);
  } else if (sortOrder === "oldest") {
    return new Date(a.createdAt) - new Date(b.createdAt);
  } else {
    return a.title.localeCompare(b.title);
  }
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
        <div className="w-full max-w-2xl mt-8 relative">
          <input
            className="w-full px-4 py-3 rounded-b-lg border border-slate-700 bg-slate-900 placeholder:text-slate-300 outline-none focus:border-violet-500 transition duration-300"
            type="text"
            placeholder="Search projects by name, technology, or keyword..."
            value={searchItems}
            onChange={(e) => setSearchItems(e.target.value)}
          />
          {searchItems.length > 0 && (
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors cursor-pointer"
              onClick={() => setSearchItems("")}
            >
              {<X size={24} />}
            </button>
          )}
        </div>

        <div className="w-full max-w-7xl flex justify-end mt-8">
          <select name="filter"
          onChange={(e) => setSortOrder(e.target.value)} value = {sortOrder}id="filterElements"
          className="bg-sky-900 text-slate-300 border border-slate-700 px-4 py-2 oultine-none focus:border-violet-500 cursor-pointer">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="az">A-Z</option>
          </select>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-6 ">
          <button
            onClick={() => setSelectCategory("All Projects")}
            className={`px-5 py-2 rounded-b-lg border hover:text-white transition-all duration-300 cursor-pointer
            ${getCategoryStyle("All Projects")}`}
          >
            All Projects
          </button>

          <button
            onClick={() => setSelectCategory("Web Development")}
            className={`px-5 py-2 rounded-b-lg border text-slate-300 hover:text-white transition-all duration-300 cursor-pointer
           ${getCategoryStyle("Web Development")}`}
          >
            Web Development
          </button>

          <button
            onClick={() => setSelectCategory("AI/ML")}
            className={`px-5 py-2 rounded-b-lg border hover:text-white transition-all duration-300 cursor-pointer ${getCategoryStyle("AI/ML")}`}
          >
            AI/ML
          </button>

          <button
            onClick={() => setSelectCategory("Mobile")}
            className={`px-5 py-2 rounded-b-lg border hover:text-white transition-all duration-300 cursor-pointer
          ${getCategoryStyle("Mobile")}`}
          >
            Mobile
          </button>

          <button
            onClick={() => setSelectCategory("Backend")}
            className={`px-5 py-2 rounded-b-lg border hover:text-white transition-all duration-300 cursor-pointer
            ${getCategoryStyle("Backend")}`}
          >
            Backend
          </button>
        </div>

        
        <div className="w-full text-center mt-8 max-w-7xl text-slate-400 text-sm">
          Showing {filterProject.length} projects
        </div>

        <div
          className={
            "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full max-w-7xl mt-10 "
          }
        >
          {filterProject.length === 0 ? (
            <p className="text-slate-400 text-lg text-center col-span-full">
              No projects found. Try a different search or category.
            </p>
          ) : sortOrder == "newest" ? (
            sortedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : sortOrder == "oldest" ? (
            sortedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            sortedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          )}
        </div>
      </section>
    </>
  );
};

export default Explore;
