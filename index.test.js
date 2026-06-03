const random0to50 = require('./index');

test('random0to50 returns a number between 0 and 50', () => {
	const result = random0to50();
	expect(result).toBeGreaterThanOrEqual(0);
	expect(result).toBeLessThanOrEqual(50);
});
