"use client";

import { useState } from "react";

type Member = {
  id: number;
  name: string;
};

export default function SearchBox({
  members,
}: {
  members: Member[];
}) {
  const [search, setSearch] = useState("");

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search member..."
      />

      {filteredMembers.map((member) => (
        <p key={member.id}>{member.name}</p>
      ))}
    </div>
  );
}