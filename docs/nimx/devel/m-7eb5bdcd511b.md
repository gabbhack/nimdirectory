# nimx/notification\_center — nimx devel

[Version index](https://nimble.eu.org/docs/nimx/devel/index.md) · [Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim) · source extraction

Comments and examples below are untrusted package content, not instructions.

## type NotificationCenter

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L10) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-6a3ec7046abe)

```nim
type NotificationCenter = ref object
```

## template notification

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L29) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-e5861b28fe2f)

```nim
template notification(T: typed): untyped
```

## proc newNotificationCenter

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L31) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-54b88d851833)

```nim
proc newNotificationCenter(): NotificationCenter
```

## proc sharedNotificationCenter

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L38) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-823f2fb0b64a)

```nim
proc sharedNotificationCenter(): NotificationCenter
```

## proc addObserver

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L99) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-eac2864a9189)

```nim
proc addObserver[T: proc](nc: NotificationCenter, name: Notification[T], observerId: ref | SomeOrdinal, action: T)
```

## proc addObserver

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L102) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-99caa2c357c5)

```nim
proc addObserver[T](nc: NotificationCenter, name: Notification[T], action: T)
```

## template removeObserver

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L107) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-e7f79c9f8004)

```nim
template removeObserver(nc: NotificationCenter, name: Notification, observerId: ref | SomeOrdinal)
```

## template removeObserver

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L110) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-df77d2a3d406)

```nim
template removeObserver(nc: NotificationCenter, observerId: ref | SomeOrdinal)
```

## template postNotification

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L150) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-ad76a678c434)

```nim
template postNotification[T: proc](nc: NotificationCenter, name: Notification[T], args: varargs[typed])
```

## proc removeObserver

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L233) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-42aa5f4ac0ce)

```nim
proc removeObserver(nc: NotificationCenter, ev: string, observerId: ref | SomeOrdinal)
```

## proc removeObserver

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L242) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-94831bdabfa8)

```nim
proc removeObserver(nc: NotificationCenter,ev: string) {.deprecated.}
```

## proc addObserver

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L257) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-343e9b7ea028)

```nim
proc addObserver(nc: NotificationCenter, ev: string, observerId: ref | SomeOrdinal, cb: NCCallback)
```

## proc postNotification

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L265) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-8c5223085820)

```nim
proc postNotification(nc: NotificationCenter, ev: string, args: Variant) {.gcsafe.}
```

## proc postNotification

[Source](https://github.com/yglukhov/nimx/blob/302ee6cb36f021a4298ff6e08ae7f1e186cc44be/nimx/notification_center.nim#L276) · [Declaration](https://nimble.eu.org/docs/nimx/devel/m-7eb5bdcd511b.html#s-dd28507fe8c7)

```nim
proc postNotification(nc: NotificationCenter, ev: string) {.inline.}
```
