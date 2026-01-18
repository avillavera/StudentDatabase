export class Person {
    public constructor(private firstName: string, private lastName: string) {

    }

    get first(): string {
        return this.firstName;
    }

    get last(): string {
        return this.lastName;
    }

    get full(): string {
        return `${this.firstName} ${this.lastName}`;
    }
}