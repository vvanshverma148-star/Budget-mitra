const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
    calculateTax,
    calculateBankDiscount,
    calculateFinalPrice
} = require('../src/utils/calculator.util');

const offer = {
    bank_name: 'Example Bank',
    card_type: 'Credit Card',
    min_order_amount: 1000,
    discount_percent: 10,
    discount_amount: 0,
    max_discount: 150
};

test('tax uses the supplied percentage, and no tax yields zero', () => {
    assert.equal(calculateTax(1000, 18), 180);
    assert.equal(calculateTax(1000, 0), 0);
});

test('no offer or a price below the threshold receives no bank discount', () => {
    assert.equal(calculateBankDiscount(2000, undefined).discountAmount, 0);
    assert.equal(calculateBankDiscount(999, offer).discountAmount, 0);
});

test('a price exactly at the threshold qualifies for the percentage offer', () => {
    assert.equal(calculateBankDiscount(1000, offer).discountAmount, 100);
});

test('percentage discount respects the maximum discount cap', () => {
    assert.equal(calculateBankDiscount(3000, offer).discountAmount, 150);
});

test('flat discount is used when there is no percentage discount', () => {
    const flatOffer = {
        ...offer,
        discount_percent: 0,
        discount_amount: 125,
        max_discount: 150
    };
    assert.equal(calculateBankDiscount(1000, flatOffer).discountAmount, 125);
});

test('final price includes tax and fees, less both coupon and bank discounts', () => {
    const charges = {
        tax_percent: 18,
        delivery_charge: '40',
        platform_fee: '20',
        packaging_fee: '10'
    };
    const result = calculateFinalPrice(1000, charges, {
        ...offer,
        coupon_discount: '50'
    });

    assert.deepEqual(result, {
        finalPrice: 1100,
        taxAmount: 180,
        bankDiscount: 100,
        couponDiscount: 50,
        breakdown: {
            basePrice: 1000,
            deliveryCharge: 40,
            platformFee: 20,
            packagingFee: 10,
            taxAmount: 180,
            couponDiscount: 50,
            bankDiscount: 100,
            explanation: 'Applied Example Bank Credit Card offer.'
        }
    });
});

test('missing charge fields and no offer leave the base price unchanged', () => {
    assert.equal(calculateFinalPrice(1000, {}, undefined).finalPrice, 1000);
});

test('discounts cannot make the final payable price negative', () => {
    const result = calculateFinalPrice(100, {}, {
        ...offer,
        min_order_amount: 0,
        coupon_discount: '200'
    });
    assert.equal(result.finalPrice, 0);
});
