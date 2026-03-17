import { useRef } from "react"

export const Card = ({title, description, category, status}: {title: string, description: string, category: string, status?: string}) => {
  const conatinerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  
  const handleMouseEnter = () => {
    if(titleRef.current) titleRef.current.style.transform = `translateZ(50px)`
    if(descriptionRef.current) descriptionRef.current.style.transform = `translateZ(40px)`
    if(categoryRef.current) categoryRef.current.style.transform = `translateZ(40px)`
    if(statusRef.current) statusRef.current.style.transform = `translateZ(50px)`
  }

  const handleMouseLeave = () => {
    if(titleRef.current) titleRef.current.style.transform = `translateZ(0)`
    if(descriptionRef.current) descriptionRef.current.style.transform = `translateZ(0)`
    if(categoryRef.current) categoryRef.current.style.transform = `translateZ(0)`
    if(statusRef.current) statusRef.current.style.transform = `translateZ(0)`

  }

  return (
    <div
      ref={conatinerRef}
      className=""
      style={{perspective: "1000px"}}
    >
      <div className="p-4 transition-all duration-200 ease-linear"
        style={{transformStyle: "preserve-3d"}}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={titleRef}
          className="transition duration-200"
        >
          Title: {title}
        </div>
        <div
          ref={descriptionRef}
          className="transition duration-200"
        >
          description: {description}
        </div>
        <div
          ref={categoryRef}
          className="transition duration-200"
        >
          category: {category}
        </div>
        {
          status && 
          <div
            ref={statusRef}
            className="transition duration-200"
          >
            status: {status}
          </div>
        }
      </div>
    </div>
  )
}