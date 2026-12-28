export function circuit(angle: number, coupled: boolean, basisX: boolean) {
  const theta = (angle * Math.PI) / 360;
  const a = Math.cos(theta),
    b = Math.sin(theta);
  const state = coupled ? [a, 0, 0, b] : [a, 0, b, 0];
  const [w, x, y, z] = state;
  const amplitudes = basisX
    ? [w + x + y + z, w - x + y - z, w + x - y - z, w - x - y + z].map(
        (v) => v / 2,
      )
    : state;
  return amplitudes.map((v) => v * v);
}

export function sample(probabilities: number[], shots: number) {
  const counts = [0, 0, 0, 0];
  for (let i = 0; i < shots; i++) {
    let r = Math.random();
    let k = 0;
    while (k < 3 && r >= probabilities[k]) r -= probabilities[k++];
    counts[k]++;
  }
  return counts;
}
