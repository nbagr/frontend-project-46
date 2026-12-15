#!/usr/bin/env node
import { parseArgs } from "node:util";
import genDiff from "../src/index.js";

const HELP = `Usage: gendiff [options] <filePath1> <filePath2>

Compares two configuration files and shows a difference.

Options:
  -v, --version        output the version number
  -f, --format <type>  output format (default: "stylish")
  -h, --help           display help for command`;

const flags = {
  help: HELP,
  version: "0.1.0",
};

const options = {
  format: { type: "string", short: "f", default: "stylish" },
  version: { type: "boolean", short: "v" },
  help: { type: "boolean", short: "h" },
};

const { values, positionals } = parseArgs({ allowPositionals: true, options });

const flag = Object.keys(flags).find((name) => values[name]);

if (flag) {
  console.log(flags[flag]);
  process.exit(0);
}

console.log(genDiff(...positionals, values.format));
