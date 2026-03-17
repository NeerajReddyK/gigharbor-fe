import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";

export const ServiceId = () => {
  const {serviceId} = useParams();
  const beUrl = import.meta.env.VITE_BE_URL;
  const token = localStorage.getItem("token");
  console.log("serviceId: ", serviceId);
  const fetchService = async () => {
    const response = await fetch(`${beUrl}/services/${serviceId}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return await response.json();
  }

  const {data: serviceIdData, isSuccess} = useQuery({
    queryKey: [`serviceId`],
    queryFn: fetchService,
    staleTime: Infinity
  });

  if(isSuccess) {
    console.log("serviceIdData.data: ", serviceIdData.data);
  }
  return (
    <div>
      <div>Hello</div>
      {isSuccess && serviceIdData.data && (
        <div>
          <div>{serviceIdData.data.category}</div>
          <div>{serviceIdData.data.description}</div>
          <div>{serviceIdData.data.price}</div>
          <div>{serviceIdData.data.pricing_type}</div>
          <div>{serviceIdData.data.delivery_days}</div>
        </div>
      )}
    </div>
  );
}