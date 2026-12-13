/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
  plugins: ['prettier-plugin-multiline-arrays', 'prettier-plugin-packagejson'],
  singleQuote: true,

  // Overrides for specific file types
  overrides: [
    {
      files: ['**/*.json'],
      options: {
        multilineArraysWrapThreshold: 0,
      },
    },
    {
      files: ['**/*.md'],
      options: {
        proseWrap: 'always',
      },
    },
  ],
};

export default config;
