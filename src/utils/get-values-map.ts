export function getMapAllValuesLength(map: Map<number, number[]>) {
  let length: number = 0;
  for (const values of map.values()) {
    length = length + values.length;
  }
  return length;
}
