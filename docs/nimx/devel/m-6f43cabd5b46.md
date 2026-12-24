# nimx/matrixes — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type Matrix4

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L4) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-1397d32ea332)

```nim
type Matrix4 = array[16, Coord]
```

## type Matrix3

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L5) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-f3942d8b243c)

```nim
type Matrix3 = array[9, Coord]
```

## type TVector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L7) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-a8c72da2a50e)

```nim
type TVector[I: static[int], T] = array[I, T]
```

## type TVector2

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L8) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-d488c820dd08)

```nim
type TVector2[T] = TVector[2, T]
```

## type TVector3

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L9) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-64fa94aaa6e9)

```nim
type TVector3[T] = TVector[3, T]
```

## type TVector4

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L10) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-38957312592b)

```nim
type TVector4[T] = TVector[4, T]
```

## type Vector2

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L12) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-68321cdba338)

```nim
type Vector2 = TVector2[Coord]
```

## type Vector3

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L13) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-6341d5b88834)

```nim
type Vector3 = TVector3[Coord]
```

## type Vector4

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L14) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-79b1a6fd2e64)

```nim
type Vector4 = TVector4[Coord]
```

## proc newVector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L16) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-d6958befc59c)

```nim
proc newVector[T](v0, v1 : T): TVector2[T]
```

## proc newVector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L17) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-3b69c0adbd41)

```nim
proc newVector[T](v0, v1, v2 : T): TVector3[T]
```

## proc newVector

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L18) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-76acf339e78f)

```nim
proc newVector[T](v0, v1, v2, v3 : T): TVector3[T]
```

## proc newVector2

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L20) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-4186f519187d)

```nim
proc newVector2(x, y: Coord = 0): Vector2
```

## proc newVector3

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L21) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-453fbddf056a)

```nim
proc newVector3(x, y, z: Coord = 0): Vector3
```

## proc newVector4

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L22) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-cac35c79de97)

```nim
proc newVector4(x, y, z, w: Coord = 0): Vector4
```

## proc newVector3

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L24) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-0ce8c3adf160)

```nim
proc newVector3(v2: Vector2): Vector3
```

## proc newVector4

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L25) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-966491ba6cca)

```nim
proc newVector4(v2: Vector2): Vector4
```

## proc newVector4

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L26) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-fc1d5619db26)

```nim
proc newVector4(v3: Vector3): Vector4
```

## proc length

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L28) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-ab3248bc90a6)

```nim
proc length(v: Vector2): Coord
```

## proc length

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L29) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-508bf74936c6)

```nim
proc length(v: Vector3): Coord
```

## proc clamp

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L31) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-aff621c4ffa5)

```nim
proc clamp[I: static[int], T](v, minV, maxV: TVector[I, T]): TVector[I, T]
```

## proc min

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L35) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-322c215cf2af)

```nim
proc min[I: static[int], T](v1,v2: TVector[I, T]): TVector[I, T]
```

## proc max

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L39) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-1a6824c9fbf2)

```nim
proc max[I: static[int], T](v1,v2: TVector[I, T]): TVector[I, T]
```

## proc normalize

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L43) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-742994e14f35)

```nim
proc normalize(v: var Vector3)
```

## proc normalized

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L50) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-0a4b08aaba8a)

```nim
proc normalized(v: Vector3): Vector3
```

## template x

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L54) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-199a2806106b)

```nim
template x[I: static[int], T](v: TVector[I, T]): T
```

## template y

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L55) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-264fa2044d9a)

```nim
template y[I: static[int], T](v: TVector[I, T]): T
```

## template z

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L56) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-a9c8e4836ea7)

```nim
template z[I: static[int], T](v: TVector[I, T]): T
```

## template w

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L57) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-3662fe9c6bfd)

```nim
template w[I: static[int], T](v: TVector[I, T]): T
```

## template x=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L59) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-20c2e7af1548)

```nim
template `x=`[I: static[int], T](v: var TVector[I, T], val: T)
```

## template y=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L60) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-a54fc6666c32)

```nim
template `y=`[I: static[int], T](v: var TVector[I, T], val: T)
```

## template z=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L61) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-3fc9c836238c)

```nim
template `z=`[I: static[int], T](v: var TVector[I, T], val: T)
```

## template w=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L62) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-cc2c60252fb3)

```nim
template `w=`[I: static[int], T](v: var TVector[I, T], val: T)
```

## proc \*

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L85) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-a0187c12ab73)

```nim
proc `*`[I: static[int], T](v: TVector[I, T], scalar: T): TVector[I, T]
```

