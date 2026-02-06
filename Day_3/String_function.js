var Firstname = "Janani" //11

console.log(Firstname.toLowerCase());
console.log(Firstname.toUpperCase());
console.log(Firstname.length)
console.log(Firstname.charAt(4));
console.log(Firstname.slice(4,11));
console.log(Firstname.concat(" kalyan"));
console.log(Firstname.includes("sasi"));
console.log(Firstname.endsWith("iya"));
console.log(Firstname.startsWith("Ja"));

var locations = "Chennai,Delhi,Bangalur"
console.log(locations.split(","));
console.log(locations.split(",")[1]);
var country = "  India  "
console.log(country);
console.log(country.trim());
console.log(country.trimStart());
console.log(country.trimEnd());
console.log(country.repeat(3));
console.log(country.replace("  India  ", "US"));

var program = "I love code and work as  Developer"
console.log(program.replace("code","Python"));
console.log(program.replaceAll("code","Python"));

let number = 20 
console.log(typeof(number));

console.log(typeof(number.toString()));

let countryCode = "91"

console.log(countryCode+1); //911
console.log(parseInt(countryCode)+1); //92

console.log(typeof (countryCode));
console.log(typeof parseInt(countryCode));