import prompts from 'prompts';
import { Student } from '../models/Student.js';
import { addStudent } from '../data/studentStore.js';

export async function addStudentCommand(): Promise<void> {
  const res = await prompts(
    [
      {
        type: 'text',
        name: 'firstName',
        message: 'First name:',
        validate: (v: string) => (v.trim() ? true : 'Required')
      },
      {
        type: 'text',
        name: 'lastName',
        message: 'Last name:',
        validate: (v: string) => (v.trim() ? true : 'Required')
      },
      {
        type: 'number',
        name: 'english',
        message: 'English (%):',
        validate: (v: number) => (Number.isFinite(v) ? true : 'Must be a number')
      },
      {
        type: 'number',
        name: 'math',
        message: 'Math (%):',
        validate: (v: number) => (Number.isFinite(v) ? true : 'Must be a number')
      },
      {
        type: 'number',
        name: 'history',
        message: 'History (%):',
        validate: (v: number) => (Number.isFinite(v) ? true : 'Must be a number')
      }
    ],
    { onCancel: () => true }
  );

  if (!res.firstName || !res.lastName) {
    console.log('Cancelled.');
    return;
  }

  // Your Student constructor will validate 0–100 (from validateGrade)
  const student = new Student(res.firstName, res.lastName, res.english, res.math, res.history);
  addStudent(student);

  console.log(`\nAdded student: ${student.full}\n`);
}