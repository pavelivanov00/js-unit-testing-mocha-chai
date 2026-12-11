import {analyzeArray} from '../arrayAnalyzer.js';
import { expect } from 'chai';

describe('test_analyzeArray', () => {
    it('should return undefined if input is not an array', () => {
        expect(analyzeArray(123)).to.be.undefined;
    });
    it('should return undefined if input is empty array', () => {
        expect(analyzeArray([])).to.be.undefined;
    });
    it('should return undefined if any element is not a number', () => {
        expect(analyzeArray([1, 5, 10, "100"])).to.be.undefined;
    });
    it('should return correct result if input is a valid array of numbers', () => {
        let input = [-7, 13, -6, 20, 3, -10];

        let result = analyzeArray(input);

        expect(result.min).to.equal(-10);
        expect(result.max).to.equal(20);
        expect(result.length).to.equal(6);
    });

    it('should return correct result if input is a valid array of numbers', () => {
        let input = [9];

        let result = analyzeArray(input);

        expect(result.min).to.equal(9);
        expect(result.max).to.equal(9);
        expect(result.length).to.equal(1);
    });
    it('should return correct result if input is valid array of the same number', () => {
        let input = [10, 10, 10, 10];

        let result = analyzeArray(input);

        expect(result.min).to.equal(10);
        expect(result.max).to.equal(10);
        expect(result.length).to.equal(4);
    });

});