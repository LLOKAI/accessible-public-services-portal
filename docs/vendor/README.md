# WET and GCWeb runtime

These files come from the compiled [GCWeb 20.0.1 distribution](https://github.com/wet-boew/GCWeb/releases/download/v20.0.1/themes-dist-20.0.1-gcweb.zip). Its release notes identify [WET-BOEW 4.0.98.2](https://github.com/wet-boew/wet-boew/releases/tag/v4.0.98.2) as the matching version. The GCWeb 20.1.0 tag had no compiled asset attached when this pair was selected.

The archive SHA-256 matched the GitHub release asset digest.

```text
c3ee42ac7db3a9b693fe946ee7632dbec821975cd57430a74dbd36acff478bb5
```

The portal serves the compiled theme, jQuery, WET core, English and French language files, browser polyfills and icon fonts from the paths used in the archive. Keeping the `GCWeb/` and `wet-boew/` directories as siblings lets the theme find its relative dependencies and lets WET load language files and polyfills alongside its core script. The respective upstream license files are in each directory.

The contact form's `wb-frmvld` plugin loads `jquery.validate.min.js` and `additional-methods.min.js` on demand. Both are from the same archive's `wet-boew/js/deps/` directory.

For an update, use the `themes-dist-<version>-gcweb.zip` asset on the [GCWeb release page](https://github.com/wet-boew/GCWeb/releases). Replace the theme and WET files from the same archive, keep their relative paths, and rerun the bilingual browser tests. Use the archive's `wet-boew/js/deps/` files when implementing additional components that load dependencies on demand. [Official implementation guide](https://wet-boew.github.io/GCWeb/docs/implementing-en.html)
