# Commit Notes Studio

Group commit subjects into Markdown release notes and flag breaking changes before publishing. Runs in a browser without an account, backend or build step.

## Try it in a minute

Download and extract the repository, then open **index.html** alongside core.js and ui.js. Edit the sample or choose Open file. The result updates as you type. Copy the result or download a .md file.

Run `git log --no-merges --format=%s v1.0.0..HEAD` in your repository, replacing the tag with your last release. Paste one subject per line. The example puts a breaking API change first even when maintenance is hidden.

The parser recognizes type(scope)! subjects, optional short hashes and plain text. It ignores commit bodies and cannot infer breaking changes from footers. Review generated Markdown for private information, links and formatting before publishing.

## Privacy and limits

All processing happens in the current tab. There are no external scripts, uploads or analytics. File imports accept UTF-8 up to 3 MB each. Clipboard contents and downloaded files remain under your device's control. Refreshing resets the sample.

## Development

Run `node --test core.test.js` with Node.js 22 or later. Pure transformations live in core.js. The DOM and file operations live in ui.js. To contribute, open an issue with synthetic input, expected output and browser version, or include a regression test in a pull request.

Initial implementation created with AI assistance. MIT license.
