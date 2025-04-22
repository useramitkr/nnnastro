// Reduce a number to single digit
export const reduceToSingleDigit = (num: number): number => {
    while (num > 9) {
        num = num
            .toString()
            .split('')
            .reduce((acc, digit) => acc + parseInt(digit), 0);
    }
    return num;
};

export const getMulank = (dob: string): number => {
    const day = new Date(dob).getDate();
    return reduceToSingleDigit(day);
};

export const getLifePath = (dob: string): number => {
    const [yyyy, mm, dd] = dob.split('-');
    const digits = [...dd, ...mm, ...yyyy].map(Number);
    const total = digits.reduce((a, b) => a + b, 0);
    return reduceToSingleDigit(total);
};