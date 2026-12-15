const INDENT = " ";
const INDENT_SIZE = 4;

const currentIndent = (depth) => INDENT.repeat(Math.max(0, INDENT_SIZE * depth - 2));
const braceIndent = (depth) => INDENT.repeat(Math.max(0, INDENT_SIZE * depth - INDENT_SIZE));

const wrapInBraces = (lines, depth) => ["{", ...lines, `${braceIndent(depth)}}`].join("\n");

const stringify = (data, depth) => {
  if (data === null || typeof data !== "object") {
    return String(data);
  }

  const lines = Object.entries(data).map(
    ([key, value]) => `${currentIndent(depth)}  ${key}: ${stringify(value, depth + 1)}`,
  );

  return wrapInBraces(lines, depth);
};

const formatLine = (prefix, key, value, depth) =>
  `${currentIndent(depth)}${prefix} ${key}: ${stringify(value, depth + 1)}`;

const makeStylish = (tree) => {
  const iter = (node, depth) => {
    switch (node.type) {
      case "nested": {
        const children = node.children.map((child) => iter(child, depth + 1)).join("\n");
        const body = wrapInBraces([children], depth + 1);
        return `${currentIndent(depth)}  ${node.key}: ${body}`;
      }
      case "added":
        return formatLine("+", node.key, node.value, depth);
      case "removed":
        return formatLine("-", node.key, node.value, depth);
      case "unchanged":
        return formatLine(" ", node.key, node.value, depth);
      case "changed":
        return [
          formatLine("-", node.key, node.oldValue, depth),
          formatLine("+", node.key, node.newValue, depth),
        ].join("\n");
      default:
        throw new Error(`Unknown node type: ${node.type}`);
    }
  };

  const lines = tree.map((node) => iter(node, 1));
  return wrapInBraces(lines, 1);
};

export default makeStylish;
