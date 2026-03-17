import { useNavigate } from "react-router";
import { ServiceSlide } from "./Slide";

export const Services = () => {
  const navigate = useNavigate();

  const handleCreateService = () => {
    navigate('/create-service');
  }
  return (
    <div>
      <div className="flex items-center justify-between px-6 h-20 bg-neutral-700 rounded-sm">
        <h3 className="text-xl font-semibold tracking-wider">Services</h3>
        <button className="border p-2 m-2 rounded-sm" onClick={handleCreateService}>create service</button>
      </div>
      <div>
        <ServiceSlide />
      </div>
    </div>
  );
}