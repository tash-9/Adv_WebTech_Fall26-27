import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <>
      <h1>Welcome to AIUB Course Registration</h1>
      <p>Name: {student.name}</p>
      <p>ID: {student.id}</p>
      <p>Completed courses: {student.completed.join(", ")}</p>
      <h2>Registration rules</h2>
      <ol>
        <li>You cannot take the same course twice.</li>
        <li>You must have passed every prerequisite.</li>
        <li>A course can have at most {MAX_SEATS} students.</li>
        <li>You can register at most {MAX_CREDITS} credits.</li>
      </ol>
      <p>
        <Link className="button" href="/registration/register">Start registration</Link>
      </p>
    </>
  );
}
