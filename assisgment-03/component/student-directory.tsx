"use client";

import { useMemo, useState } from "react";
import type { Student } from "@/lib/students";
import DeleteButton from "./delete-button";
import SearchInput from "./search-input";

export default function StudentDirectory({
  initialStudents,
}: {
  initialStudents: Student[];
}) {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return students;

    return students.filter((student) =>
      [student.name, student.email, student.id, student.program]
        .some((value) => value.toLowerCase().includes(query)),
    );
  }, [search, students]);

  function removeStudent(id: string) {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== id),
    );
  }

  return (
    <section className="directory-section" aria-labelledby="directory-title">
      <div className="directory-heading">
        <div>
          <div className="directory-title-row">
            <h2 id="directory-title">Student directory</h2>
            <span className="total-pill">{students.length} students</span>
          </div>
          <p>A quick look at everyone in your university.</p>
        </div>
        <div className="directory-tools">
          <SearchInput onChange={setSearch} value={search} />
          <button className="filter-button" type="button">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M5.5 10h9M8 15h4" /></svg>
            Filters
            <span className="filter-count">2</span>
          </button>
          <button className="more-button" type="button" aria-label="More student directory options">•••</button>
        </div>
      </div>

      <div className="table-wrap">
        <table className="student-table">
          <thead>
            <tr>
              <th scope="col"><input aria-label="Select all students" type="checkbox" /></th>
              <th scope="col">Student <span className="sort-mark">↕</span></th>
              <th scope="col">Student ID</th>
              <th scope="col">Program</th>
              <th scope="col">Year</th>
              <th scope="col">Status</th>
              <th scope="col"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td><input aria-label={`Select ${student.name}`} type="checkbox" /></td>
                <td>
                  <div className="student-identity">
                    <span className={`student-avatar avatar-${student.color}`}>{student.initials}</span>
                    <span className="student-name">
                      <strong>{student.name}</strong>
                      <small>{student.email}</small>
                    </span>
                  </div>
                </td>
                <td><span className="student-id">{student.id}</span></td>
                <td><span className="program-name">{student.program}</span></td>
                <td><span className="year-label">Year {student.year}</span></td>
                <td>
                  <span className={`student-status ${student.status === "Active" ? "status-active" : "status-leave"}`}>
                    <i />{student.status}
                  </span>
                </td>
                <td>
                  <div className="row-actions">
                    <button className="row-action" type="button" aria-label={`View ${student.name}`} title="View student">↗</button>
                    <DeleteButton
                      onDelete={() => removeStudent(student.id)}
                      studentName={student.name}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td className="empty-state" colSpan={7}>
                  <span className="empty-search">⌕</span>
                  <strong>No students found</strong>
                  <span>Try a different name, email, ID, or program.</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>Showing <strong>{filteredStudents.length}</strong> of <strong>{students.length}</strong> students</span>
        <div className="pagination">
          <button type="button" disabled aria-label="Previous page">‹</button>
          <button className="current-page" type="button" aria-current="page">1</button>
          <button type="button" disabled aria-label="Next page">›</button>
        </div>
      </div>
    </section>
  );
}
