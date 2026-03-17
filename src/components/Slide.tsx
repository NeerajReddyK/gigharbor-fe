import { useEffect, useRef } from "react"
import { useQuery } from "@tanstack/react-query";
import type { ProjectType, serviceType } from "../types/serviceTypes";
import { Card } from "./Card";
import { useNavigate } from "react-router";

const beUrl = import.meta.env.VITE_BE_URL;
const token = localStorage.getItem("token");
const fetchProjects = async () => {
  const response = await fetch(`${beUrl}/projects`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.json();
}

export const ProjectSlide = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLUListElement>(null);
  const {data: projectsData, isSuccess} = useQuery({
    queryKey: ['projects'],
    queryFn: fetchProjects,
    staleTime: Infinity
  });

  useEffect(() => {
    addAnimation()
  }, []);

  const addAnimation = () => {
    if(containerRef.current && scrollRef.current) {
      const scrollContent = Array.from(scrollRef.current.children);

      scrollContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if(scrollRef.current) scrollRef.current.appendChild(duplicatedItem);
      })

      containerRef.current.style.setProperty("animation-direction", "forwards");
      containerRef.current.style.setProperty("animation-duration", "100ms");
    }
  }
  const navigate = useNavigate();

  const handleProjectClick = (projectId: string) => {
    navigate(`/project/${projectId}`);
  }

  return (
    <div className=" antialiased overflow-hidden">
      <div
        ref={containerRef}
        className="p-6 relative z-20 max-w-7xl overflow-hidden mask-[linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]"
      >
        <ul
          ref={scrollRef}
          className="flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4 animate-scroll hover:paused cursor-pointer"
        >
          {
            isSuccess && projectsData.data && projectsData.data.map((project: ProjectType) => {
              return (
                <li className="border" key={project.id} onClick={() => handleProjectClick(project.id)}>
                  <Card title={project.title} description={project.description} category={project.category} status={project.status} />
                </li>
              )
            })
          }
        </ul>
      </div>
    </div>
  )
}

const fetchServices = async () => {
  const response = await fetch(`${beUrl}/services`, {
    method:'GET',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.json();
}

export const ServiceSlide = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLUListElement>(null);
  const {data: servicesData, isSuccess} = useQuery({
    queryKey: ['services'],
    queryFn: fetchServices,
    staleTime: Infinity
  });

  useEffect(() => {
    addAnimation()
  }, []);

  const addAnimation = () => {
    if(containerRef.current && scrollRef.current) {
      const scrollContent = Array.from(scrollRef.current.children);

      scrollContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if(scrollRef.current) scrollRef.current.appendChild(duplicatedItem);
      })

      containerRef.current.style.setProperty("animation-direction", "forwards");
      containerRef.current.style.setProperty("animation-duration", "1s");
    }
  }
  const navigate = useNavigate();

  const handleServiceClick = (serviceId: string) => {
    navigate(`/service/${serviceId}`);
  }

  return (
    <div className=" antialiased overflow-hidden">
      <div
        ref={containerRef}
        className="p-6 relative z-20 max-w-7xl overflow-hidden mask-[linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]"
      >
        <ul
          ref={scrollRef}
          className="flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4 animate-scroll hover:paused cursor-pointer"
        >
          {
            isSuccess && servicesData.data && servicesData.data.map((service: serviceType) => {
              return (
                <li className="border" key={service.id} onClick={() => handleServiceClick(service.id)}>
                  <Card title={service.title} description={service.description} category={service.category} />
                </li>
              )
            })
          }
        </ul>
      </div>
    </div>
  )
}