import { lookupChar } from '../charLookUp.js';    
import { expect } from 'chai';
import { describe } from 'mocha';

describe('test_lookupChar', () => {
    it('should return undefined if first parameter is not a string', () => {
        //arange
        let input = 12345;
        let index = 2;

        let expected = lookupChar(input, index);

        //assert
        expect(expected).to.be.undefined;
    })
        it('should return undefined if second parameter is not an integer', () => {
            expect(lookupChar("Hello", "2")).to.be.undefined;
            expect(lookupChar("Hello", 2.5)).to.be.undefined;
    })

    it('should return incorrect index if index is out of bounds', () => {
        expect(lookupChar("Hello", -1)).to.be.equal("Incorrect index");
        expect(lookupChar("Hello", 5)).to.be.equal("Incorrect index");
        expect(lookupChar("Hello", 15)).to.be.equal("Incorrect index");
    })


    it('should return correct character if index is within bounds', () => {
        expect(lookupChar("Hello", 1)).to.be.equal("e");
        expect(lookupChar("Hello", 3)).to.be.equal("l");
    })
})