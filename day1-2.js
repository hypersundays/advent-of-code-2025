function countZeroes(comboArr, pointer, zeroes) {
  const rotation = comboArr.shift();
  if (!rotation) return zeroes;
  const rotDirAdd = !!(rotation[0] === "R");
  const rawRotVal = +rotation.slice(1);
  const rotVal = rawRotVal % 100;
  zeroes += Math.floor(rawRotVal / 100);

  if (rotDirAdd) {
    pointer += rotVal;
    if (pointer >= 100) {
      zeroes++;
      pointer = pointer % 100;
    }
  } else {
    let ogPointer = pointer;
    pointer -= rotVal;
    if (pointer <= 0) {
      if (ogPointer !== 0) zeroes++;
      pointer = (100 + pointer) % 100;
    }
  }
  return countZeroes(comboArr, pointer, zeroes);
}
