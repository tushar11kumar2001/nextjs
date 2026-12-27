"use client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
  
  return <>
  <h1>Login Page</h1>
      <button onClick={() => router.back()}>
      Go back
    </button>
  </>
}