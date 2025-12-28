import { merge } from "../src/merge";

describe("merge sorted collections", () => {

  test("should merge three sorted arrays correctly", () => {
    const c1 = [0, 3, 5];
    const c2 = [9, 7, 4, 1];
    const c3 = [2, 6, 8];

    const result = merge(c1, c2, c3);

    expect(result).toEqual([0,1,2,3,4,5,6,7,8,9]);
  });

  test("should handle empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("should work when one array is empty", () => {
    expect(
      merge([1,2], [], [0,3])
    ).toEqual([0,1,2,3]);
  });

  test("should handle duplicate values", () => {
    const c1 = [1,2,2];
    const c2 = [3,2];
    const c3 = [0,2];

    expect(merge(c1, c2, c3)).toEqual([0,1,2,2,2,2,3]);
  });

});
