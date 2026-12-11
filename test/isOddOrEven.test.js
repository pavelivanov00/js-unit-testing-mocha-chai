import { isOddOrEven } from '../isOddOrEven.js';
import { expect } from 'chai';   
import { describe } from 'mocha'; 

describe('test_isOddOrEven', () => {
    it('should return undefined if input is not a string', () => {
        //arange
        let input = 12345;

        //act
        let result = isOddOrEven(input);

        //assert
        expect(result).to.be.undefined;
    })
    it('should return "even" if input string length is even', () => {
        //arange
        let input = 'even1234';
        let expected = 'even';

        let result = isOddOrEven(input);

        //assert
        expect(result).to.equal(expected);
    })
        it('should return "odd" if input string length is odd', () => {
        //arange
        let input = 'odd12';
        let expected = 'odd';

        let result = isOddOrEven(input);

        //assert
        expect(result).to.equal(expected);
    })
})
