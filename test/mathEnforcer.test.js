import { mathEnforcer } from '../mathEnforcer.js';
import { assert } from 'chai';
import { describe } from 'mocha';

describe('test_mathEnforcer', () => {
    describe('test_addFive', () => {
        it('should return undefined if input is not a number', () => {
            assert.equal(mathEnforcer.addFive("5"), undefined);
        })
        it('should return correct sum if input is a number', () => {
            assert.equal(mathEnforcer.addFive(5), 10);
            assert.equal(mathEnforcer.addFive(-5), 0);
            assert.equal(mathEnforcer.addFive(0.5), 5.5);
        })
    })
    describe('test_subtractTen', () => {
        it('should return undefined if input is not a number', () => {
            assert.equal(mathEnforcer.subtractTen("11"), undefined);
        })
        it('should return correct difference if input is a number', () => {
            assert.equal(mathEnforcer.subtractTen(15), 5);
            assert.equal(mathEnforcer.subtractTen(-5), -15);
            assert.equal(mathEnforcer.subtractTen(0.5), -9.5);
        })
    })
    describe('test_sum ', () => {
        it('should return undefined if first parameter is not a number', () => {
            assert.equal(mathEnforcer.sum("5", 10), undefined);
        })
        it('should return undefined if second parameter is not a number', () => {
            assert.equal(mathEnforcer.sum(5, "10"), undefined);
        })
        it('should return correct sum if both parameters are numbers', () => {
            assert.equal(mathEnforcer.sum(5, 10), 15);
            assert.equal(mathEnforcer.sum(-5, 10), 5);
            assert.equal(mathEnforcer.sum(-5.5, 10.5), 5);
        })
    })
})