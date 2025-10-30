/**
 * Options for configuring the plugin.
 */
export interface Options {
  /** 文件后缀映射，用于将MIME类型映射为文件扩展名 ，让vite的插件能正确处理 */
  subtypeMap?: Record<string, string>;
  /**
   * dataURI的前缀
   *
   * 在vite的dev模式下使用`data:` 不会经过其他插件，建议使用非`data:`的前缀
   *
   * @default 'data-pro:'
   */
  uriPrefix?: string;
  /**
   * 格式化函数
   *  默认支持 base64 、encodeURIComponent
   */
  format?: (format: string, content: string) => string;
}
