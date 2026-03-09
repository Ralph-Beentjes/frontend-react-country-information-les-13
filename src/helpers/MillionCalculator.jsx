function millionCalculator(amount){
    let population = 0;
    population = amount / 1000000;
    return Math.trunc(population);
}

export default millionCalculator;