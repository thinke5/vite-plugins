/**
 * Options for configuring the plugin.
 */
export interface Options {
  libraryMap: Record<string, libraryConfig>;
}

export type libraryConfig = {
  module: (format: formatOptions) => string;
  style?: (format: formatOptions) => string;
};

export type formatOptions = {
  /**
   * 导入的包名，import { Button } from 'antd-mobile' 中 library 等于 'antd-mobile'
   */
  library: string;
  /**
   * 被导入的模块标识，import { Button } from 'antd-mobile' 中 module 等于 'Button'
   */
  module: string;
  /**
   * 当前被解析文件的 id，一般是文件的绝对路径
   */

  file: string;
};
