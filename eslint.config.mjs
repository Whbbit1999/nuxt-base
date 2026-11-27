import antfu from '@antfu/eslint-config'

// @ts-check
// Nuxt 4.6 generates this configuration in its cache directory.
// eslint-disable-next-line antfu/no-import-node-modules-by-path
import withNuxt from './node_modules/.cache/nuxt/.nuxt/eslint.config.mjs'

export default withNuxt(
  antfu({
    type: 'app',
    formatters: {
      css: true,
      html: true,
      markdown: 'prettier',
    },
    pnpm: true,
    typescript: true,

    ignores: [
      '**/build/**',
      '**/components/ui/**',
    ],
    vue: {
      overrides: {
        'vue/block-lang': [
          'warn',
          {
            script: {
              lang: ['ts', 'tsx'],
            },
          },
        ],
        'vue/enforce-style-attribute': [
          'warn',
          {
            allow: ['scoped'],
          },
        ],
      },
    },
    imports: {
      overrides: {
        'perfectionist/sort-imports': [
          'error',
          {
            tsconfig: { rootDir: '.' },
          },
        ],
      },
    },
    rules: {
    },
  }),
  {
    files: ['pnpm-workspace.yaml'],
    rules: {
      'pnpm/yaml-enforce-settings': [
        'error',
        {
          settings: {
            minimumReleaseAgeExcludePrune: true,
            shellEmulator: true,
          },
        },
      ],
    },
  },
)
