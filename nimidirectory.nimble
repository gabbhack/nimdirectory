version       = "0.2.0"
author        = "Gabben"
description   = "Static Nim and Nimony package directory"
license       = "GPLv3"
srcDir        = "src"
bin           = @["nimidirectory"]

requires "nim >= 2.2.0"
requires "nimja == 0.11.0"

task make, "Fetch public package data and generate the static directory":
  exec "nim r -d:release src/nimidirectory"
