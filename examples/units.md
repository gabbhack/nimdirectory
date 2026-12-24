# units examples

[units](https://nimble.eu.org/pkg/units.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/Udiknedormin/NimUnits/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=units-ca348219e79ebc21)

```nim
import units.si

type Metal = object
  name: string
  rho: Density
  cw:  Energy / (Mass * Temperature)
  k:   Power / (Length * Temperature)

const copper = Metal(name: "copper",
                     rho:  8920.kg * 1.m^-3,
                     cw:    380.J / (1.kg*1.K),
                     k:     401.W / (1.m*1.K))

proc heating(m: Metal, E: Energy, vol: Volume): Temperature =
  E / (m.cw * vol * m.rho) 

echo heating(copper, 10.W * 3.s, 1.m^3)  # ok

echo heating(copper, 10.W, 1.m^3)
# FILE.nim(LINE, 13) Error: type mismatch: got (Metal, Power, Volume)
# but expected one of: 
# proc heating(m: Metal; E: Energy; vol: Volume): Temperature

proc heatingErr(m: Metal, E: Energy, vol: Volume): Temperature =
  E / (vol * m.rho) 
# FILE.nim(LINE, 3) Error: type mismatch: got (AbsorbedDose)
# but expected 'Temperature = Si[0, 0, 0, 0, 1, 0, 0]'
```

## [Example 2](https://nimble.eu.org/examples/?example=units-bd1182d69e209704)

```nim
 import units

 unitSystem Imperial:  # line N
   Length: yards       # line N+1
   Mass:   pounds      # line N+2
   Time:   seconds     # line N+3

 # FILE.nim(N+1, 11) Error: no abbreviated unit name found
 # for 'Length: yards', 'Length: yards(abbr)' form expected
 # (maybe try 'Length: yards(y)'?)
```

## [Example 3](https://nimble.eu.org/examples/?example=units-c56f4b947d9fa193)

```nim
import units, units.si

unitAlias:
  x.yards(ya) = x * 0.9144
# FILE.nim(LINE, 19) Error: unit alias implementation
# in form expr(x).unit expected but got 'x * 0.9144'
# (maybe try '(x * 0.9144).unit'?)
```

## [Example 4](https://nimble.eu.org/examples/?example=units-e795ab5594d586b5)

```nim
 import units.unitsExperimental
 import units.si

 let v = 10.m/s
 echo v  # 10 m s^-1

 # Attention! Dot binds stronger than other operators!
 let area1 = 10.m^2
 echo area1  # 100 m^2

 let area2 = 10 * m^2
 echo area2  # 10 m^2

 # Units can also be binded to variables:
 const m2 = m^2
 let area3 = 10.m2
 echo area3  # 10 m^2
```
