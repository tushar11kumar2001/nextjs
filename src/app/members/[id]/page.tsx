import { notFound } from "next/navigation";
const members = [
  {
    id: "101",
    name: "Tushar",
    age: 25,
  },
  {
    id: "102",
    name: "Rahul",
    age: 28,
  },
  {
    id: "103",
    name: "Aman",
    age: 22,
  },
];
export default async function MemberDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
const { id } = await params;
const member = members.find((member) => member.id === id);
if (!member) {
    notFound();
}
return (
  <div>
    <h1>Member Details</h1>
    <p>ID: {member.id}</p>
    <p>Name: {member.name}</p>
    <p>Age: {member.age}</p>
  </div>
);
}