module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'build',    // Changes that affect the build system or external dependencies
        'chore',    // Miscellaneous tasks that don't modify src or test files
        'ci',       // Changes to the continuous integration configuration files and scripts
        'docs',     // Documentation-only changes
        'feat',     // A new feature or enhancement to an existing feature
        'fix',      // A bug fix that corrects an issue in the code
        'perf',     // Changes that improve performance
        'refactor', // Code changes that neither fix a bug nor add a feature, but improve structure
        'revert',   // Reverting a previous commit
        'style',    // Changes that do not affect the meaning of the code
        'test'      // Adding or modifying tests
      ]
    ],
    'subject-case': [2, 'always', 'lower-case'],
    'subject-max-length': [2, 'always', 50],
    'body-max-line-length': [2, 'always', 72]
  }
};