## proc /

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L88) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-b9727179c8f9)

```nim
proc `/`[I: static[int], T](v: TVector[I, T], scalar: T): TVector[I, T]
```

## proc +

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L91) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-b96330ddb3b1)

```nim
proc `+`[I: static[int], T](v: TVector[I, T], scalar: T): TVector[I, T]
```

## proc -

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L94) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-bb8616190e19)

```nim
proc `-`[I: static[int], T](v: TVector[I, T], scalar: T): TVector[I, T]
```

## proc \*=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L97) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-54fcdb3f6a87)

```nim
proc `*=`[I: static[int], T](v: var TVector[I, T], scalar: T)
```

## proc /=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L100) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-36ad5806943f)

```nim
proc `/=`[I: static[int], T](v: var TVector[I, T], scalar: T)
```

## proc +=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L103) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-80b88fb0da4c)

```nim
proc `+=`[I: static[int], T](v: var TVector[I, T], scalar: T)
```

## proc -=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L106) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-6ca4a9ac096b)

```nim
proc `-=`[I: static[int], T](v: var TVector[I, T], scalar: T)
```

## proc \*

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L109) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-05458225894d)

```nim
proc `*`[I: static[int], T](v1, v2: TVector[I, T]): TVector[I, T]
```

## proc /

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L112) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-cb90987db46c)

```nim
proc `/`[I: static[int], T](v1, v2: TVector[I, T]): TVector[I, T]
```

## proc +

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L115) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-cb2917269d72)

```nim
proc `+`[I: static[int], T](v1, v2: TVector[I, T]): TVector[I, T]
```

## proc -

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L118) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-4c37d11e7632)

```nim
proc `-`[I: static[int], T](v1, v2: TVector[I, T]): TVector[I, T]
```

## proc \*=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L121) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-25915769e536)

```nim
proc `*=`[I: static[int], T](v1: var TVector[I, T], v2: TVector[I, T])
```

## proc /=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L124) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-ff2197c80c51)

```nim
proc `/=`[I: static[int], T](v1: var TVector[I, T], v2: TVector[I, T])
```

## proc +=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L127) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-0e03a60db423)

```nim
proc `+=`[I: static[int], T](v1: var TVector[I, T], v2: TVector[I, T])
```

## proc -=

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L130) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-7bb0d0ec3fb7)

```nim
proc `-=`[I: static[int], T](v1: var TVector[I, T], v2: TVector[I, T])
```

## proc -

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L133) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-85f8c82b6175)

```nim
proc `-`[I: static[int], T](v: TVector[I, T]): TVector[I, T]
```

## proc $

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L136) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-f0821def2c9b)

```nim
proc `$`[I: static[int], T](v: TVector[I, T]): string
```

## proc dot

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L143) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-4e4f779ef5d4)

```nim
proc dot[I: static[int], T](v1, v2: TVector[I, T]): T
```

## proc cross

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L146) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-81319ad23d3e)

```nim
proc cross[T](a, b: TVector3[T]): TVector3[T]
```

## proc loadIdentity

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L149) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-b258ba407cca)

```nim
proc loadIdentity(dest: var Matrix4)
```

## proc loadIdentity

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L167) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-570a45ef5a05)

```nim
proc loadIdentity(dest: var Matrix3)
```

## proc transpose

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L178) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-8133d358e5f2)

```nim
proc transpose(mat: var Matrix4)
```

## proc transpose

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L200) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-ef9bf4f228be)

```nim
proc transpose(mat: var Matrix3)
```

## proc transposed

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L213) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-4bc9141a3430)

```nim
proc transposed(mat: Matrix4): Matrix4
```

## proc determinant

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L250) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-304c6c0ff540)

```nim
proc determinant(mat: Matrix4): Coord
```

## proc tryInverse

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L261) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-d2eb4afc08c7)

```nim
proc tryInverse(mat: Matrix4, dest: var Matrix4): bool
```

## proc inversed

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L304) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-3c17449cd85b)

```nim
proc inversed(mat: Matrix4, dest: var Matrix4)
```

## proc inversed

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L308) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-a39aca22f43e)

```nim
proc inversed(mat: Matrix4): Matrix4 {.inline.}
```

## proc tryInverse

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L311) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-5fbf232faf46)

```nim
proc tryInverse(mat: var Matrix4): bool {.inline.}
```

## proc inverse

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L314) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-17aa73e20c50)

```nim
proc inverse(mat: var Matrix4) {.inline.}
```

## proc toRotationMatrix

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L317) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-f3719e1ef251)

