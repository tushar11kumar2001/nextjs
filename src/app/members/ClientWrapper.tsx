"use client";

import { useState } from "react";

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
      const [count, setCount] = useState(0);
  return (
    <div>
      <h2>Client Wrapper</h2>
            <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
      {children}
    </div>
  );
}