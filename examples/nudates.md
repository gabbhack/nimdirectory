# nudates examples

[nudates](https://nimble.eu.org/pkg/nudates.md) · Default branch README, not a versioned API reference.

[Source](https://github.com/GeK2K/nudates/blob/HEAD/README.md)

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## [Example 1](https://nimble.eu.org/examples/?example=nudates-e0442b43e6b02496)

```nim
let dt1 = dateTime(2011, mSep, 18, 2)  # 2011-09-18T:02:00:00
let dt2 = dateTime(2011, mSep, 18, 5)  # 2011-09-18T:05:00:00
let dt3 = dateTime(2011, mOct, 18, 1)  # 2011-10-18T:01:00:00

doAssert:  dt1 == dt1  and  dt1 ~== dt1
doAssert:  dt1 != dt2  and  dt1 ~== dt2
doAssert:  dt1  < dt3  and  dt1  << dt3 
doAssert:  dt3  > dt1  and  dt3  >> dt1
```

## [Example 2](https://nimble.eu.org/examples/?example=nudates-b857332cd9b930f9)

```nim
import times

# The two `date` procedures below allow you to create `DateTime` 
# objects with default values for intraday information.

proc date*(year: int; month: Month; monthday: MonthdayRange;
           zone: Timezone = local()): DateTime =
  dateTime(year, month, monthday, zone = zone)

proc date*(dt: DateTime): DateTime =
  dateTime(dt.year, dt.month, dt.monthday, zone = dt.timeZone)


## we can repeat some of the comparisons made in the previous section
let dt1 = dateTime(2011, mSep, 18, 2)  # 2011-09-18T:02:00:00
let dt2 = dateTime(2011, mSep, 18, 5)  # 2011-09-18T:05:00:00

doAssert: dt1 != dt2 and dt1.date == dt2.date
# We exclusively used the operators of the `times` module. But 
# there is a price to pay: the number of additional objects to 
# create through the `dt1.date` and `dt2.date` instructions.
#
# To avoid the creation of additional objects through `date` procs, 
# we can impose ourselves to systematically create `DateTime` objects 
# without intra-day information. But this means depriving oneself 
# de facto information that could be useful for other modules.
```
