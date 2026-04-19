function Country(title = "Poland", capital = "Warsaw", population = 37000000, area = 312696) {
    this.title = title;
    this.capital = capital;
    this.population = population;
    this.area = area;

    this.showCountry = function () {
        return `Country: ${this.title}, Capital: ${this.capital}, Population: ${this.population}, Area: ${this.area} km²`;
    }
}

const ukraine = new Country("Ukraine", "Kyiv", 30200600, 603700);
const turkey = new Country("Turkey", "Ankara", 87000400, 783356);

console.log(ukraine.showCountry());
console.log(turkey.showCountry());

function writeCountryInfo(country) {
    console.log("=============================")
    for (const key in country) {
        if (typeof country[key] === "function") continue;
        console.log(`${key}: ${country[key]}`);
    }
}

writeCountryInfo(ukraine);
writeCountryInfo(turkey);