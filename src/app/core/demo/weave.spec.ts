import { buildHistory, weave } from './weave';

describe('weave', () => {
  it('joins runs across rest days with a thread', () => {
    const result = weave('xx.x');

    expect(result.bands).toEqual([
      { newest: 3, length: 2, isCut: false },
      { newest: 1, length: 1, isCut: false },
    ]);
    expect(result.threads).toEqual([{ newest: 2, length: 1 }]);
    expect(result.streak).toBe(3);
  });

  it('cuts the ribbon at a missed day', () => {
    const result = weave('xx-x');

    expect(result.bands[0].isCut).toBeTrue();
    expect(result.threads).toEqual([]);
    expect(result.missed).toEqual([2]);
    expect(result.streak).toBe(1);
  });

  it('carries a run up to today when yesterday was a rest day', () => {
    const result = weave('xx..');

    expect(result.threads).toEqual([{ newest: 1, length: 2 }]);
    expect(result.isAlive).toBeTrue();
    expect(result.isYesterdayDone).toBeFalse();
  });

  it('has no streak left after a missed day', () => {
    expect(weave('xxx-').isAlive).toBeFalse();
  });
});

describe('buildHistory', () => {
  it('keeps the recent days last and fills the requested length', () => {
    expect(buildHistory('x.', '--', 7)).toBe('.x.x.--');
  });
});
