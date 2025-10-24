let companies = ["Bloomberg", " Microsoft", "Uber", "Google", "IBM", "NetFlix"];

//part 1
companies.shift();
console.log(companies); 

//part 2
companies.splice(1, 1, "Ola");
console.log(companies);

//part 3
companies.push("Amazon");
console.log(companies);