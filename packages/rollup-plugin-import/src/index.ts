import type { Plugin } from 'rollup'
import type { Options } from './types'

const importRegExp = /import\s?\{([\w\s,/$]+)\}\s?from\s+['"]([\w@/\-]+)['"];?/g
const idRegExp = /\.m?[tj]sx?$/

/**
 *
 */
export function importPlugin(
  options: Options = {
    libraryMap: {},
  },
): Plugin {
  return {
    name: '@thinke/rollup-plugin-import',

    transform(code, id) {
      if (!idRegExp.test(id)) {
        return
      }
      const newcode = code.replace(importRegExp, (_, modules: string | null, library: string | null) => {
        if (!library || !modules) {
          return _
        }
        const libraryConfig = options.libraryMap[library]
        if (!libraryConfig) {
          return _
        }

        const moduleList = modules.split(/[,\n]/).map(item => item.trim()).filter(f => f && !f.startsWith('//'))
        // console.log(moduleList)
        const { module: moduleFn, style: styleFn } = libraryConfig
        const moduleCodes = moduleList.map((m) => {
          const moduleCode = moduleFn?.({ library, module: m, file: id })
          const styleCode = styleFn?.({ library, module: m, file: id })
          return [moduleCode, styleCode]
            .filter(Boolean)
            .map(c => codeFormat(c))
            .join(' ')
        })
        return moduleCodes.join(' ')
      })
      // console.log({ newcode })
      return newcode
    },
  }
}

export default importPlugin

function codeFormat(code?: string) {
  if (code && !code.endsWith(';')) {
    return `${code};`
  }
  return code
}
