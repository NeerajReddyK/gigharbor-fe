import { useUserProfile } from "../hooks/useUserProfile";

export const Profile = () => {
  const { data: userData, isSuccess } = useUserProfile();

  return (
    <div>
      <div>Hello</div>
      {
        isSuccess && (
          <div>
            <div>Name: {userData.data.name}</div>
            <div>Email: {userData.data.email}</div>
            <div>Role: {userData.data.role}</div>
            <div>Skills: {userData.data.skills.length === 0 ? "No skills added yet": userData.data.skills}</div>
            <div>Hourly Rate: {userData.data.hourly_rate ?? 0}</div>
          </div>
        )
      }
    </div>
  )
}