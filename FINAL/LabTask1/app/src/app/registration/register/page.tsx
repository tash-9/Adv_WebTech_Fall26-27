"use client";

import { useState } from "react";
import { Course, initialCourses, student, MAX_CREDITS, MAX_SEATS } from "../data";

type Message = { type: "success" | "error"; text: string } | null;

function CourseRow({ course, onTake }: { course: Course; onTake: (course: Course) => void }) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length ? course.prereq.join(", ") : "None"}</td>
      <td>{course.enrolled} / {MAX_SEATS}</td>
      <td>
        {course.enrolled >= MAX_SEATS ? <span className="full">FULL</span> : `${MAX_SEATS - course.enrolled} seats left`}
      </td>
      <td><button onClick={() => onTake(course)}>Take</button></td>
    </tr>
  );
}

function RegisteredList({ registered, total, onDrop }: {
  registered: Course[];
  total: number;
  onDrop: (code: string) => void;
}) {
  return (
    <section>
      <h2>Registered courses</h2>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul>
          {registered.map((c) => (
            <li key={c.code}>
              {c.code} - {c.name} ({c.credits} cr){" "}
              <button onClick={() => onDrop(c.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
      <p><strong>Total credits: {total} / {MAX_CREDITS}</strong></p>
    </section>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const total = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(course: Course) {
    const fail = (text: string) => setMessage({ type: "error", text });

    // Check 1: no duplicate
    if (registered.some((c) => c.code === course.code)) {
      return fail(`You have already taken ${course.code}.`);
    }
    // Check 2: prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      return fail(`Cannot take ${course.code}. Prerequisite not completed: ${missing}.`);
    }
    // Check 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      return fail(`${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`);
    }
    // Check 4: credit limit
    if (total + course.credits > MAX_CREDITS) {
      return fail(`Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${total} cr).`);
    }

    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ type: "success", text: `${course.code} registered successfully.` });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ type: "success", text: `${code} dropped.` });
  }

  return (
    <>
      <h1>Register</h1>
      <p>{student.name} ({student.id}). Completed: {student.completed.join(", ")}</p>
      {message && <p className={message.type}>{message.text}</p>}
      <RegisteredList registered={registered} total={total} onDrop={handleDrop} />
      <h2>Offered courses</h2>
      <div className="scroll">
        <table>
          <thead>
            <tr><th>Code</th><th>Name</th><th>Credits</th><th>Prerequisite</th><th>Enrolled</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
