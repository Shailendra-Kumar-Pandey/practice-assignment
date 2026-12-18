import "server-only";

export type Student = {
  id: string;
  name: string;
  email: string;
  program: string;
  year: number;
  status: "Active" | "On leave";
  initials: string;
  color: string;
};

const students: Student[] = [
  {
    id: "STU-2401",
    name: "Olivia Rhye",
    email: "olivia.rhye@northstar.edu",
    program: "Computer Science",
    year: 3,
    status: "Active",
    initials: "OR",
    color: "lavender",
  },
  {
    id: "STU-2402",
    name: "Phoenix Baker",
    email: "phoenix.baker@northstar.edu",
    program: "Product Design",
    year: 2,
    status: "Active",
    initials: "PB",
    color: "peach",
  },
  {
    id: "STU-2403",
    name: "Lana Steiner",
    email: "lana.steiner@northstar.edu",
    program: "Business Administration",
    year: 4,
    status: "On leave",
    initials: "LS",
    color: "mint",
  },
  {
    id: "STU-2404",
    name: "Demi Wilkinson",
    email: "demi.wilkinson@northstar.edu",
    program: "Computer Science",
    year: 1,
    status: "Active",
    initials: "DW",
    color: "sky",
  },
  {
    id: "STU-2405",
    name: "Candice Wu",
    email: "candice.wu@northstar.edu",
    program: "Psychology",
    year: 3,
    status: "Active",
    initials: "CW",
    color: "rose",
  },
  {
    id: "STU-2406",
    name: "Natali Craig",
    email: "natali.craig@northstar.edu",
    program: "Economics",
    year: 2,
    status: "Active",
    initials: "NC",
    color: "gold",
  },
];

export function getStudents(): Student[] {
  return students;
}
