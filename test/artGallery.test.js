import { artGallery } from '../artGallery.js';
import { expect } from 'chai';

describe('test_artGallery', () => {
    describe('test_addArtwork', () => {
        it('should throw an error if title is not a string', () => {
            expect(() => artGallery.addArtwork(123, '20 x 40', 'Van Gogh')).to.throw('Invalid Information!');
        })

        it('should throw an error if artist is not a string', () => {
            expect(() => artGallery.addArtwork('artwork name', '20 x 40', 123)).to.throw('Invalid Information!');
        })

        it('should throw an error if dimensions are invalid', () => {
            expect(() => artGallery.addArtwork('artwork name', '20x40', 'Van Gogh')).to.throw('Invalid Dimensions!');
        })

        it('should throw an error if artist is invalid', () => {
            expect(() => artGallery.addArtwork('artwork name', '20 x 40', 'Van Gogh123')).to.throw('This artist is not allowed in the gallery!');
        })
        it('should return the added artwork if all parameters are valid', () => {
            let expectedMessage = 'Artwork added successfully: \'Weeping Woman\' by Picasso with dimensions 60 x 90.';
            expect(artGallery.addArtwork('Weeping Woman', '60 x 90', 'Picasso')).to.equal(expectedMessage);
        })
    })
    describe('test_calculateCosts', () => {
        it('should throw an error if any parameters is not a valid', () => {
            expect(() => artGallery.calculateCosts('1000', 500, true)).to.throw('Invalid Information!');
            expect(() => artGallery.calculateCosts(-1000, 500, true)).to.throw('Invalid Information!');
            expect(() => artGallery.calculateCosts(1000, '500', true)).to.throw('Invalid Information!');
            expect(() => artGallery.calculateCosts(1000, -500, true)).to.throw('Invalid Information!');
            expect(() => artGallery.calculateCosts(1000, 500, 'true')).to.throw('Invalid Information!');
        })

        it('test the calculateCosts function with no sponsor', () => {
            let expectedMessage = 'Exhibition and insurance costs are 1500$.';
            expect(artGallery.calculateCosts(1000, 500, false)).to.equal(expectedMessage);
        })

        it('test the calculateCosts function with sponsor', () => {
            let expectedMessage = 'Exhibition and insurance costs are 1350$, reduced by 10% with the help of a donation from your sponsor.';
            expect(artGallery.calculateCosts(1000, 500, true)).to.equal(expectedMessage);
        })
    })
    describe('test_organizeExhibits', () => {
        it('should throw an error if any parameters is not a valid', () => {
            expect(() => artGallery.organizeExhibits(30, '20')).to.throw('Invalid Information!');
            expect(() => artGallery.organizeExhibits(30, -10)).to.throw('Invalid Information!');
            expect(() => artGallery.organizeExhibits('30', 20)).to.throw('Invalid Information!');
            expect(() => artGallery.organizeExhibits(-30, 10)).to.throw('Invalid Information!');
        })

        it('calculate the number of artworks per space, not enough per space', () => {
            let expectedMessage = 'There are only 4 artworks in each display space, you can add more artworks.';
            expect(artGallery.organizeExhibits(30, 7)).to.equal(expectedMessage);
        }) 

        it('calculate the number of artworks per space, enough per space ', () => {
            let expectedMessage = 'You have 5 display spaces with 6 artworks in each space.';
            expect(artGallery.organizeExhibits(30, 5)).to.equal(expectedMessage);
        })  
        
    })

})