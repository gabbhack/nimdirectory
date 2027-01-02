# nimony\~nimcrates\~patch examples

[nimony\~nimcrates\~patch](https://nimble.eu.org/pkg/nimony~nimcrates~patch.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/nimcrates/patch/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nimony~nimcrates~patch-3994a37da36ea319)

```nim
import std/[syncio, assertions]
import patch

const sample = "--- lao\t2002-02-21 23:30:39.942229878 -0800\n" &
    "+++ tzu\t2002-02-21 23:30:50.442260588 -0800\n" &
    "@@ -1,7 +1,6 @@\n" &
    "-The Way that can be told of is not the eternal Way;\n" &
    " The Nameless is the origin of Heaven and Earth;\n" &
    "+The named is the mother of all things.\n" &
    " Therefore let there always be non-being,\n"

var files = newSeq[PatchFile]()
assert parsePatch(sample, files)
assert files.len == 1
assert files[0].oldPath == "lao"
assert files[0].oldMeta == "2002-02-21 23:30:39.942229878 -0800"
assert files[0].hunks.len == 1
assert files[0].hunks[0].oldRange == LineRange(start: 1, count: 7)
assert files[0].hunks[0].lines[0] == Line(kind: lineRemove,
    text: "The Way that can be told of is not the eternal Way;")
assert files[0].hunks[0].lines[1] == Line(kind: lineContext,
    text: "The Nameless is the origin of Heaven and Earth;")
assert files[0].endNewline
# the crate's `format!("{}\n", patch)` is `$p & "\n"` here, and the
# rendering round trips byte-exactly for this input
assert $files[0] & "\n" == sample
echo "parse example OK"
```

## [Example 2](https://nimble.eu.org/examples/?example=nimony~nimcrates~patch-20a650a750c5e48b)

```nim
import std/[syncio, assertions]
import patch

const sample = "--- before.py\n+++ after.py\n@@ -1,4 +1,4 @@ func\n" &
    "-bacon\n-eggs\n-ham\n+python\n+eggy\n+hamster\n guido\n" &
    "\\ No newline at end of file\n"

var files = newSeq[PatchFile]()
assert parsePatch(sample, files)
assert not files[0].endNewline
assert hunkHint(files[0].hunks[0]) == "func"
# the marker is part of the rendering
assert $files[0] & "\n" == sample

# a bad patch is rejected with its failure position
var err = PatchError(line: 1, offset: 0, fragment: "")
assert not parsePatchEx("--- a\n+++ b\nno hunks here\n", files, err)
assert err.line == 3
echo "marker example OK"
```

## [Example 3](https://nimble.eu.org/examples/?example=nimony~nimcrates~patch-b6519a314dd916e0)

```nim
import std/[syncio, assertions]
import patch

# generated with python3 -c "import difflib; ..." (difflib.unified_diff)
const diff = "--- a\n+++ b\n@@ -1,4 +1,5 @@\n alpha\n-beta\n+BETA\n" &
    " gamma\n delta\n+epsilon\n"

var files = newSeq[PatchFile]()
assert parsePatch(diff, files)
var outp = ""
assert applyPatch("alpha\nbeta\ngamma\ndelta\n", files[0], outp)
assert outp == "alpha\nBETA\ngamma\ndelta\nepsilon\n"

# insertion into an empty file: "@@ -0,0 +1,2 @@" (count 0 inserts at 0)
const newFileDiff = "--- a\n+++ b\n@@ -0,0 +1,2 @@\n+n1\n+n2\n"
assert parsePatch(newFileDiff, files)
assert applyPatch("", files[0], outp) and outp == "n1\nn2\n"

# a context that exists elsewhere in the file: drift search finds it
const driftDiff = "--- a\n+++ b\n@@ -1,2 +1,2 @@\n xx\n yy\n-zz\n+ZZ\n"
assert parsePatch(driftDiff, files)
assert applyPatch("aa\nbb\nxx\nyy\nzz\n", files[0], outp)
assert outp == "aa\nbb\nxx\nyy\nZZ\n"
echo "apply example OK"
```

## [Example 4](https://nimble.eu.org/examples/?example=nimony~nimcrates~patch-d4486bdea655c9c7)

```nim
import std/[syncio, assertions]
import patch

# endNewline=false: the result's last line has no trailing newline
const diff1 = "--- a\n+++ b\n@@ -1,2 +1,2 @@\n one\n-two\n+TWO\n" &
    "\\ No newline at end of file\n"
var files = newSeq[PatchFile]()
assert parsePatch(diff1, files)
var outp = ""
assert applyPatch("one\ntwo", files[0], outp)
assert outp == "one\nTWO"

# git-style preamble between patches is skipped up to the next `---`
const diff2 = "diff --git a/one b/one\nindex 0000000..1111111 100644\n" &
    "--- a/one\n+++ b/one\n@@ -1 +1 @@\n-a\n+b\n" &
    "diff --git a/two b/two\n--- a/two\n+++ b/two\n@@ -1 +1 @@\n-c\n+d\n"
var files2 = newSeq[PatchFile]()
assert parsePatch(diff2, files2)
assert files2.len == 2
assert files2[0].oldPath == "a/one" and files2[1].oldPath == "a/two"
assert applyPatch("a\n", files2[0], outp) and outp == "b\n"
echo "newline example OK"
```
