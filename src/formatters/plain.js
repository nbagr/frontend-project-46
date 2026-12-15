const formatValue = (value) => {
  if (value === null) {
    return "null";
  }

  switch (typeof value) {
    case "object":
      return "[complex value]";
    case "string":
      return `'${value}'`;
    default:
      return String(value);
  }
};

const joinPath = (parent, key) => (parent ? `${parent}.${key}` : key);

const makePlain = (tree) => {
  const iter = (nodes, parentPath) =>
    nodes.flatMap((node) => {
      const path = joinPath(parentPath, node.key);

      switch (node.type) {
        case "nested": {
          return iter(node.children, path);
        }
        case "added": {
          return `Property '${path}' was added with value: ${formatValue(node.value)}`;
        }
        case "removed": {
          return `Property '${path}' was removed`;
        }
        case "changed": {
          return `Property '${path}' was updated. From ${formatValue(node.oldValue)} to ${formatValue(node.newValue)}`;
        }
        case "unchanged": {
          return [];
        }
        default: {
          throw new Error(`Unknown node type: ${node.type}`);
        }
      }
    });
  return iter(tree, "").join("\n");
};

export default makePlain;
