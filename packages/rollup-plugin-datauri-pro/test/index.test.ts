import path from 'node:path';
import { rollup } from 'rollup';
import { expect, it } from 'vitest';
import dataUriProPlugin from '../src/index.js';

it('should support dy', async () => {
  const bundle = await rollup({
    input: path.join(__dirname, './files/dyim.js'),
    plugins: [
      dataUriProPlugin({
        uriPrefix: 'importxxxx:',
      }),
    ],
  });

  expect((await bundle.generate({ format: 'es' })).output.map((out: any) => out.code)).toMatchSnapshot();
  await bundle.close();
});

it('should support options', async () => {
  const bundle = await rollup({
    input: path.join(__dirname, './files/options.js'),
    plugins: [
      dataUriProPlugin({
        uriPrefix: 'import:',
        format() {
          return `export default  {a:1}`; // Buffer.from(content, 'base64').toString();
        },
      }),
    ],
  });

  expect((await bundle.generate({ format: 'es' })).output[0].code).toMatchSnapshot();
  await bundle.close();
});

it('should support url', async () => {
  const bundle = await rollup({
    input: path.join(__dirname, './files/imText.js'),
    plugins: [dataUriProPlugin()],
  });

  expect((await bundle.generate({ format: 'es' })).output[0].code).toMatchSnapshot();
  await bundle.close();
});

it('should support emoji & zh-CN', async () => {
  const bundle = await rollup({
    input: path.join(__dirname, './files/zh.js'),
    plugins: [dataUriProPlugin()],
  });

  expect((await bundle.generate({ format: 'es' })).output[0].code).toMatchSnapshot();
  await bundle.close();
});

it('should support not options', async () => {
  const bundle = await rollup({
    input: path.join(__dirname, './files/testJs.js'),
    plugins: [dataUriProPlugin()],
  });

  expect((await bundle.generate({ format: 'es' })).output[0].code).toMatchSnapshot();
  await bundle.close();
});
