const isObject = (element) =>
  typeof element === "object" && !Array.isArray(element) && element !== null;

const getDifference = (data1, data2) => {
  const keys1 = Object.keys(data1);
  const keys2 = Object.keys(data2);

  const keys = [...new Set([...keys1, ...keys2])].toSorted();

  return keys.map((key) => {
    if (!Object.hasOwn(data1, key)) {
      return {
        type: "added",
        key,
        value: data2[key],
      };
    } else if (!Object.hasOwn(data2, key)) {
      return {
        type: "removed",
        key,
        value: data1[key],
      };
    } else if (isObject(data1[key]) && isObject(data2[key])) {
      return {
        type: "nested",
        key,
        children: getDifference(data1[key], data2[key]),
      };
    } else if (data1[key] === data2[key]) {
      return {
        type: "unchanged",
        key,
        value: data1[key],
      };
    } else {
      return {
        type: "changed",
        key,
        oldValue: data1[key],
        newValue: data2[key],
      };
    }
  });
};

export default getDifference;
