/**
 * returns the floating point precision of a decimal number or 0
 */
export function getPrecision(value: number): number {
    const string = `${value}`;
    const index = string.indexOf(".");
    const exponent = string.indexOf("e-");
    if (exponent !== -1) {
        // 1.5e-8 has 9 decimals: the exponent plus the decimals of the mantissa
        return parseInt(string.slice(exponent + 2)) + (index === -1 ? 0 : exponent - (index + 1));
    }
    return index === -1 ? 0 : string.length - (index + 1);
}
