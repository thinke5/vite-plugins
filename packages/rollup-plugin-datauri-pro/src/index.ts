import type { Plugin } from 'rollup';
import type { Options } from './types';
import { URL } from 'node:url';

/**
 * 支持导入`data-pro:text/tsx;base64,xxxxxxx`格式的dataURi
 * 1. 会在id后添加文件后缀，让文件可以被其他插件处理
 * 2. 不用`data:text/tsx;base64,xxxxxxx` 是因为vite在dev模式下会直接读取dataURI，不会经过其他插件
 */
export function dataUriProPlugin(options: Options = {}): Plugin {
  const { uriPrefix = 'data-pro:', format: formatFunc = defaultFormat } = options;

  const dataUriRE = /^([^/]+\/[^;,]+)(;base64)?,([\s\S]*)$/;
  const dataUriPrefix = `@data-uri-pro/`;
  const subtypeMap = {
    javascript: 'js',
    typescript: 'ts',
    'typescript-jsx': 'tsx',
    'javascript-jsx': 'jsx',
    javascriptreact: 'jsx',
    typescriptreact: 'tsx',
    ...options.subtypeMap,
  };

  return {
    name: '@thinke/rollup-plugin-data-uri-pro',

    resolveId(id) {
      if (!id.trimStart().startsWith(uriPrefix)) {
        return;
      }

      const uri = new URL(id);
      if (uri.protocol !== uriPrefix) {
        return;
      }

      const match = dataUriRE.exec(uri.pathname);
      if (!match) {
        return;
      }
      const [, mime, format, data] = match;
      let [, subtype] = mime.split('/');
      subtype = subtypeMap[subtype as keyof typeof subtypeMap] || subtype;

      return `${dataUriPrefix}${format}/${data}.${subtype}`;
    },

    load(id) {
      if (id.startsWith(dataUriPrefix)) {
        const [format, data] = id.slice(dataUriPrefix.length).split('.')[0].split('/');

        const code = formatFunc(format, data);

        return code;
      }
    },
  };
}

function defaultFormat(format: string, data: string) {
  const isBase64 = format && /base64/i.test(format.substring(1));
  // eslint-disable-next-line node/prefer-global/buffer
  const code = isBase64 ? Buffer.from(data, 'base64').toString('utf-8') : decodeURIComponent(data);

  return code;
}

export default dataUriProPlugin;
