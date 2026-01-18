import { Student } from '../models/Student.js';

const students: Student[] = [];

export function addStudent(student: Student): void {
  students.push(student);
}

export function getStudents(): Student[] {
  return students;
}