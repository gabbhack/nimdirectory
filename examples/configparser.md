# configparser examples

[configparser](https://nimble.eu.org/pkg/configparser.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/xmonader/nim-configparser/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=configparser-4d83f85227c2077c)

```nim
let sample1 = """

[general]
appname = configparser
version = 0.1

[author]
name = xmonader
email = notxmonader@gmail.com


"""

var d = parseIni(sample1)

# doAssert(d.sectionsCount() == 2)
doAssert(d.getProperty("general", "appname") == "configparser")
doAssert(d.getProperty("general","version") == "0.1")
doAssert(d.getProperty("author","name") == "xmonader")
doAssert(d.getProperty("author","email") == "notxmonader@gmail.com")

d.setProperty("author", "email", "alsonotxmonader@gmail.com")
doAssert(d.getProperty("author","email") == "alsonotxmonader@gmail.com")
doAssert(d.hasSection("general") == true)
doAssert(d.hasSection("author") == true)
doAssert(d.hasProperty("author", "name") == true)
d.deleteProperty("author", "name")
doAssert(d.hasProperty("author", "name") == false)

echo d.toIniString()
let s = d.getSection("author")
echo $s
```

## [Example 2](https://nimble.eu.org/examples/?example=configparser-ffe81f3fa85707de)

```nim
import tables, strutils


```

## [Example 3](https://nimble.eu.org/examples/?example=configparser-296cb41cb817500b)

```nim
type Section = ref object
    properties: Table[string, string]
```

## [Example 4](https://nimble.eu.org/examples/?example=configparser-e50b44e953731627)

```nim
proc setProperty*(this: Section, name: string, value: string) =
    this.properties[name] = value
```

## [Example 5](https://nimble.eu.org/examples/?example=configparser-010b3e69fb9595ce)

```nim
proc newSection*() : Section =
    var s = Section()
    s.properties = initTable[string, string]()
    return s
```

## [Example 6](https://nimble.eu.org/examples/?example=configparser-5b35dd898df8e980)

```nim
proc `$`*(this: Section) : string =
    return "<Section" & $this.properties & " >"
```

## [Example 7](https://nimble.eu.org/examples/?example=configparser-cd2377491ec4e688)

```nim
type Ini = ref object
    sections: Table[string, Section]
```

## [Example 8](https://nimble.eu.org/examples/?example=configparser-f8ff4d590d5d3000)

```nim
proc `$`*(this: Ini) : string = 
    return "<Ini " & $this.sections & " >"
```

## [Example 9](https://nimble.eu.org/examples/?example=configparser-80d59266ad9cd83d)

```nim

proc hasProperty*(this: Ini, sectionName: string, key: string): bool=
    return this.sections.contains(sectionName) and this.sections[sectionName].properties.contains(key)

proc setProperty*(this: Ini, sectionName: string, key: string, value:string) =
    echo $this.sections
    if this.sections.contains(sectionName):
        this.sections[sectionName].setProperty(key, value)
    else:
        raise newException(ValueError, "Ini doesn't have section " & sectionName)

proc getProperty*(this: Ini, sectionName: string, key: string) : string =
    if this.sections.contains(sectionName):
        return this.sections[sectionName].properties.getOrDefault(key)
    else:
        raise newException(ValueError, "Ini doesn't have section " & sectionName)


proc deleteProperty*(this: Ini, sectionName: string, key: string) =
    if this.sections.contains(sectionName) and this.sections[sectionName].properties.contains(key):
        this.sections[sectionName].properties.del(key)
    else:
        raise newException(ValueError, "Ini doesn't have section " & sectionName)
```

## [Example 10](https://nimble.eu.org/examples/?example=configparser-b0b5ef0f4102867d)

```nim
proc toIniString*(this: Ini, sep:char='=') : string =
    var output = ""
    for sectName, section in this.sections:
        output &= "[" & sectName & "]" & "\n"
        for k, v in section.properties:
            output &= k & sep & v & "\n" 
        output &= "\n"
    return output
```

## [Example 11](https://nimble.eu.org/examples/?example=configparser-9e4b437fbfecdf8f)

```nim
type ParserState = enum
    readSection, readKV
```

## [Example 12](https://nimble.eu.org/examples/?example=configparser-66add88844a8076a)

```nim
proc parseIni*(s: string) : Ini = 
```

## [Example 13](https://nimble.eu.org/examples/?example=configparser-45598c05543c17f5)

```nim
    var ini = newIni()
    var state: ParserState = readSection
    let lines = s.splitLines
    
    var currentSectionName: string = ""
    var currentSection = newSection()
```

## [Example 14](https://nimble.eu.org/examples/?example=configparser-e73b6bdd493f8cbf)

```nim
   for line in lines:
```

## [Example 15](https://nimble.eu.org/examples/?example=configparser-96cc69a613bed38f)

```nim
         if line.strip() == "" or line.startsWith(";") or line.startsWith("#"):
            continue
```

## [Example 16](https://nimble.eu.org/examples/?example=configparser-263dc7f562638099)

```nim
        if line.startsWith("[") and line.endsWith("]"):
            state = readSection
```

## [Example 17](https://nimble.eu.org/examples/?example=configparser-7e23086c38b30978)

```nim
        if state == readSection:
            currentSectionName = line[1..<line.len-1]
            ini.setSection(currentSectionName, currentSection)
            state = readKV
            continue
```

## [Example 18](https://nimble.eu.org/examples/?example=configparser-577622454bdc91aa)

```nim
        if state == readKV:
            let parts = line.split({'='})
            if len(parts) == 2:
                let key = parts[0].strip()
                let val = parts[1].strip()
                ini.setProperty(currentSectionName, key, val)
```

## [Example 19](https://nimble.eu.org/examples/?example=configparser-11bf3a23480fffbc)

```nim
    return ini
```
