const path = require('path')

const buildEslintCommand = (filenames) =>
    `eslint --fix ${filenames
        .map((f) => `"${path.relative(process.cwd(), f)}"`)
        .join(' ')}`

const buildPritterCommand = (filenames) => {
    `prettier --write ${filenames.join(" ")}`
}

module.exports = {
    '*.{js,jsx,ts,tsx}': [buildEslintCommand, buildPritterCommand],
    '*.{css,html,md,json}': [buildPritterCommand],

}