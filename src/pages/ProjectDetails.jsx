import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
const ProjectDetails = ({projectList}) => {
  const { id } = useParams();
  const findProjects = projectList.find((project) => {
    return project.id === Number(id);
  });
  if (!findProjects) {
    return <h1>Project Not Found</h1>;
  }
  return (
    <>
      <Link
        to="/explore"
        className="w-fit mt-8 px-5 py-2 bg-violet-400 hover:bg-violet-500 text-white rounded-lg transition flex items-center gap-2"
      >
        <ArrowLeft size={24} /> Back to Explore
      </Link>
      
      <div className="min-h-screen px-6 py-12">
        <div className="uppercase tracking-widest text-violet-400 border-b border-slate-700 pb-6 mt-6">
        Project Overview 
      </div>
        <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            {findProjects.title}
          </h1>

          <p className="text-slate-300 text-lg mb-6 border-b border-slate-700 pb-6">
            {findProjects.description}
          </p>

          <h3 className="text-white font-semibold mb-3">Technologies</h3>

          <div className="flex flex-wrap gap-2 mb-6">
            {findProjects.techStack.map((tech) => (
              <span
                key={tech}
                className="bg-slate-800 text-violet-300 px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="text-slate-300 mb-2">
            Category: {findProjects.category}
          </p>

          <p className="text-slate-300 mb-2">Creator: {findProjects.creator}</p>

          <p className="text-slate-300">Created: {findProjects.createdAt}</p>
        <button className="bg-violet-500 hover:bg-violet-600 text-white p-3 rounded-xl mt-4">Edit Project</button>
        </div>
      </div>
    </>
  );
};

export default ProjectDetails;
