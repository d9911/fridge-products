// Gulp 5: compiles Bootstrap + our SCSS and copies the browser scripts into public/.
const { dest, parallel, series, src, watch } = require('gulp');
const gulpSass = require('gulp-sass');
const sass = require('sass');

const compileSass = gulpSass(sass);

function styles() {
  return src('assets/styles/main.scss')
    .pipe(
      compileSass({
        style: 'compressed',
        loadPaths: ['node_modules'],
        // Bootstrap 5 still uses @import and color functions that Dart Sass flags; they are not ours to fix.
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
      }).on('error', compileSass.logError),
    )
    .pipe(dest('public/css'));
}

function scripts() {
  return src(['assets/js/*.js', 'node_modules/bootstrap/dist/js/bootstrap.bundle.min.js']).pipe(dest('public/js'));
}

// Self-hosted fonts: the CSS plus its files/ folder, so relative URLs keep working.
function fonts() {
  return src(
    [
      'node_modules/@fontsource-variable/inter/{index.css,files/inter-{latin,latin-ext,cyrillic,cyrillic-ext}-wght-normal.woff2}',
      'node_modules/@fontsource/ibm-plex-mono/{400.css,files/ibm-plex-mono-*-400-normal.woff2}',
    ],
    {
      base: 'node_modules',
      encoding: false,
    },
  ).pipe(dest('public/fonts'));
}

function icon() {
  return src('assets/favicon.svg').pipe(dest('public'));
}

const build = parallel(styles, scripts, fonts, icon);

function watchAssets() {
  watch('assets/styles/**/*.scss', styles);
  watch('assets/js/**/*.js', scripts);
}

exports.build = build;
exports.watch = series(build, watchAssets);
exports.default = build;
