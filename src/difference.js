const isPlainObject = (value) =>
  typeof value === "object" && !Array.isArray(value) && value !== null;

const getDifference = (data1, data2) => {
  const keys1 = Object.keys(data1);
  const keys2 = Object.keys(data2);

  const keys = [...new Set([...keys1, ...keys2])].toSorted();

  return keys.map((key) => {
    const value1 = data1[key];
    const value2 = data2[key];

    if (!Object.hasOwn(data1, key)) {
      return { type: "added", key, value: value2 };
    }

    if (!Object.hasOwn(data2, key)) {
      return { type: "removed", key, value: value1 };
    }

    if (isPlainObject(value1) && isPlainObject(value2)) {
      return { type: "nested", key, children: getDifference(value1, value2) };
    }

    if (value1 === value2) {
      return { type: "unchanged", key, value: value1 };
    }

    return { type: "changed", key, oldValue: value1, newValue: value2 };
  });
};

export default getDifference;
