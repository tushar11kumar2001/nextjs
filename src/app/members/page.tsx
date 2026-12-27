import ClientWrapper from "./ClientWrapper";
import GoToLogin from "./GoToLogin";
import SearchBox from "./SearchBox";
import {redirect} from "next/navigation";


export default async function Members() {
  const time = new Date().toLocaleTimeString();

  return (
    <div>
      <h1>Members</h1>
      <p>{time}</p>

      <GoToLogin />
    </div>
  );
}