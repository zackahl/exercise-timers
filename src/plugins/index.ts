/**
 * plugins/index.ts
 *
 * Automatically included in `./src/main.ts`
 */

// Plugins
import vuetify from './vuetify'
import pinia from '../store'
import router from '../router'
import { createHead } from '@unhead/vue/client'
import Particles from '@tsparticles/vue3'
import { loadSlim } from '@tsparticles/slim'
import { loadEmittersPlugin } from '@tsparticles/plugin-emitters'

const head = createHead()

// Types
import type { App } from 'vue'
import type { Engine } from '@tsparticles/engine'

export function registerPlugins (app: App) {
  app
    .use(vuetify)
    .use(router)
    .use(pinia)
    .use(head)
    .use(Particles, {
      init: async (engine: Engine) => {
        await loadSlim(engine)
        await loadEmittersPlugin(engine)
      },
    })
}