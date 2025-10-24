class Student {
    constructor(name, age, marks) {
        this.name = name;
        this.age = age;
        this.marks = marks;
    }

    show() {
        return this.name + " - Age: " + this.age + ", Marks: " + this.marks;
    }
}

let s1 = new Student("Rahul", 18, 85);
let s2 = new Student("Priya", 19, 92);

let result = "";

result += s1.show();
result += s2.show();

s1.marks = 90;
result += "Updated Marks of " + s1.name + ": " + s1.marks;

document.getElementById("output").innerHTML = result;
