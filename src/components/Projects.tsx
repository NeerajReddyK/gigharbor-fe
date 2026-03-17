import { useNavigate } from "react-router";
import { ProjectSlide } from "./Slide";

export const Projects = () => {
  const navigate = useNavigate();

  const handleCreateProject = () => {
    navigate('/create-project');
  }

  return (
    <div>
      <div className="flex items-center justify-between px-6 h-20 bg-neutral-700 rounded-sm">
        <h3 className="text-xl font-semibold tracking-wider">Projects</h3>
        <button className="border p-2 rounded-sm" onClick={handleCreateProject}>create project</button>
      </div>
      <div>
        <ProjectSlide />
      </div>
    </div>
  );
}