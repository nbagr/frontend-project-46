import { readFileSync } from "node:fs";
import path from "node:path";

import getDifference from "./difference.js";
import parser from "./parsers.js";
import formatter from "./formatters/index.js";

const getPath = (filePath) => path.resolve(process.cwd(), filePath);

const getExtension = (filePath) => path.extname(filePath).slice(1);

const genDiff = (filePath1, filePath2, format = "stylish") => {
  const fullPath1 = getPath(filePath1);
  const fullPath2 = getPath(filePath2);

  const data1 = parser(readFileSync(fullPath1, "utf-8"), getExtension(filePath1));
  const data2 = parser(readFileSync(fullPath2, "utf-8"), getExtension(filePath2));

  return formatter(getDifference(data1, data2), format);
};

export default genDiff;
