import { useQueries } from "@tanstack/react-query";
import { useParams } from "react-router";
import type { ProposalType } from "../types/serviceTypes";

export const ProjectId = () => {
  const { projectId } = useParams();
  const beUrl = import.meta.env.VITE_BE_URL;
  const token = localStorage.getItem("token");

  const fetchProjectWithId = async () => {
    const response = await fetch(`${beUrl}/projects/${projectId}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return await response.json();
  }

  const fetchProposalsWithProjectId = async () => {
    const response = await fetch(`${beUrl}/proposals/${projectId}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return await response.json();
  }

  const results = useQueries({
    queries: [
      {queryKey: ["projectIdData"], queryFn: fetchProjectWithId, staleTime: Infinity},
      {queryKey: [`proposalsForProjectId/${projectId}`], queryFn: fetchProposalsWithProjectId, staleTime: Infinity}
    ]
  });

  const {data: projectIdData, isSuccess: projectIsSuccess} = results[0];
  const {data: proposalsData, isSuccess: proposalIsSuccess} = results[1];

  if(proposalIsSuccess) {
    console.log("proposal data: ", proposalsData.data);
  }

  return (
    <div>
      {projectIsSuccess && projectIdData.data && (
        <div>
          <div>
            <div>{projectId}</div>
            <div>{projectIdData.data.category}</div>
            <div>{projectIdData.data.title}</div>
            <div>{projectIdData.data.description}</div>
            <div>{projectIdData.data.budget_max}</div>
          </div>
          <h3>Proposals</h3>
          <div>
            {
              proposalIsSuccess && proposalsData.data && proposalsData.data.map((proposal: ProposalType) => {
                return (
                  <div key={proposal.id}>
                    <div>{proposal.cover_letter}</div>
                    <div>{proposal.estimated_duration}</div>
                    <div>{proposal.proposed_price}</div>
                  </div>
                )
              })
            }
          </div>
        </div>
      )}
    </div>
  );
}