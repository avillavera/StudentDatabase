import { Person } from './Person.js';
import { Subject } from '../enums/Subject.js';
import { toLetterGrade } from '../domain/letterGrade.js';
import { average, percentToGPA } from '../domain/gpa.js';
import { validateGrade } from '../domain/validateGrade.js';

export class Student extends Person {
  private readonly grades: Record<Subject, number>;

  constructor(
    firstName: string,
    lastName: string,
    english: number,
    math: number,
    history: number
  ) {
    super(firstName, lastName);

    this.grades = {
      [Subject.ENGLISH]: validateGrade(english),
      [Subject.MATH]: validateGrade(math),
      [Subject.HISTORY]:validateGrade(history)
    };
  }

  getGrade(subject: Subject): number {
    return this.grades[subject];
  }

  getLetterGrade(subject: Subject): string {
    return toLetterGrade(this.getGrade(subject));
  }

  getGpa(): number {
    const gpas = [
      percentToGPA(this.getGrade(Subject.ENGLISH)),
      percentToGPA(this.getGrade(Subject.MATH)),
      percentToGPA(this.getGrade(Subject.HISTORY))
    ];

    return average(gpas);
  }

  getAveragePercent(): number {
    return average([
      this.getGrade(Subject.ENGLISH),
      this.getGrade(Subject.MATH),
      this.getGrade(Subject.HISTORY)
    ]);
  }

  report(): string {
    const lines = [
      `Report Card: ${this.full}`,
      '------------------------',
      `${Subject.ENGLISH}:  ${this.getGrade(Subject.ENGLISH).toFixed(1)}%  (${this.getLetterGrade(
        Subject.ENGLISH
      )})`,
      `${Subject.MATH}:     ${this.getGrade(Subject.MATH).toFixed(1)}%  (${this.getLetterGrade(
        Subject.MATH
      )})`,
      `${Subject.HISTORY}:  ${this.getGrade(Subject.HISTORY).toFixed(1)}%  (${this.getLetterGrade(
        Subject.HISTORY
      )})`,
      '------------------------',
      `Average:  ${this.getAveragePercent().toFixed(2)}%`,
      `GPA:      ${this.getGpa().toFixed(2)} / 4.00`
    ];

    return lines.join('\n');
  }
}