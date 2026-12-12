import {Link} from "react-router-dom"
const ProjectCard = (props) => {
    
  return (
    <>
    <Link to={`/projects/${props.project.id}`}>
      <div className="border border-slate-800 p-6 bg-slate-900 rounded-2xl hover:bg-slate-800 hover:border-violet-500 transition-all duration-300">
        <h2 className='font-bold text-2xl mb-2 text-white'>{props.project.title}</h2>
        <p className='text-lg mb-3 text-slate-300'>{props.project.description}</p>
        
        <div className='flex flex-wrap gap-2 mb-4'>
            {props.project.techStack.map((tech) =>(
                <span className='px-3 py-1 rounded-full text-sm bg-slate-800 text-violet-300 border border-slate-700' key = {tech}>
                    {tech}
                    </span>
            ))}
        </div>
        <span className='mb-2 inline-block px-3 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-300 border border-violet-500/20'>{props.project.category}</span>
        <hr className='mb-3'/>
        <div className='flex items-center justify-between'>
        <h4 className='inline'>{props.project.creator}</h4>
        <h4 className='inline '>{props.project.createdAt}</h4>
        </div>
      </div>
      </Link>
    </>
  )
}

export default ProjectCard
