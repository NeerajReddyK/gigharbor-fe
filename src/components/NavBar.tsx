import { useNavigate } from "react-router";

export const NavBar = () => {
  const name = localStorage.getItem("name") || "U";
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between h-20 px-6 pr-8 text-2xl bg-neutral-700 rounded-sm">
      <div className="tracking-wide font-semibold">
        GigHarbor
      </div>
      <div className="cursor-pointer font-bold rounded-full " onClick={() => navigate("/profile")}>
        {name.slice(0, 1)}
      </div>
    </div>
  )
}