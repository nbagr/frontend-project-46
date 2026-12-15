import { load } from "js-yaml";

const parser = {
  json: JSON.parse,
  yaml: load,
  yml: load,
};

export default (data, format) => parser[format](data);
