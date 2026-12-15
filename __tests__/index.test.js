import { describe, expect, test, vi } from "vitest";
import path from "node:path";

import resultStylish from "../__fixtures__/result";
import resultPlain from "../__fixtures__/resultPlain.js";
import resultJSON from "../__fixtures__/resultJSON.js";
import genDiff from "../src/index.js";

const testList = ["json", "yaml", "yml"];

const resolvePath = (filePath) => path.resolve(process.cwd(), `__fixtures__/${filePath}`);

vi.setConfig({ testTimeout: 10000 });

describe("gendiff", () => {
  test.each(testList)("gendiff %s", (format) => {
    const filepath1 = resolvePath(`file1.${format}`);
    const filepath2 = resolvePath(`file2.${format}`);

    expect(genDiff(filepath1, filepath2)).toEqual(resultStylish);
    expect(genDiff(filepath1, filepath2, "stylish")).toEqual(resultStylish);
    expect(genDiff(filepath1, filepath2, "plain")).toEqual(resultPlain);
    expect(genDiff(filepath1, filepath2, "json")).toEqual(resultJSON);
  });
});
