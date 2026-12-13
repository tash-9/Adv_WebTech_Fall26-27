import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <>
      <h1>Offered courses</h1>
      <div className="scroll">
        <table>
          <thead>
            <tr><th>Code</th><th>Name</th><th>Credits</th><th>Prerequisite</th><th>Seats</th></tr>
          </thead>
          <tbody>
            {initialCourses.map((c) => (
              <tr key={c.code}>
                <td><Link href={`/registration/courses/${c.code.replace(" ", "-")}`}>{c.code}</Link></td>
                <td>{c.name}</td>
                <td>{c.credits}</td>
                <td>{c.prereq.length ? c.prereq.join(", ") : "None"}</td>
                <td>
                  {c.enrolled} / {MAX_SEATS}{" "}
                  {c.enrolled >= MAX_SEATS ? <span className="full">FULL</span> : `(${MAX_SEATS - c.enrolled} seats left)`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
