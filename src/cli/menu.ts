import prompts from 'prompts';

import { addStudentCommand } from './addStudent.js';
import { listStudentsCommand } from './listStudents.js';
import { getStudents } from '../data/studentStore.js';

export async function menuLoop(): Promise<void> {
  let running = true;

  while (running) {
    const res = await prompts(
      {
        type: 'select',
        name: 'choice',
        message: 'Student Database — choose an option',
        choices: [
          { title: 'Add student', value: 'add' },
          { title: 'List students', value: 'list' },
          { title: 'View report', value: 'report' },
          { title: 'Quit', value: 'quit' }
        ]
      },
      { onCancel: () => true }
    );

    switch (res.choice) {
      case 'add':
        await addStudentCommand();
        break;

      case 'list':
        listStudentsCommand();
        break;

      case 'report': {
        const students = getStudents();
        if (students.length === 0) {
            console.log('No students added yet.');
            break;
        }

        const pick = await prompts(
            {
            type: 'select',
            name: 'idx',
            message: 'Pick a student',
            choices: students.map((s, idx) => ({
                title: s.full,
                value: idx
            }))
            },
            { onCancel: () => true }
        );

        if (typeof pick.idx !== 'number') {
            break;
        }

        const student = students[pick.idx];
        if (!student) {
            break;
        }
        
        console.log('');
        console.log(student.report());
        console.log('');
        break;
    }

      case 'quit':
      default:
        running = false;
        break;
    }
  }

  console.log('Goodbye!');
}