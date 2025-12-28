export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {

  const result: number[] = [];

  let i = 0;
  let j = collection_2.length - 1;
  let k = 0;

  while (
    i < collection_1.length ||
    j >= 0 ||
    k < collection_3.length
  ) {
    let minValue = Infinity;
    let source: 'c1' | 'c2' | 'c3' | null = null;

    if (i < collection_1.length && collection_1[i] < minValue) {
      minValue = collection_1[i];
      source = 'c1';
    }

    if (j >= 0 && collection_2[j] < minValue) {
      minValue = collection_2[j];
      source = 'c2';
    }

    if (k < collection_3.length && collection_3[k] < minValue) {
      minValue = collection_3[k];
      source = 'c3';
    }

    if (source === 'c1') i++;
    else if (source === 'c2') j--;
    else if (source === 'c3') k++;

    result.push(minValue);
  }

  return result;
}