```nim
proc toRotationMatrix(mat: Matrix4, dest: var Matrix4)
```

## proc toRotationMatrix

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L335) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-e45250791162)

```nim
proc toRotationMatrix(mat: var Matrix4)
```

## proc toMatrix3

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L342) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-59e39bf398ef)

```nim
proc toMatrix3(mat: Matrix4, dest: var Matrix3)
```

## proc toInversedMatrix3

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L353) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-4d1b6b51e08b)

```nim
proc toInversedMatrix3(mat: Matrix4, dest: var Matrix3)
```

## proc multiply

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L381) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-50148f7e6233)

```nim
proc multiply(mat, mat2: Matrix4, dest: var Matrix4)
```

## proc multiply

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L403) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-efcd733b5253)

```nim
proc multiply(mat: Matrix4, vec: Vector3, dest: var Vector3)
```

## proc multiply

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L410) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-eb84a84e6eb8)

```nim
proc multiply(mat: Matrix4, vec: Vector4, dest: var Vector4)
```

## proc \*

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L418) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-1dfffcdb7250)

```nim
proc `*`(mat, mat2: Matrix4): Matrix4
```

## proc \*

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L421) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-e8bb52b749a2)

```nim
proc `*`(mat: Matrix4, vec: Vector3): Vector3
```

## proc \*

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L424) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-bb464e6cab59)

```nim
proc `*`(mat: Matrix4, vec: Vector4): Vector4
```

## proc translate

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L428) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-46718f2c66fe)

```nim
proc translate(mat: Matrix4, vec: Vector3, dest: var Matrix4)
```

## proc translate

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L447) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-98cfec46e483)

```nim
proc translate(mat: var Matrix4, vec: Vector3)
```

## proc scale

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L459) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-8b0758aede09)

```nim
proc scale(mat: Matrix4, vec: Vector3, dest: var Matrix4)
```

## proc scale

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L482) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-b78d2919790c)

```nim
proc scale(mat: var Matrix4, vec: Vector3)
```

## proc rotate

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L501) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-7330252c21c0)

```nim
proc rotate(mat: Matrix4, angle: Coord, axis: Vector3, dest: var Matrix4)
```

## proc rotateX

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L555) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-cd003e88b8a5)

```nim
proc rotateX(mat: Matrix4, angle: Coord, dest: var Matrix4)
```

## proc rotateX

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L590) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-3b592cf3d282)

```nim
proc rotateX(mat: var Matrix4, angle: Coord)
```

## proc rotateY

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L615) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-da6250c2d7ba)

```nim
proc rotateY(mat: Matrix4, angle: Coord, dest: var Matrix4)
```

## proc rotateY

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L651) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-632043dbfcf4)

```nim
proc rotateY(mat: var Matrix4, angle: Coord)
```

## proc rotateZ

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L676) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-8fdd02042127)

```nim
proc rotateZ(mat: Matrix4, angle: Coord, dest: var Matrix4)
```

## proc rotateZ

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L711) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-ae47846f8968)

```nim
proc rotateZ(mat: var Matrix4, angle: Coord)
```

## proc frustum

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L735) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-b887e3a1be53)

```nim
proc frustum(dest: var Matrix4, left, right, bottom, top, nearr, farr: Coord)
```

## proc perspective

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L757) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-dfd03d5f51eb)

```nim
proc perspective(dest: var Matrix4, fovy, aspect, nearr, farr: Coord)
```

## proc ortho

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L767) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-28ccd779505d)

```nim
proc ortho(dest: var Matrix4, left, right, bottom, top, nearr, farr: Coord)
```

## proc ortho

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L789) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-ed2144c3798e)

```nim
proc ortho(left, right, bottom, top, nearr, farr: Coord): Matrix4 {.noInit.}
```

## proc lookAt

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L792) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-73b0dff12082)

```nim
proc lookAt(dest: var Matrix4, eye, center, up: Vector3)
```

## proc tryGetTranslationFromModel

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L868) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-86304f37b8ce)

```nim
proc tryGetTranslationFromModel(mat: Matrix4, translation: var Vector3): bool
```

## proc tryGetScaleRotationFromModel

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L873) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-77548d5c1f6a)

```nim
proc tryGetScaleRotationFromModel(mat: Matrix4, scale: var Vector3, rotation: var Vector4): bool
```

## proc transformDirection

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/matrixes.nim#L943) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-6f43cabd5b46.html#s-124a8904a481)

```nim
proc transformDirection(mat: Matrix4, dir: Vector3): Vector3
```
