import { mkdir } from "node:fs/promises";
import { parseArgs, styleText } from "node:util";
import type { BunFile } from "bun";
import * as changeCase from "change-case";

const __dirname = import.meta.dir;

const COMP_PATH = "./src/components";

const { values, positionals } = parseArgs({
  args: Bun.argv,
  options: {
    element: {
      type: "string",
      default: "div",
      short: "e",
    },
  },
  strict: true,
  allowPositionals: true,
});

const [, , name] = positionals;

if (!name) {
  console.log(`${styleText("red", "[error]")} -- No component name provided\n`);
  process.exit(1);
}

const caseName = changeCase.kebabCase(name);
const componentPath = `${COMP_PATH}/${caseName}`;
const componentFile = Bun.file(`${__dirname}/partials/component.txt`);
const recipeFile = Bun.file(`${__dirname}/partials/recipe.txt`);
const storiesFile = Bun.file(`${__dirname}/partials/stories.txt`);

console.log(`${styleText("blue", "   [info]")} -- Creating component: ${name}`);

try {
  await mkdir(componentPath, { recursive: true });
} catch {}

async function updateWithName(file: BunFile): Promise<string> {
  const text = await file.text();

  return text.replaceAll("#NAME#", name).replaceAll("#FILE#", caseName);
}

const initComponent = await updateWithName(componentFile);
const recipe = await updateWithName(recipeFile);
const stories = await updateWithName(storiesFile);
const component = initComponent.replaceAll("#ELEM#", values.element);

await Bun.write(`${componentPath}/${caseName}.tsx`, component);
await Bun.write(`${componentPath}/${caseName}.recipe.ts`, recipe);
await Bun.write(`${componentPath}/${caseName}.stories.tsx`, stories);

console.log(`${styleText("green", "[success]")} -- Component created`);
