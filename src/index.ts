import { TweakpaneFileInputPlugin } from './plugin'
import pluginCss from './styles/plugin.scss?inline'

// Export your plugin(s) as constant `plugins`
export const id = 'file-input'
// Keep the explicit public type. Re-exporting the ?inline import instead makes
// the bundled declaration import an internal chunk that is not published.
// eslint-disable-next-line ts/no-unnecessary-type-annotations
export const css: string = pluginCss
export const plugins = [TweakpaneFileInputPlugin]

export type { PluginInputParams } from './plugin'
