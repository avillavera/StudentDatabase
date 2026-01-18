import { getStudents } from '../data/studentStore.js';

export function listStudentsCommand(): void {
  const students = getStudents();

  if (students.length === 0) {
    console.log('No students added yet.');
    return;
  }

  console.log('Students:');
  for (const s of students) {
    console.log(`- ${s.full}`);
  }
}
