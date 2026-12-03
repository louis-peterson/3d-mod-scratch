# Render

- Stage: False
- Blocks: 4799
- Variables: 588
- Lists: 67
- Costumes: 32
- Sounds: 0

Block names and values are kept as exported. This is a readable structural
dump, not executable JavaScript or a translated implementation.

## Scripts and custom blocks

### define a %s %s %s %s %s %s %s — `a)}`
- define a %s %s %s %s %s %s %s
- set variable vp(, value=argument_reporter_string_number(None)
- set variable vp), value=argument_reporter_string_number(None)
- call bb %s %s %s %s %s %s
- repeat until condition=not(operand=equals(operand1=$vpk, operand2="0"))
  substack:
    - call bc
    - pen setPenSizeTo size=multiply(num1=$vpq, num2="2")
    - go to x/y x=add(num1=$vpm, num2=multiply(num1=subtract(num1=$vp), num2=$vpm), num2=$vps)), y=add(num1=$vpn, num2=multiply(num1=subtract(num1=$vp(, num2=$vpn), num2=$vps))
    - pen down
    - go to x/y x=add(num1=$vpm, num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vpm), num2=$vps)), y=add(num1=$vpn, num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vpn), num2=$vps))
    - go to x/y x=add(num1=$vpm, num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vpm), num2=$vps)), y=add(num1=$vpn, num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vpn), num2=$vps))
    - go to x/y x=add(num1=$vpm, num2=multiply(num1=subtract(num1=$vp), num2=$vpm), num2=$vps)), y=add(num1=$vpn, num2=multiply(num1=subtract(num1=$vp(, num2=$vpn), num2=$vps))
    - pen up

### define b %s %s %s — `a)~`
- define b %s %s %s
- set variable vjx, value=argument_reporter_string_number(None)
- set variable vjy, value=argument_reporter_string_number(None)
- set variable vjz, value=argument_reporter_string_number(None)

### define e %s %s %s — `a*J`
- define e %s %s %s
- call b %s %s %s
- call b %s %s %s
- call b %s %s %s

### define f %s %s — `a*N`
- define f %s %s
- set variable vjO, value="0"
- set variable vjP, value=data_lengthoflist(lb%)
- repeat until condition=not(operand=less than(operand1=$vjO, operand2=$vjP))
  substack:
    - set variable vjQ, value=math function(None, num=divide(num1=add(num1=$vjO, num2=$vjP), num2="2"))
    - if / else condition=less than(operand1=argument_reporter_string_number(None), operand2=data_itemoflist(lb%, index=data_itemoflist(lb(, index=add(num1=$vjQ, num2="1"))))
      substack:
        - set variable vjO, value=add(num1=$vjQ, num2="1")
      substack2:
        - set variable vjP, value=$vjQ
- insert into list lb(, item=argument_reporter_string_number(None), index=add(num1=$vjO, num2="1")

### define g %s %s %s — `a*V`
- define g %s %s %s
- pen setPenColorToColor color=add(num1=multiply(num1=argument_reporter_string_number(None), num2="65536"), num2=add(num1=multiply(num1=argument_reporter_string_number(None), num2="256"), num2=argument_reporter_string_number(None)))

### define h %s %s %s %s %s %s %s %s %s — `a*Z`
- define h %s %s %s %s %s %s %s %s %s
- set variable vp*, value=argument_reporter_string_number(None)
- set variable vp+, value=argument_reporter_string_number(None)
- set variable vp,, value=argument_reporter_string_number(None)
- set variable vp-, value=argument_reporter_string_number(None)
- set variable vp., value=argument_reporter_string_number(None)
- set variable vp/, value=argument_reporter_string_number(None)
- set variable vjG, value=divide(num1=subtract(num1=$vp*, num2="1"), num2=subtract(num1=$vp*, num2=argument_reporter_string_number(None)))
- set variable vjE, value=multiply(num1=$v#, num2=subtract(num1=$vp+, num2=multiply(num1=subtract(num1=$vp+, num2=argument_reporter_string_number(None)), num2=$vjG)))
- set variable vjF, value=multiply(num1=$v#, num2=subtract(num1=$vp,, num2=multiply(num1=subtract(num1=$vp,, num2=argument_reporter_string_number(None)), num2=$vjG)))
- set variable vjJ, value=divide(num1=subtract(num1=$vp-, num2="1"), num2=subtract(num1=$vp-, num2=argument_reporter_string_number(None)))
- set variable vjH, value=multiply(num1=$v#, num2=subtract(num1=$vp., num2=multiply(num1=subtract(num1=$vp., num2=argument_reporter_string_number(None)), num2=$vjJ)))
- set variable vjI, value=multiply(num1=$v#, num2=subtract(num1=$vp/, num2=multiply(num1=subtract(num1=$vp/, num2=argument_reporter_string_number(None)), num2=$vjJ)))
- call a %s %s %s %s %s %s %s
- call a %s %s %s %s %s %s %s

### define c — `a*b`
- define c
- set variable vjB, value=math function(None, num=$v))
- set variable vjA, value=math function(None, num=$v))
- set variable vjD, value=math function(None, num=$v*)
- set variable vjC, value=math function(None, num=$v*)

### define d %s %s %s %s %s %s %s %s %s — `a*d`
- define d %s %s %s %s %s %s %s %s %s
- call e %s %s %s
- set variable vjE, value=$vjx
- set variable vjF, value=$vjy
- set variable vjG, value=$vjz
- call e %s %s %s
- set variable vjH, value=$vjx
- set variable vjI, value=$vjy
- set variable vjJ, value=$vjz
- call e %s %s %s
- set variable vjK, value=$vjx
- set variable vjL, value=$vjy
- set variable vjM, value=$vjz
- if condition=or(operand1=greater than(operand1=$vjG, operand2="1"), operand2=or(operand1=greater than(operand1=$vjJ, operand2="1"), operand2=greater than(operand1=$vjM, operand2="1")))
  substack:
    - if / else condition=and(operand1=greater than(operand1=$vjG, operand2="1"), operand2=and(operand1=greater than(operand1=$vjJ, operand2="1"), operand2=greater than(operand1=$vjM, operand2="1")))
      substack:
        - call a %s %s %s %s %s %s %s
      substack2:
        - delete all of list lb*
        - delete all of list lb)
        - if / else condition=greater than(operand1=$vjG, operand2="1")
          substack:
            - add to list lb*, item=$vjE
            - add to list lb*, item=$vjF
            - add to list lb*, item=$vjG
          substack2:
            - add to list lb), item=$vjE
            - add to list lb), item=$vjF
            - add to list lb), item=$vjG
        - if / else condition=greater than(operand1=$vjJ, operand2="1")
          substack:
            - add to list lb*, item=$vjH
            - add to list lb*, item=$vjI
            - add to list lb*, item=$vjJ
          substack2:
            - add to list lb), item=$vjH
            - add to list lb), item=$vjI
            - add to list lb), item=$vjJ
        - if / else condition=greater than(operand1=$vjM, operand2="1")
          substack:
            - add to list lb*, item=$vjK
            - add to list lb*, item=$vjL
            - add to list lb*, item=$vjM
          substack2:
            - add to list lb), item=$vjK
            - add to list lb), item=$vjL
            - add to list lb), item=$vjM
        - if / else condition=equals(operand1=data_lengthoflist(lb*), operand2="3")
          substack:
            - call i %s %s %s %s %s %s %s %s %s
          substack2:
            - if condition=equals(operand1=data_lengthoflist(lb*), operand2="6")
              substack:
                - call h %s %s %s %s %s %s %s %s %s

### define i %s %s %s %s %s %s %s %s %s — `a*~`
- define i %s %s %s %s %s %s %s %s %s
- set variable vp:, value=argument_reporter_string_number(None)
- set variable vp;, value=argument_reporter_string_number(None)
- set variable vp=, value=argument_reporter_string_number(None)
- set variable vjG, value=divide(num1=subtract(num1=$vp:, num2="1"), num2=subtract(num1=$vp:, num2=argument_reporter_string_number(None)))
- set variable vjE, value=multiply(num1=$v#, num2=subtract(num1=$vp;, num2=multiply(num1=subtract(num1=$vp;, num2=argument_reporter_string_number(None)), num2=$vjG)))
- set variable vjF, value=multiply(num1=$v#, num2=subtract(num1=$vp=, num2=multiply(num1=subtract(num1=$vp=, num2=argument_reporter_string_number(None)), num2=$vjG)))
- set variable vjJ, value=divide(num1=subtract(num1=$vp:, num2="1"), num2=subtract(num1=$vp:, num2=argument_reporter_string_number(None)))
- set variable vjH, value=multiply(num1=$v#, num2=subtract(num1=$vp;, num2=multiply(num1=subtract(num1=$vp;, num2=argument_reporter_string_number(None)), num2=$vjJ)))
- set variable vjI, value=multiply(num1=$v#, num2=subtract(num1=$vp=, num2=multiply(num1=subtract(num1=$vp=, num2=argument_reporter_string_number(None)), num2=$vjJ)))
- call a %s %s %s %s %s %s %s

### define k — `a+E`
- define k
- delete all of list lt
- delete all of list lu
- delete all of list lv
- delete all of list lw
- delete all of list lb_
- delete all of list lb`
- delete all of list lb{
- delete all of list lb|
- set variable vj3, value="1"
- set variable vj2, value="1"

### define l — `a+O`
- define l
- set variable vj4, value=""
- set variable vj5, value="1"
- set variable vj6, value="1"
- repeat times=divide(num1=data_lengthoflist(lt), num2="3")
  substack:
    - set variable vj4, value=join text(string1=$vj4, string2=join text(string1=data_itemoflist(lb_, index=add(num1=$vj5, num2="0")), string2=join text(string1=",", string2=join text(string1=data_itemoflist(lb_, index=add(num1=$vj5, num2="1")), string2=join text(string1=",", string2=join text(string1=data_itemoflist(lb_, index=add(num1=$vj5, num2="2")), string2=join text(string1=",", string2=join text(string1=data_itemoflist(lb`, index=$vj6), string2=join text(string1=",", string2=join text(string1=data_itemoflist(lb{, index=$vj6), string2=join text(string1=",", string2=join text(string1=data_itemoflist(lb|, index=$vj6), string2=join text(string1=",", string2=join text(string1=divide(num1=round(num=multiply(num1=data_itemoflist(lt, index=add(num1=$vj5, num2="0")), num2="1000")), num2="1000"), string2=join text(string1=",", string2=join text(string1=divide(num1=round(num=multiply(num1=data_itemoflist(lu, index=add(num1=$vj5, num2="0")), num2="1000")), num2="1000"), string2=join text(string1=",", string2=join text(string1=divide(num1=round(num=multiply(num1=data_itemoflist(lv, index=add(num1=$vj5, num2="0")), num2="1000")), num2="1000"), string2=join text(string1=",", string2=join text(string1=divide(num1=round(num=multiply(num1=data_itemoflist(lt, index=add(num1=$vj5, num2="1")), num2="1000")), num2="1000"), string2=join text(string1=",", string2=join text(string1=divide(num1=round(num=multiply(num1=data_itemoflist(lu, index=add(num1=$vj5, num2="1")), num2="1000")), num2="1000"), string2=join text(string1=",", string2=join text(string1=divide(num1=round(num=multiply(num1=data_itemoflist(lv, index=add(num1=$vj5, num2="1")), num2="1000")), num2="1000"), string2=join text(string1=",", string2=join text(string1=divide(num1=round(num=multiply(num1=data_itemoflist(lt, index=add(num1=$vj5, num2="2")), num2="1000")), num2="1000"), string2=join text(string1=",", string2=join text(string1=divide(num1=round(num=multiply(num1=…, num2="1000")), num2="1000"), string2=join text(string1=",", string2=join text(string1=divide(num1=…, num2="1000"), string2=","))))))))))))))))))))))))))))))
    - change variable by vj5, value="3"
    - change variable by vj6, value="1"

### define j %s %s %s %s %s %s %s %s %s %s %s %s — `a+u`
- define j %s %s %s %s %s %s %s %s %s %s %s %s
- set variable vjW, value=round(num=argument_reporter_string_number(None))
- if condition=less than(operand1=$vjW, operand2="0")
  substack:
    - set variable vjW, value="0"
- if condition=greater than(operand1=$vjW, operand2="255")
  substack:
    - set variable vjW, value="255"
- set variable vjX, value=round(num=argument_reporter_string_number(None))
- if condition=less than(operand1=$vjX, operand2="0")
  substack:
    - set variable vjX, value="0"
- if condition=greater than(operand1=$vjX, operand2="255")
  substack:
    - set variable vjX, value="255"
- set variable vjY, value=round(num=argument_reporter_string_number(None))
- if condition=less than(operand1=$vjY, operand2="0")
  substack:
    - set variable vjY, value="0"
- if condition=greater than(operand1=$vjY, operand2="255")
  substack:
    - set variable vjY, value="255"
- add to list lt, item=argument_reporter_string_number(None)
- add to list lu, item=argument_reporter_string_number(None)
- add to list lv, item=argument_reporter_string_number(None)
- add to list lt, item=argument_reporter_string_number(None)
- add to list lu, item=argument_reporter_string_number(None)
- add to list lv, item=argument_reporter_string_number(None)
- add to list lt, item=argument_reporter_string_number(None)
- add to list lu, item=argument_reporter_string_number(None)
- add to list lv, item=argument_reporter_string_number(None)
- add to list lb_, item=$vjW
- add to list lb_, item=$vjX
- add to list lb_, item=$vjY
- add to list lb`, item=$vjZ
- add to list lb{, item=$vj0
- add to list lb|, item=$vj1
- set variable vj2, value="1"

### define p — `a,=`
- define p
- set variable vj3, value="1"
- set variable vj%, value="1"
- repeat times=data_lengthoflist(lb{)
  substack:
    - if condition=not(operand=less than(operand1=data_itemoflist(lb{, index=$vj%), operand2=$vj3))
      substack:
        - set variable vj3, value=add(num1=data_itemoflist(lb{, index=$vj%), num2="1")
    - change variable by vj%, value="1"

### define n %s — `a,C`
- define n %s
- delete all of list ly
- set variable vj7, value="1"
- set variable vj8, value=""
- set variable vj9, value="1"
- repeat times=text length(string=argument_reporter_string_number(None))
  substack:
    - set variable vj!, value=letter of text(letter=$vj9, string=argument_reporter_string_number(None))
    - if / else condition=or(operand1=equals(operand1=$vj!, operand2=","), operand2=equals(operand1=$vj!, operand2=" "))
      substack:
        - if condition=not(operand=equals(operand1=$vj8, operand2=""))
          substack:
            - add to list ly, item=$vj8
            - set variable vj8, value=""
      substack2:
        - set variable vj8, value=join text(string1=$vj8, string2=$vj!)
    - change variable by vj9, value="1"
- if condition=not(operand=equals(operand1=$vj8, operand2=""))
  substack:
    - add to list ly, item=$vj8
    - set variable vj8, value=""
- if / else condition=and(operand1=greater than(operand1=data_lengthoflist(ly), operand2="0"), operand2=equals(operand1=operator_mod(num1=data_lengthoflist(ly), num2="15"), operand2="0"))
  substack:
    - set variable vj#, value="1"
    - repeat times=data_lengthoflist(ly)
      substack:
        - if condition=not(operand=equals(operand1=add(num1=data_itemoflist(ly, index=$vj#), num2="0"), operand2=data_itemoflist(ly, index=$vj#)))
          substack:
            - set variable vj7, value="0"
        - change variable by vj#, value="1"
  substack2:
    - set variable vj7, value="0"

### define o — `a,U`
- define o
- set variable vbf, value="1"
- repeat times=divide(num1=data_lengthoflist(ly), num2="15")
  substack:
    - set variable vjZ, value=data_itemoflist(ly, index=add(num1=$vbf, num2="3"))
    - set variable vj0, value=add(num1=data_itemoflist(ly, index=add(num1=$vbf, num2="4")), num2=$vj$)
    - set variable vj1, value=data_itemoflist(ly, index=add(num1=$vbf, num2="5"))
    - if condition=greater than(operand1=$vj1, operand2="0")
      substack:
        - change variable by vj1, value=$vj$
    - call j %s %s %s %s %s %s %s %s %s %s %s %s
    - change variable by vbf, value="15"

### define q %s — `a,``
- define q %s
- call k
- if condition=not(operand=equals(operand1=argument_reporter_string_number(None), operand2=""))
  substack:
    - call n %s
    - if condition=equals(operand1=$vj7, operand2="1")
      substack:
        - set variable vj$, value="0"
        - call o
- call p
- call m

### define m — `a,y`
- define m
- call l
- delete all of list lx
- if condition=not(operand=equals(operand1=$vj4, operand2=""))
  substack:
    - add to list lx, item=$vj4

### define z — `a-;`
- define z
- call u %s %s
- if / else condition=equals(operand1=$vkc, operand2="1")
  substack:
    - if condition=equals(operand1=$vkd, operand2="closed")
      substack:
        - set variable vke, value="2"
        - repeat times=subtract(num1=$vkf, num2="2")
          substack:
            - call j %s %s %s %s %s %s %s %s %s %s %s %s
            - change variable by vke, value="1"
    - set variable vke, value="1"
    - repeat times=$vkf
      substack:
        - set variable vkg, value=add(num1=$vke, num2="1")
        - if condition=greater than(operand1=$vkg, operand2=$vkf)
          substack:
            - set variable vkg, value="1"
        - call j %s %s %s %s %s %s %s %s %s %s %s %s
        - change variable by vke, value="1"
  substack2:
    - if / else condition=equals(operand1=$vkk, operand2="0")
      substack:
        - set variable vke, value="2"
        - repeat times=subtract(num1=$vkf, num2="2")
          substack:
            - call j %s %s %s %s %s %s %s %s %s %s %s %s
            - change variable by vke, value="1"
      substack2:
        - set variable vkl, value=subtract(num1=data_itemoflist(lcb, index="2"), num2=data_itemoflist(lcb, index="1"))
        - set variable vkm, value=subtract(num1=data_itemoflist(lcc, index="2"), num2=data_itemoflist(lcc, index="1"))
        - set variable vkn, value=subtract(num1=data_itemoflist(lcd, index="2"), num2=data_itemoflist(lcd, index="1"))
        - set variable vko, value=subtract(num1=data_itemoflist(lcb, index="3"), num2=data_itemoflist(lcb, index="1"))
        - set variable vkp, value=subtract(num1=data_itemoflist(lcc, index="3"), num2=data_itemoflist(lcc, index="1"))
        - set variable vkq, value=subtract(num1=data_itemoflist(lcd, index="3"), num2=data_itemoflist(lcd, index="1"))
        - set variable vkr, value=subtract(num1=multiply(num1=$vkm, num2=$vkq), num2=multiply(num1=$vkn, num2=$vkp))
        - set variable vks, value=subtract(num1=multiply(num1=$vkn, num2=$vko), num2=multiply(num1=$vkl, num2=$vkq))
        - set variable vkt, value=subtract(num1=multiply(num1=$vkl, num2=$vkp), num2=multiply(num1=$vkm, num2=$vko))
        - set variable vku, value=math function(None, num=add(num1=add(num1=multiply(num1=$vkr, num2=$vkr), num2=multiply(num1=$vks, num2=$vks)), num2=multiply(num1=$vkt, num2=$vkt)))
        - if / else condition=equals(operand1=$vku, operand2="0")
          substack:
            - set variable vkr, value="0"
            - set variable vks, value="1"
            - set variable vkt, value="0"
          substack2:
            - set variable vkr, value=divide(num1=$vkr, num2=$vku)
            - set variable vks, value=divide(num1=$vks, num2=$vku)
            - set variable vkt, value=divide(num1=$vkt, num2=$vku)
        - if / else condition=and(operand1=not(operand=less than(operand1=math function(None, num=$vks), operand2=math function(None, num=$vkr))), operand2=not(operand=less than(operand1=math function(None, num=$vks), operand2=math function(None, num=$vkt))))
          substack:
            - if condition=less than(operand1=$vks, operand2="0")
              substack:
                - set variable vkr, value=multiply(num1=$vkr, num2="-1")
                - set variable vks, value=multiply(num1=$vks, num2="-1")
                - set variable vkt, value=multiply(num1=$vkt, num2="-1")
          substack2:
            - if / else condition=not(operand=less than(operand1=math function(None, num=$vkr), operand2=math function(None, num=$vkt)))
              substack:
                - if condition=less than(operand1=$vkr, operand2="0")
                  substack:
                    - set variable vkr, value=multiply(num1=$vkr, num2="-1")
                    - set variable vks, value=multiply(num1=$vks, num2="-1")
                    - set variable vkt, value=multiply(num1=$vkt, num2="-1")
              substack2:
                - if condition=less than(operand1=$vkt, operand2="0")
                  substack:
                    - set variable vkr, value=multiply(num1=$vkr, num2="-1")
                    - set variable vks, value=multiply(num1=$vks, num2="-1")
                    - set variable vkt, value=multiply(num1=$vkt, num2="-1")
        - set variable vkv, value=multiply(num1=$vkr, num2=$vkk)
        - set variable vkw, value=multiply(num1=$vks, num2=$vkk)
        - set variable vkx, value=multiply(num1=$vkt, num2=$vkk)
        - set variable vke, value="2"
        - repeat times=subtract(num1=$vkf, num2="2")
          substack:
            - call j %s %s %s %s %s %s %s %s %s %s %s %s
            - change variable by vke, value="1"
        - if condition=equals(operand1=$vkd, operand2="closed")
          substack:
            - set variable vke, value="2"
            - repeat times=subtract(num1=$vkf, num2="2")
              substack:
                - call j %s %s %s %s %s %s %s %s %s %s %s %s
                - change variable by vke, value="1"
        - set variable vke, value="1"
        - repeat times=$vkf
          substack:
            - set variable vkg, value=add(num1=$vke, num2="1")
            - if condition=greater than(operand1=$vkg, operand2=$vkf)
              substack:
                - set variable vkg, value="1"
            - call j %s %s %s %s %s %s %s %s %s %s %s %s
            - call j %s %s %s %s %s %s %s %s %s %s %s %s
            - change variable by vke, value="1"
- call v %s

### define x %s %s %s %s %s %s %s %s %s — `a-R`
- define x %s %s %s %s %s %s %s %s %s
- call j %s %s %s %s %s %s %s %s %s %s %s %s

### define y — `a-S`
- define y
- call u %s %s
- set variable vj*, value=round(num=$vj;)
- if condition=less than(operand1=$vj*, operand2="3")
  substack:
    - set variable vj*, value="3"
- if condition=greater than(operand1=$vj*, operand2="16")
  substack:
    - set variable vj*, value="16"
- set variable vj+, value=multiply(num1=$vj*, num2="2")
- set variable vj=, value="0"
- repeat times=$vj*
  substack:
    - set variable vj?, value="0"
    - repeat times=$vj+
      substack:
        - call w %s %s
        - set variable vj@, value=$vj,
        - set variable vj[, value=$vj.
        - set variable vj], value=$vj:
        - call w %s %s
        - set variable vj^, value=$vj,
        - set variable vj_, value=$vj.
        - set variable vj`, value=$vj:
        - call w %s %s
        - set variable vj{, value=$vj,
        - set variable vj|, value=$vj.
        - set variable vj}, value=$vj:
        - call w %s %s
        - set variable vj~, value=$vj,
        - set variable vka, value=$vj.
        - set variable vkb, value=$vj:
        - if condition=not(operand=equals(operand1=$vj=, operand2=subtract(num1=$vj*, num2="1")))
          substack:
            - call x %s %s %s %s %s %s %s %s %s
        - if condition=not(operand=equals(operand1=$vj=, operand2="0"))
          substack:
            - call x %s %s %s %s %s %s %s %s %s
        - change variable by vj?, value="1"
    - change variable by vj=, value="1"
- call v %s

### define r — `a-b`
- define r
- call l
- add to list lb}, item=$vj4
- if condition=greater than(operand1=data_lengthoflist(lb}), operand2="60")
  substack:
    - delete item from list lb}, index="1"
- delete all of list lb~

### define s — `a-f`
- define s
- if condition=greater than(operand1=data_lengthoflist(lb}), operand2="0")
  substack:
    - call l
    - add to list lb~, item=$vj4
    - call q %s
    - delete item from list lb}, index=data_lengthoflist(lb})

### define t — `a-l`
- define t
- if condition=greater than(operand1=data_lengthoflist(lb~), operand2="0")
  substack:
    - call l
    - add to list lb}, item=$vj4
    - call q %s
    - delete item from list lb~, index=data_lengthoflist(lb~)

### define u %s %s — `a-r`
- define u %s %s
- set variable vj0, value=$vj3
- change variable by vj3, value="1"
- set variable vjZ, value=argument_reporter_string_number(None)
- set variable vj1, value=argument_reporter_string_number(None)

### define v %s — `a-v`
- define v %s
- delete all of list lca
- add to list lca, item=argument_reporter_string_number(None)
- set variable vj2, value="1"

### define w %s %s — `a-x`
- define w %s %s
- set variable vp^, value=argument_reporter_string_number(None)
- set variable vj,, value=add(num1=$vj(, num2=multiply(num1=$vj), num2=multiply(num1=math function(None, num=divide(num1=multiply(num1="180", num2=$vp^), num2=$vj*)), num2=math function(None, num=divide(num1=multiply(num1="360", num2=argument_reporter_string_number(None)), num2=$vj+)))))
- set variable vj., value=add(num1=$vj-, num2=multiply(num1=$vj), num2=math function(None, num=divide(num1=multiply(num1="180", num2=$vp^), num2=$vj*))))
- set variable vj:, value=add(num1=$vj/, num2=multiply(num1=$vj), num2=multiply(num1=math function(None, num=divide(num1=multiply(num1="180", num2=$vp^), num2=$vj*)), num2=math function(None, num=divide(num1=multiply(num1="360", num2=argument_reporter_string_number(None)), num2=$vj+)))))

### define C %s — `a.+`
- define C %s
- set variable v+, value="255"
- set variable v,, value="255"
- set variable v-, value="255"
- set variable vlg, value=data_itemnumoflist(lct, item=argument_reporter_string_number(None))
- if / else condition=greater than(operand1=$vlg, operand2="0")
  substack:
    - set variable v+, value=data_itemoflist(lcv, index=subtract(num1=multiply(num1=$vlg, num2="3"), num2="2"))
    - set variable v,, value=data_itemoflist(lcv, index=subtract(num1=multiply(num1=$vlg, num2="3"), num2="1"))
    - set variable v-, value=data_itemoflist(lcv, index=multiply(num1=$vlg, num2="3"))
  substack2:
    - call A %s
    - if condition=greater than(operand1=data_lengthoflist(lcw), operand2="2")
      substack:
        - set variable v+, value=add(num1=data_itemoflist(lcw, index="1"), num2="0")
        - set variable v,, value=add(num1=data_itemoflist(lcw, index="2"), num2="0")
        - set variable v-, value=add(num1=data_itemoflist(lcw, index="3"), num2="0")
    - if condition=equals(operand1=data_lengthoflist(lcw), operand2="1")
      substack:
        - if condition=equals(operand1=add(num1=data_itemoflist(lcw, index="1"), num2="0"), operand2=data_itemoflist(lcw, index="1"))
          substack:
            - set variable v+, value=add(num1=data_itemoflist(lcw, index="1"), num2="0")
            - set variable v,, value=$v+
            - set variable v-, value=$v+

### define A %s — `a.L`
- define A %s
- delete all of list lcw
- set variable vla, value=""
- set variable vlb, value="1"
- repeat times=text length(string=argument_reporter_string_number(None))
  substack:
    - set variable vlc, value=letter of text(letter=$vlb, string=argument_reporter_string_number(None))
    - if / else condition=or(operand1=equals(operand1=$vlc, operand2=","), operand2=equals(operand1=$vlc, operand2=" "))
      substack:
        - if condition=not(operand=equals(operand1=$vla, operand2=""))
          substack:
            - add to list lcw, item=$vla
            - set variable vla, value=""
      substack2:
        - set variable vla, value=join text(string1=$vla, string2=$vlc)
    - change variable by vlb, value="1"
- if condition=not(operand=equals(operand1=$vla, operand2=""))
  substack:
    - add to list lcw, item=$vla
    - set variable vla, value=""

### define B %s %s %s %s — `a.W`
- define B %s %s %s %s
- call A %s
- set variable vld, value=argument_reporter_string_number(None)
- set variable vle, value=argument_reporter_string_number(None)
- set variable vlf, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=data_lengthoflist(lcw), operand2="0")
  substack:
    - set variable vld, value=add(num1=data_itemoflist(lcw, index="1"), num2="0")
- if condition=greater than(operand1=data_lengthoflist(lcw), operand2="1")
  substack:
    - set variable vle, value=add(num1=data_itemoflist(lcw, index="2"), num2="0")
- if condition=greater than(operand1=data_lengthoflist(lcw), operand2="2")
  substack:
    - set variable vlf, value=add(num1=data_itemoflist(lcw, index="3"), num2="0")

### define H — `a/Q`
- define H
- set variable vl9, value="0"
- set variable vl!, value="1000000000"
- set variable vl#, value="1000000000"
- set variable vl$, value="1000000000"
- set variable vl%, value="-1000000000"
- set variable vl(, value="-1000000000"
- set variable vl), value="-1000000000"
- if condition=greater than(operand1=data_lengthoflist(lca), operand2="0")
  substack:
    - set variable vl*, value="1"
    - set variable vl+, value="1"
    - repeat times=divide(num1=data_lengthoflist(lt), num2="3")
      substack:
        - if condition=greater than(operand1=data_itemnumoflist(lca, item=data_itemoflist(lb{, index=$vl*)), operand2="0")
          substack:
            - change variable by vl9, value="1"
            - set variable vl,, value="0"
            - repeat times="3"
              substack:
                - if condition=less than(operand1=data_itemoflist(lt, index=add(num1=$vl+, num2=$vl,)), operand2=$vl!)
                  substack:
                    - set variable vl!, value=data_itemoflist(lt, index=add(num1=$vl+, num2=$vl,))
                - if condition=greater than(operand1=data_itemoflist(lt, index=add(num1=$vl+, num2=$vl,)), operand2=$vl%)
                  substack:
                    - set variable vl%, value=data_itemoflist(lt, index=add(num1=$vl+, num2=$vl,))
                - if condition=less than(operand1=data_itemoflist(lu, index=add(num1=$vl+, num2=$vl,)), operand2=$vl#)
                  substack:
                    - set variable vl#, value=data_itemoflist(lu, index=add(num1=$vl+, num2=$vl,))
                - if condition=greater than(operand1=data_itemoflist(lu, index=add(num1=$vl+, num2=$vl,)), operand2=$vl()
                  substack:
                    - set variable vl(, value=data_itemoflist(lu, index=add(num1=$vl+, num2=$vl,))
                - if condition=less than(operand1=data_itemoflist(lv, index=add(num1=$vl+, num2=$vl,)), operand2=$vl$)
                  substack:
                    - set variable vl$, value=data_itemoflist(lv, index=add(num1=$vl+, num2=$vl,))
                - if condition=greater than(operand1=data_itemoflist(lv, index=add(num1=$vl+, num2=$vl,)), operand2=$vl))
                  substack:
                    - set variable vl), value=data_itemoflist(lv, index=add(num1=$vl+, num2=$vl,))
                - change variable by vl,, value="1"
        - change variable by vl*, value="1"
        - change variable by vl+, value="3"
- if condition=greater than(operand1=$vl9, operand2="0")
  substack:
    - set variable vl!, value=subtract(num1=$vl!, num2="0.2")
    - set variable vl#, value=subtract(num1=$vl#, num2="0.2")
    - set variable vl$, value=subtract(num1=$vl$, num2="0.2")
    - set variable vl%, value=add(num1=$vl%, num2="0.2")
    - set variable vl(, value=add(num1=$vl(, num2="0.2")
    - set variable vl), value=add(num1=$vl), num2="0.2")
    - set variable vl-, value=divide(num1=add(num1=$vl!, num2=$vl%), num2="2")
    - set variable vl., value=divide(num1=add(num1=$vl#, num2=$vl(), num2="2")
    - set variable vl/, value=divide(num1=add(num1=$vl$, num2=$vl)), num2="2")

### define D — `a/b`
- define D
- delete all of list lw
- delete all of list lco
- delete all of list lce
- delete all of list lcf
- delete all of list lcg
- delete all of list lch
- delete all of list lci
- delete all of list lcj
- delete all of list lck
- repeat times=$vj3
  substack:
    - add to list lce, item="0"
    - add to list lcf, item="0"
    - add to list lcg, item="0"
    - add to list lch, item="0"
    - add to list lci, item="0"
    - add to list lcj, item="0"
    - add to list lck, item="0"
- set variable vo!, value="1"
- repeat times=subtract(num1=add(num1=math function(None, num=divide(num1=data_lengthoflist(lt), num2="3")), num2="1"), num2="1")
  substack:
    - set variable vo$, value=subtract(num1=multiply(num1=$vo!, num2="3"), num2="2")
    - set variable vo#, value=data_itemoflist(lb{, index=$vo!)
    - if condition=equals(operand1=data_itemoflist(lce, index=$vo#), operand2="0")
      substack:
        - replace list item lci, index=$vo#, item=data_itemoflist(lb_, index=$vo$)
        - replace list item lcj, index=$vo#, item=data_itemoflist(lb_, index=add(num1=$vo$, num2="1"))
        - replace list item lck, index=$vo#, item=data_itemoflist(lb_, index=add(num1=$vo$, num2="2"))
    - replace list item lce, index=$vo#, item=add(num1=data_itemoflist(lce, index=$vo#), num2="1")
    - replace list item lcf, index=$vo#, item=add(num1=data_itemoflist(lcf, index=$vo#), num2=divide(num1=add(num1=add(num1=data_itemoflist(lt, index=$vo$), num2=data_itemoflist(lt, index=add(num1=$vo$, num2="1"))), num2=data_itemoflist(lt, index=add(num1=$vo$, num2="2"))), num2="3"))
    - replace list item lcg, index=$vo#, item=add(num1=data_itemoflist(lcg, index=$vo#), num2=divide(num1=add(num1=add(num1=data_itemoflist(lu, index=$vo$), num2=data_itemoflist(lu, index=add(num1=$vo$, num2="1"))), num2=data_itemoflist(lu, index=add(num1=$vo$, num2="2"))), num2="3"))
    - replace list item lch, index=$vo#, item=add(num1=data_itemoflist(lch, index=$vo#), num2=divide(num1=add(num1=add(num1=data_itemoflist(lv, index=$vo$), num2=data_itemoflist(lv, index=add(num1=$vo$, num2="1"))), num2=data_itemoflist(lv, index=add(num1=$vo$, num2="2"))), num2="3"))
    - change variable by vo!, value="1"
- set variable vo#, value="1"
- repeat times=subtract(num1=add(num1=$vj3, num2="1"), num2="1")
  substack:
    - if condition=greater than(operand1=data_itemoflist(lce, index=$vo#), operand2="0")
      substack:
        - replace list item lcf, index=$vo#, item=divide(num1=data_itemoflist(lcf, index=$vo#), num2=data_itemoflist(lce, index=$vo#))
        - replace list item lcg, index=$vo#, item=divide(num1=data_itemoflist(lcg, index=$vo#), num2=data_itemoflist(lce, index=$vo#))
        - replace list item lch, index=$vo#, item=divide(num1=data_itemoflist(lch, index=$vo#), num2=data_itemoflist(lce, index=$vo#))
    - change variable by vo#, value="1"
- set variable vo!, value="1"
- repeat times=subtract(num1=add(num1=math function(None, num=divide(num1=data_lengthoflist(lt), num2="3")), num2="1"), num2="1")
  substack:
    - set variable vo$, value=subtract(num1=multiply(num1=$vo!, num2="3"), num2="2")
    - set variable vo%, value=data_itemoflist(lb`, index=$vo!)
    - set variable vo(, value=data_itemoflist(lb_, index=$vo$)
    - set variable vo), value=data_itemoflist(lb_, index=add(num1=$vo$, num2="1"))
    - set variable vo*, value=data_itemoflist(lb_, index=add(num1=$vo$, num2="2"))
    - set variable vo+, value="0"
    - if condition=not(operand=equals(operand1=$vo%, operand2="0"))
      substack:
        - set variable vo,, value=divide(num1=add(num1=add(num1=data_itemoflist(lt, index=$vo$), num2=data_itemoflist(lt, index=add(num1=$vo$, num2="1"))), num2=data_itemoflist(lt, index=add(num1=$vo$, num2="2"))), num2="3")
        - set variable vo-, value=divide(num1=add(num1=add(num1=data_itemoflist(lu, index=$vo$), num2=data_itemoflist(lu, index=add(num1=$vo$, num2="1"))), num2=data_itemoflist(lu, index=add(num1=$vo$, num2="2"))), num2="3")
        - set variable vo., value=divide(num1=add(num1=add(num1=data_itemoflist(lv, index=$vo$), num2=data_itemoflist(lv, index=add(num1=$vo$, num2="1"))), num2=data_itemoflist(lv, index=add(num1=$vo$, num2="2"))), num2="3")
        - set variable vo#, value=data_itemoflist(lb{, index=$vo!)
        - if / else condition=equals(operand1=$vo%, operand2="1")
          substack:
            - call ~ %s %s %s
          substack2:
            - set variable vo], value=subtract(num1=data_itemoflist(lt, index=add(num1=$vo$, num2="1")), num2=data_itemoflist(lt, index=$vo$))
            - set variable vo^, value=subtract(num1=data_itemoflist(lu, index=add(num1=$vo$, num2="1")), num2=data_itemoflist(lu, index=$vo$))
            - set variable vo_, value=subtract(num1=data_itemoflist(lv, index=add(num1=$vo$, num2="1")), num2=data_itemoflist(lv, index=$vo$))
            - set variable vo`, value=subtract(num1=data_itemoflist(lt, index=add(num1=$vo$, num2="2")), num2=data_itemoflist(lt, index=$vo$))
            - set variable vo{, value=subtract(num1=data_itemoflist(lu, index=add(num1=$vo$, num2="2")), num2=data_itemoflist(lu, index=$vo$))
            - set variable vo|, value=subtract(num1=data_itemoflist(lv, index=add(num1=$vo$, num2="2")), num2=data_itemoflist(lv, index=$vo$))
            - call ~ %s %s %s
        - set variable vo/, value=$vpe
        - set variable vo:, value=$vpf
        - set variable vo;, value=$vpg
        - call ~ %s %s %s
        - set variable vo=, value=$vpe
        - set variable vo?, value=$vpf
        - set variable vo@, value=$vpg
        - set variable vo[, value=add(num1=add(num1=multiply(num1=$vo/, num2=$vo=), num2=multiply(num1=$vo:, num2=$vo?)), num2=multiply(num1=$vo;, num2=$vo@))
        - if condition=and(operand1=equals(operand1=$vo%, operand2="2"), operand2=less than(operand1=$vo[, operand2="0"))
          substack:
            - set variable vo/, value=subtract(num1="0", num2=$vo/)
            - set variable vo:, value=subtract(num1="0", num2=$vo:)
            - set variable vo;, value=subtract(num1="0", num2=$vo;)
            - set variable vo[, value=subtract(num1="0", num2=$vo[)
        - if condition=and(operand1=equals(operand1=$vo%, operand2="1"), operand2=less than(operand1=$vo[, operand2="-0.2"))
          substack:
            - set variable vo+, value="1"
        - if condition=equals(operand1=$vo+, operand2="0")
          substack:
            - set variable vo}, value=data_itemoflist(lb|, index=$vo!)
            - set variable vo~, value="1"
            - set variable vpa, value="1"
            - set variable vpb, value="1"
            - if / else condition=and(operand1=greater than(operand1=$vo}, operand2="0"), operand2=greater than(operand1=data_itemoflist(lce, index=$vo}), operand2="0"))
              substack:
                - call ~ %s %s %s
                - set variable vo~, value=divide(num1=data_itemoflist(lci, index=$vo}), num2="255")
                - set variable vpa, value=divide(num1=data_itemoflist(lcj, index=$vo}), num2="255")
                - set variable vpb, value=divide(num1=data_itemoflist(lck, index=$vo}), num2="255")
              substack2:
                - call ~ %s %s %s
            - set variable vpZ, value=add(num1=add(num1=multiply(num1=$vo/, num2=$vpe), num2=multiply(num1=$vo:, num2=$vpf)), num2=multiply(num1=$vo;, num2=$vpg))
            - set variable vp0, value="0"
            - if condition=greater than(operand1=$vpZ, operand2=$vp0)
              substack:
                - set variable vp0, value=$vpZ
            - set variable vpc, value=add(num1="0.3", num2=multiply(num1="0.7", num2=$vp0))
            - set variable vpZ, value=round(num=multiply(num1=multiply(num1=$vo(, num2=$vpc), num2=$vo~))
            - set variable vp0, value="255"
            - if condition=less than(operand1=$vpZ, operand2=$vp0)
              substack:
                - set variable vp0, value=$vpZ
            - set variable vo(, value=$vp0
            - set variable vpZ, value=round(num=multiply(num1=multiply(num1=$vo), num2=$vpc), num2=$vpa))
            - set variable vp0, value="255"
            - if condition=less than(operand1=$vpZ, operand2=$vp0)
              substack:
                - set variable vp0, value=$vpZ
            - set variable vo), value=$vp0
            - set variable vpZ, value=round(num=multiply(num1=multiply(num1=$vo*, num2=$vpc), num2=$vpb))
            - set variable vp0, value="255"
            - if condition=less than(operand1=$vpZ, operand2=$vp0)
              substack:
                - set variable vp0, value=$vpZ
            - set variable vo*, value=$vp0
    - add to list lco, item=$vo+
    - add to list lw, item=$vo(
    - add to list lw, item=$vo)
    - add to list lw, item=$vo*
    - change variable by vo!, value="1"

### define E — `a/d`
- define E
- delete all of list lb%
- set variable vl4, value="1"
- repeat times=divide(num1=data_lengthoflist(lt), num2="3")
  substack:
    - set variable vl5, value=subtract(num1=divide(num1=add(num1=add(num1=data_itemoflist(lt, index=$vl4), num2=data_itemoflist(lt, index=add(num1=$vl4, num2="1"))), num2=data_itemoflist(lt, index=add(num1=$vl4, num2="2"))), num2="3"), num2=$v$)
    - set variable vl6, value=subtract(num1=divide(num1=add(num1=add(num1=data_itemoflist(lu, index=$vl4), num2=data_itemoflist(lu, index=add(num1=$vl4, num2="1"))), num2=data_itemoflist(lu, index=add(num1=$vl4, num2="2"))), num2="3"), num2=$v%)
    - set variable vl7, value=subtract(num1=divide(num1=add(num1=add(num1=data_itemoflist(lv, index=$vl4), num2=data_itemoflist(lv, index=add(num1=$vl4, num2="1"))), num2=data_itemoflist(lv, index=add(num1=$vl4, num2="2"))), num2="3"), num2=$v()
    - set variable vl8, value=add(num1=multiply(num1=$vl5, num2=$vjC), num2=multiply(num1=$vl7, num2=$vjD))
    - add to list lb%, item=add(num1=multiply(num1=$vl6, num2=$vjA), num2=multiply(num1=$vl8, num2=$vjB))
    - change variable by vl4, value="3"

### define F — `a/t`
- define F
- delete all of list lb(
- set variable vjN, value="1"
- repeat times=data_lengthoflist(lb%)
  substack:
    - if condition=not(operand=equals(operand1=data_itemoflist(lco, index=$vjN), operand2="1"))
      substack:
        - call f %s %s
    - change variable by vjN, value="1"

### define G — `a/z`
- define G
- set variable vjN, value="1"
- repeat times=data_lengthoflist(lb()
  substack:
    - set variable vjR, value=add(num1=multiply(num1=subtract(num1=data_itemoflist(lb(, index=$vjN), num2="1"), num2="3"), num2="1")
    - set variable vjE, value=data_itemoflist(lt, index=add(num1=$vjR, num2="0"))
    - set variable vjF, value=data_itemoflist(lu, index=add(num1=$vjR, num2="0"))
    - set variable vjG, value=data_itemoflist(lv, index=add(num1=$vjR, num2="0"))
    - set variable vjH, value=data_itemoflist(lt, index=add(num1=$vjR, num2="1"))
    - set variable vjI, value=data_itemoflist(lu, index=add(num1=$vjR, num2="1"))
    - set variable vjJ, value=data_itemoflist(lv, index=add(num1=$vjR, num2="1"))
    - set variable vjK, value=data_itemoflist(lt, index=add(num1=$vjR, num2="2"))
    - set variable vjL, value=data_itemoflist(lu, index=add(num1=$vjR, num2="2"))
    - set variable vjM, value=data_itemoflist(lv, index=add(num1=$vjR, num2="2"))
    - call g %s %s %s
    - call d %s %s %s %s %s %s %s %s %s
    - change variable by vjN, value="1"

### define J — `a:_`
- define J
- set variable vl:, value="0"
- set variable vl;, value="1000"
- if condition=greater than(operand1=$vl9, operand2="0")
  substack:
    - call I
    - set variable vl=, value="1"
    - repeat times="19"
      substack:
        - call e %s %s %s
        - if condition=greater than(operand1=$vjz, operand2="1")
          substack:
            - set variable vl?, value=multiply(num1=$v#, num2=divide(num1=$vjx, num2=$vjz))
            - set variable vk., value=multiply(num1=$v#, num2=divide(num1=$vjy, num2=$vjz))
            - set variable vl@, value=math function(None, num=add(num1=multiply(num1=subtract(num1=$vl?, num2=mouse x), num2=subtract(num1=$vl?, num2=mouse x)), num2=multiply(num1=subtract(num1=$vk., num2=mouse y), num2=subtract(num1=$vk., num2=mouse y))))
            - if condition=less than(operand1=$vl@, operand2="14")
              substack:
                - set variable vl[, value=add(num1=$vl@, num2=multiply(num1="0.5", num2=$vjz))
                - if condition=equals(operand1=$vl=, operand2="1")
                  substack:
                    - change variable by vl[, value="-6"
                - if condition=less than(operand1=$vl[, operand2=$vl;)
                  substack:
                    - set variable vl;, value=$vl[
                    - set variable vl:, value=$vl=
        - change variable by vl=, value="1"

### define I — `a:l`
- define I
- delete all of list lcl
- delete all of list lcm
- delete all of list lcn
- add to list lcl, item=$vl-
- add to list lcm, item=$vl.
- add to list lcn, item=$vl/
- add to list lcl, item=$vl!
- add to list lcm, item=$vl.
- add to list lcn, item=$vl/
- add to list lcl, item=$vl%
- add to list lcm, item=$vl.
- add to list lcn, item=$vl/
- add to list lcl, item=$vl-
- add to list lcm, item=$vl#
- add to list lcn, item=$vl/
- add to list lcl, item=$vl-
- add to list lcm, item=$vl(
- add to list lcn, item=$vl/
- add to list lcl, item=$vl-
- add to list lcm, item=$vl.
- add to list lcn, item=$vl$
- add to list lcl, item=$vl-
- add to list lcm, item=$vl.
- add to list lcn, item=$vl)
- add to list lcl, item=$vl-
- add to list lcm, item=$vl#
- add to list lcn, item=$vl$
- add to list lcl, item=$vl-
- add to list lcm, item=$vl#
- add to list lcn, item=$vl)
- add to list lcl, item=$vl-
- add to list lcm, item=$vl(
- add to list lcn, item=$vl$
- add to list lcl, item=$vl-
- add to list lcm, item=$vl(
- add to list lcn, item=$vl)
- add to list lcl, item=$vl!
- add to list lcm, item=$vl.
- add to list lcn, item=$vl$
- add to list lcl, item=$vl!
- add to list lcm, item=$vl.
- add to list lcn, item=$vl)
- add to list lcl, item=$vl%
- add to list lcm, item=$vl.
- add to list lcn, item=$vl$
- add to list lcl, item=$vl%
- add to list lcm, item=$vl.
- add to list lcn, item=$vl)
- add to list lcl, item=$vl!
- add to list lcm, item=$vl#
- add to list lcn, item=$vl/
- add to list lcl, item=$vl!
- add to list lcm, item=$vl(
- add to list lcn, item=$vl/
- add to list lcl, item=$vl%
- add to list lcm, item=$vl#
- add to list lcn, item=$vl/
- add to list lcl, item=$vl%
- add to list lcm, item=$vl(
- add to list lcn, item=$vl/

### define M — `a;!`
- define M
- set variable vj2, value="1"
- set variable vmq, value="1"
- repeat times=data_lengthoflist(lb|)
  substack:
    - if condition=greater than(operand1=data_itemnumoflist(lca, item=data_itemoflist(lb|, index=$vmq)), operand2="0")
      substack:
        - replace list item lb|, index=$vmq, item="0"
    - change variable by vmq, value="1"
- set variable vmq, value=data_lengthoflist(lb{)
- repeat times=data_lengthoflist(lb{)
  substack:
    - if condition=greater than(operand1=data_itemnumoflist(lca, item=data_itemoflist(lb{, index=$vmq)), operand2="0")
      substack:
        - delete item from list lt, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lt, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lt, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lu, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lu, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lu, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lv, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lv, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lv, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lb_, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lb_, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lb_, index=subtract(num1=multiply(num1=$vmq, num2="3"), num2="2")
        - delete item from list lb`, index=$vmq
        - delete item from list lb{, index=$vmq
        - delete item from list lb|, index=$vmq
    - change variable by vmq, value="-1"
- delete all of list lca
- call p

### define L %s — `a;Z`
- define L %s
- set variable vp%, value=argument_reporter_string_number(None)
- call ? %s
- set variable vpO, value=$vpt
- set variable voF, value=$vpO
- if / else condition=data_listcontainsitem(lca, item=$vp%)
  substack:
    - set variable voH, value="0"
  substack2:
    - set variable voH, value="1"
- set variable voG, value=data_lengthoflist(lca)
- repeat until condition=not(operand=greater than(operand1=$voG, operand2="0"))
  substack:
    - call ? %s
    - set variable vpO, value=$vpt
    - if condition=or(operand1=equals(operand1=data_itemoflist(lca, index=$voG), operand2=$vp%), operand2=and(operand1=greater than(operand1=$voF, operand2="0"), operand2=equals(operand1=$vpO, operand2=$voF)))
      substack:
        - delete item from list lca, index=$voG
    - change variable by voG, value="-1"
- if condition=equals(operand1=$voH, operand2="1")
  substack:
    - add to list lca, item=$vp%
    - if condition=greater than(operand1=$voF, operand2="0")
      substack:
        - set variable voI, value="1"
        - repeat times=subtract(num1=add(num1=data_lengthoflist(lcz), num2="1"), num2="1")
          substack:
            - if condition=and(operand1=equals(operand1=data_itemoflist(lcz, index=$voI), operand2=$voF), operand2=not(operand=equals(operand1=$voI, operand2=$vp%)))
              substack:
                - add to list lca, item=$voI
            - change variable by voI, value="1"
- set variable vj2, value="1"

### define K — `a;j`
- define K
- set variable vl], value="0"
- set variable vl^, value="1000000000"
- set variable vl_, value="1"
- set variable vl`, value="1"
- repeat times=divide(num1=data_lengthoflist(lt), num2="3")
  substack:
    - call e %s %s %s
    - set variable vl{, value=$vjx
    - set variable vl|, value=$vjy
    - set variable vl}, value=$vjz
    - call e %s %s %s
    - set variable vl~, value=$vjx
    - set variable vma, value=$vjy
    - set variable vmb, value=$vjz
    - call e %s %s %s
    - set variable vmc, value=$vjx
    - set variable vmd, value=$vjy
    - set variable vme, value=$vjz
    - if condition=and(operand1=greater than(operand1=$vl}, operand2="1"), operand2=and(operand1=greater than(operand1=$vmb, operand2="1"), operand2=greater than(operand1=$vme, operand2="1")))
      substack:
        - set variable vmf, value=multiply(num1=$v#, num2=divide(num1=$vl{, num2=$vl}))
        - set variable vmg, value=multiply(num1=$v#, num2=divide(num1=$vl|, num2=$vl}))
        - set variable vmh, value=multiply(num1=$v#, num2=divide(num1=$vl~, num2=$vmb))
        - set variable vmi, value=multiply(num1=$v#, num2=divide(num1=$vma, num2=$vmb))
        - set variable vmj, value=multiply(num1=$v#, num2=divide(num1=$vmc, num2=$vme))
        - set variable vmk, value=multiply(num1=$v#, num2=divide(num1=$vmd, num2=$vme))
        - set variable vml, value=subtract(num1=multiply(num1=subtract(num1=mouse x, num2=$vmh), num2=subtract(num1=$vmg, num2=$vmi)), num2=multiply(num1=subtract(num1=$vmf, num2=$vmh), num2=subtract(num1=mouse y, num2=$vmi)))
        - set variable vmm, value=subtract(num1=multiply(num1=subtract(num1=mouse x, num2=$vmj), num2=subtract(num1=$vmi, num2=$vmk)), num2=multiply(num1=subtract(num1=$vmh, num2=$vmj), num2=subtract(num1=mouse y, num2=$vmk)))
        - set variable vmn, value=subtract(num1=multiply(num1=subtract(num1=mouse x, num2=$vmf), num2=subtract(num1=$vmk, num2=$vmg)), num2=multiply(num1=subtract(num1=$vmj, num2=$vmf), num2=subtract(num1=mouse y, num2=$vmg)))
        - if condition=not(operand=and(operand1=or(operand1=or(operand1=less than(operand1=$vml, operand2="0"), operand2=less than(operand1=$vmm, operand2="0")), operand2=less than(operand1=$vmn, operand2="0")), operand2=or(operand1=or(operand1=greater than(operand1=$vml, operand2="0"), operand2=greater than(operand1=$vmm, operand2="0")), operand2=greater than(operand1=$vmn, operand2="0"))))
          substack:
            - set variable vmo, value=divide(num1=add(num1=add(num1=$vl}, num2=$vmb), num2=$vme), num2="3")
            - if condition=less than(operand1=$vmo, operand2=$vl^)
              substack:
                - set variable vl^, value=$vmo
                - set variable vl], value=data_itemoflist(lb{, index=$vl_)
    - change variable by vl_, value="1"
    - change variable by vl`, value="3"

### define N %s %s %s — `a;|`
- define N %s %s %s
- set variable vmr, value=subtract(num1=multiply(num1=argument_reporter_string_number(None), num2=$vjD), num2=multiply(num1=argument_reporter_string_number(None), num2=$vjC))
- set variable vms, value=add(num1=multiply(num1=argument_reporter_string_number(None), num2=$vjC), num2=multiply(num1=argument_reporter_string_number(None), num2=$vjD))
- set variable vmt, value=subtract(num1=multiply(num1=argument_reporter_string_number(None), num2=$vjB), num2=multiply(num1=$vms, num2=$vjA))
- set variable vmu, value=add(num1=multiply(num1=argument_reporter_string_number(None), num2=$vjA), num2=multiply(num1=$vms, num2=$vjB))

### define R %s %s — `a=!`
- define R %s %s
- set variable vp!, value=argument_reporter_string_number(None)
- set variable vp#, value=argument_reporter_string_number(None)
- if condition=equals(operand1=$vm3, operand2="2")
  substack:
    - call } %s %s
    - stop None
- call H
- call I
- call e %s %s %s
- set variable vmP, value=divide(num1=$vjz, num2=$v#)
- if condition=less than(operand1=$vjz, operand2="1")
  substack:
    - set variable vmP, value=divide(num1="1", num2=$v#)
- set variable vmQ, value=data_itemoflist(lcp, index=$vmO)
- set variable vmR, value=data_itemoflist(lcq, index=$vmO)
- set variable vmS, value=data_itemoflist(lcr, index=$vmO)
- set variable vmT, value=data_itemoflist(lcs, index=$vmO)
- call N %s %s %s
- set variable vmU, value=$vmr
- set variable vmV, value=$vmt
- set variable vmW, value=$vmu
- call N %s %s %s
- set variable vmX, value=$vmr
- set variable vmY, value=$vmt
- set variable vmZ, value=$vmu
- call N %s %s %s
- set variable vm0, value=$vmr
- set variable vm1, value=$vmt
- set variable vm2, value=$vmu
- if / else condition=equals(operand1=$vm3, operand2="0")
  substack:
    - set variable vm4, value="0"
    - set variable vm5, value="0"
    - set variable vm6, value="0"
    - if / else condition=equals(operand1=$vmQ, operand2="1")
      substack:
        - call O %s %s %s
        - set variable vm4, value=$vmx
        - set variable vm5, value=$vmy
        - set variable vm6, value=$vmz
      substack2:
        - if / else condition=equals(operand1=add(num1=add(num1=$vmR, num2=$vmS), num2=$vmT), operand2="1")
          substack:
            - if condition=equals(operand1=$vmR, operand2="1")
              substack:
                - set variable vm4, value=multiply(num1=$vmP, num2=add(num1=add(num1=multiply(num1=$vp#, num2=$vmU), num2=multiply(num1=$vp!, num2=$vmV)), num2=multiply(num1=$vp!, num2=$vmW)))
            - if condition=equals(operand1=$vmS, operand2="1")
              substack:
                - set variable vm5, value=multiply(num1=$vmP, num2=add(num1=add(num1=multiply(num1=$vp#, num2=$vmX), num2=multiply(num1=$vp!, num2=$vmY)), num2=multiply(num1=$vp!, num2=$vmZ)))
            - if condition=equals(operand1=$vmT, operand2="1")
              substack:
                - set variable vm6, value=multiply(num1=$vmP, num2=add(num1=add(num1=multiply(num1=$vp#, num2=$vm0), num2=multiply(num1=$vp!, num2=$vm1)), num2=multiply(num1=$vp!, num2=$vm2)))
          substack2:
            - if condition=equals(operand1=$vmR, operand2="0")
              substack:
                - set variable vm7, value=$vmX
                - set variable vm8, value=$vmY
                - set variable vm9, value=$vmZ
                - set variable vm!, value=$vm0
                - set variable vm#, value=$vm1
                - set variable vm$, value=$vm2
                - set variable vm%, value="2"
                - set variable vm(, value="3"
            - if condition=equals(operand1=$vmS, operand2="0")
              substack:
                - set variable vm7, value=$vmU
                - set variable vm8, value=$vmV
                - set variable vm9, value=$vmW
                - set variable vm!, value=$vm0
                - set variable vm#, value=$vm1
                - set variable vm$, value=$vm2
                - set variable vm%, value="1"
                - set variable vm(, value="3"
            - if condition=equals(operand1=$vmT, operand2="0")
              substack:
                - set variable vm7, value=$vmU
                - set variable vm8, value=$vmV
                - set variable vm9, value=$vmW
                - set variable vm!, value=$vmX
                - set variable vm#, value=$vmY
                - set variable vm$, value=$vmZ
                - set variable vm%, value="1"
                - set variable vm(, value="2"
            - set variable vm), value=subtract(num1=multiply(num1=$vm7, num2=$vm#), num2=multiply(num1=$vm!, num2=$vm8))
            - if / else condition=not(operand=less than(operand1=math function(None, num=$vm)), operand2="0.3"))
              substack:
                - set variable vm*, value=divide(num1=multiply(num1=$vmP, num2=subtract(num1=multiply(num1=$vp#, num2=$vm#), num2=multiply(num1=$vp!, num2=$vm!))), num2=$vm))
                - set variable vm+, value=divide(num1=multiply(num1=$vmP, num2=subtract(num1=multiply(num1=$vm7, num2=$vp!), num2=multiply(num1=$vm8, num2=$vp#))), num2=$vm))
              substack2:
                - set variable vm,, value=add(num1=multiply(num1=$vm7, num2=$vm7), num2=multiply(num1=$vm8, num2=$vm8))
                - set variable vm-, value=add(num1=multiply(num1=$vm!, num2=$vm!), num2=multiply(num1=$vm#, num2=$vm#))
                - if / else condition=not(operand=less than(operand1=$vm,, operand2=$vm-))
                  substack:
                    - set variable vm*, value=divide(num1=multiply(num1=$vmP, num2=add(num1=multiply(num1=$vp#, num2=$vm7), num2=multiply(num1=$vp!, num2=$vm8))), num2=$vm,)
                    - if / else condition=greater than(operand1=math function(None, num=$vm8), operand2=math function(None, num=$vm7))
                      substack:
                        - set variable vm., value=$vp#
                      substack2:
                        - set variable vm., value=$vp!
                    - set variable vm+, value=multiply(num1=multiply(num1=$vmP, num2=$vm.), num2=$vm$)
                  substack2:
                    - set variable vm+, value=divide(num1=multiply(num1=$vmP, num2=add(num1=multiply(num1=$vp#, num2=$vm!), num2=multiply(num1=$vp!, num2=$vm#))), num2=$vm-)
                    - if / else condition=greater than(operand1=math function(None, num=$vm#), operand2=math function(None, num=$vm!))
                      substack:
                        - set variable vm., value=$vp#
                      substack2:
                        - set variable vm., value=$vp!
                    - set variable vm*, value=multiply(num1=multiply(num1=$vmP, num2=$vm.), num2=$vm9)
            - if condition=equals(operand1=$vm%, operand2="1")
              substack:
                - set variable vm4, value=$vm*
            - if condition=equals(operand1=$vm%, operand2="2")
              substack:
                - set variable vm5, value=$vm*
            - if condition=equals(operand1=$vm(, operand2="2")
              substack:
                - set variable vm5, value=$vm+
            - if condition=equals(operand1=$vm(, operand2="3")
              substack:
                - set variable vm6, value=$vm+
    - call P %s %s %s
  substack2:
    - set variable vm/, value="0"
    - set variable vm:, value="0"
    - set variable vm;, value="0"
    - if / else condition=equals(operand1=$vmQ, operand2="1")
      substack:
        - set variable vm=, value=add(num1=multiply(num1=$vmU, num2=$vmU), num2=multiply(num1=$vmV, num2=$vmV))
        - if / else condition=greater than(operand1=$vm=, operand2="0.09")
          substack:
            - set variable vm/, value=multiply(num1="0.6", num2=divide(num1=add(num1=multiply(num1=$vp#, num2=multiply(num1=$vmV, num2="-1")), num2=multiply(num1=$vp!, num2=$vmU)), num2=math function(None, num=$vm=)))
          substack2:
            - set variable vm?, value="1"
            - if condition=less than(operand1=$vmW, operand2="0")
              substack:
                - set variable vm?, value="-1"
            - set variable vm/, value=multiply(num1=multiply(num1="0.6", num2=$vp#), num2=$vm?)
        - set variable vm=, value=add(num1=multiply(num1=$vmX, num2=$vmX), num2=multiply(num1=$vmY, num2=$vmY))
        - if / else condition=greater than(operand1=$vm=, operand2="0.09")
          substack:
            - set variable vm:, value=multiply(num1="0.6", num2=divide(num1=add(num1=multiply(num1=$vp#, num2=multiply(num1=$vmY, num2="-1")), num2=multiply(num1=$vp!, num2=$vmX)), num2=math function(None, num=$vm=)))
          substack2:
            - set variable vm?, value="1"
            - if condition=less than(operand1=$vmZ, operand2="0")
              substack:
                - set variable vm?, value="-1"
            - set variable vm:, value=multiply(num1=multiply(num1="0.6", num2=$vp#), num2=$vm?)
      substack2:
        - if / else condition=equals(operand1=$vmQ, operand2="2")
          substack:
            - if condition=equals(operand1=$vmR, operand2="1")
              substack:
                - set variable vm=, value=add(num1=multiply(num1=$vmU, num2=$vmU), num2=multiply(num1=$vmV, num2=$vmV))
                - if / else condition=greater than(operand1=$vm=, operand2="0.09")
                  substack:
                    - set variable vm/, value=multiply(num1="0.6", num2=divide(num1=add(num1=multiply(num1=$vp#, num2=multiply(num1=$vmV, num2="-1")), num2=multiply(num1=$vp!, num2=$vmU)), num2=math function(None, num=$vm=)))
                  substack2:
                    - set variable vm?, value="1"
                    - if condition=less than(operand1=$vmW, operand2="0")
                      substack:
                        - set variable vm?, value="-1"
                    - set variable vm/, value=multiply(num1=multiply(num1="0.6", num2=subtract(num1=$vp#, num2=$vp!)), num2=$vm?)
            - if condition=equals(operand1=$vmS, operand2="1")
              substack:
                - set variable vm=, value=add(num1=multiply(num1=$vmX, num2=$vmX), num2=multiply(num1=$vmY, num2=$vmY))
                - if / else condition=greater than(operand1=$vm=, operand2="0.09")
                  substack:
                    - set variable vm:, value=multiply(num1="0.6", num2=divide(num1=add(num1=multiply(num1=$vp#, num2=multiply(num1=$vmY, num2="-1")), num2=multiply(num1=$vp!, num2=$vmX)), num2=math function(None, num=$vm=)))
                  substack2:
                    - set variable vm?, value="1"
                    - if condition=less than(operand1=$vmZ, operand2="0")
                      substack:
                        - set variable vm?, value="-1"
                    - set variable vm:, value=multiply(num1=multiply(num1="0.6", num2=subtract(num1=$vp#, num2=$vp!)), num2=$vm?)
            - if condition=equals(operand1=$vmT, operand2="1")
              substack:
                - set variable vm=, value=add(num1=multiply(num1=$vm0, num2=$vm0), num2=multiply(num1=$vm1, num2=$vm1))
                - if / else condition=greater than(operand1=$vm=, operand2="0.09")
                  substack:
                    - set variable vm;, value=multiply(num1="0.6", num2=divide(num1=add(num1=multiply(num1=$vp#, num2=multiply(num1=$vm1, num2="-1")), num2=multiply(num1=$vp!, num2=$vm0)), num2=math function(None, num=$vm=)))
                  substack2:
                    - set variable vm?, value="1"
                    - if condition=less than(operand1=$vm2, operand2="0")
                      substack:
                        - set variable vm?, value="-1"
                    - set variable vm;, value=multiply(num1=multiply(num1="0.6", num2=subtract(num1=$vp#, num2=$vp!)), num2=$vm?)
          substack2:
            - if condition=equals(operand1=$vmR, operand2="1")
              substack:
                - set variable vm=, value=add(num1=multiply(num1=$vmU, num2=$vmU), num2=multiply(num1=$vmV, num2=$vmV))
                - if / else condition=greater than(operand1=$vm=, operand2="0.09")
                  substack:
                    - set variable vm/, value=multiply(num1="0.6", num2=divide(num1=add(num1=multiply(num1=$vp#, num2=multiply(num1=$vmV, num2="-1")), num2=multiply(num1=$vp!, num2=$vmU)), num2=math function(None, num=$vm=)))
                  substack2:
                    - set variable vm?, value="1"
                    - if condition=less than(operand1=$vmW, operand2="0")
                      substack:
                        - set variable vm?, value="-1"
                    - set variable vm/, value=multiply(num1=multiply(num1="0.6", num2=$vp#), num2=$vm?)
            - if condition=equals(operand1=$vmS, operand2="1")
              substack:
                - set variable vm=, value=add(num1=multiply(num1=$vmX, num2=$vmX), num2=multiply(num1=$vmY, num2=$vmY))
                - if / else condition=greater than(operand1=$vm=, operand2="0.09")
                  substack:
                    - set variable vm:, value=multiply(num1="0.6", num2=divide(num1=add(num1=multiply(num1=$vp#, num2=multiply(num1=$vmY, num2="-1")), num2=multiply(num1=$vp!, num2=$vmX)), num2=math function(None, num=$vm=)))
                  substack2:
                    - set variable vm?, value="1"
                    - if condition=less than(operand1=$vmZ, operand2="0")
                      substack:
                        - set variable vm?, value="-1"
                    - set variable vm:, value=multiply(num1=multiply(num1="0.6", num2=$vp#), num2=$vm?)
            - if condition=equals(operand1=$vmT, operand2="1")
              substack:
                - if / else condition=and(operand1=equals(operand1=$vmQ, operand2="3"), operand2=equals(operand1=$vmR, operand2="0"))
                  substack:
                    - set variable vm=, value=add(num1=multiply(num1=$vm0, num2=$vm0), num2=multiply(num1=$vm1, num2=$vm1))
                    - if / else condition=greater than(operand1=$vm=, operand2="0.09")
                      substack:
                        - set variable vm;, value=multiply(num1="0.6", num2=divide(num1=add(num1=multiply(num1=$vp#, num2=multiply(num1=$vm1, num2="-1")), num2=multiply(num1=$vp!, num2=$vm0)), num2=math function(None, num=$vm=)))
                      substack2:
                        - set variable vm?, value="1"
                        - if condition=less than(operand1=$vm2, operand2="0")
                          substack:
                            - set variable vm?, value="-1"
                        - set variable vm;, value=multiply(num1=multiply(num1="0.6", num2=$vp!), num2=$vm?)
                  substack2:
                    - set variable vm=, value=add(num1=multiply(num1=$vm0, num2=$vm0), num2=multiply(num1=$vm1, num2=$vm1))
                    - if / else condition=greater than(operand1=$vm=, operand2="0.09")
                      substack:
                        - set variable vm;, value=multiply(num1="0.6", num2=divide(num1=add(num1=multiply(num1=$vp#, num2=multiply(num1=$vm1, num2="-1")), num2=multiply(num1=$vp!, num2=$vm0)), num2=math function(None, num=$vm=)))
                      substack2:
                        - set variable vm?, value="1"
                        - if condition=less than(operand1=$vm2, operand2="0")
                          substack:
                            - set variable vm?, value="-1"
                        - set variable vm;, value=multiply(num1=multiply(num1="0.6", num2=$vp#), num2=$vm?)
    - if condition=not(operand=equals(operand1=$vm/, operand2="0"))
      substack:
        - call Q %s %s
    - if condition=not(operand=equals(operand1=$vm:, operand2="0"))
      substack:
        - call Q %s %s
    - if condition=not(operand=equals(operand1=$vm;, operand2="0"))
      substack:
        - call Q %s %s

### define Q %s %s — `a=D`
- define Q %s %s
- set variable vp$, value=argument_reporter_string_number(None)
- set variable vmD, value=math function(None, num=argument_reporter_string_number(None))
- set variable vmE, value=math function(None, num=argument_reporter_string_number(None))
- set variable vj2, value="1"
- set variable vmA, value="1"
- set variable vmB, value="1"
- repeat times=divide(num1=data_lengthoflist(lt), num2="3")
  substack:
    - if condition=greater than(operand1=data_itemnumoflist(lca, item=data_itemoflist(lb{, index=$vmA)), operand2="0")
      substack:
        - set variable vmC, value="0"
        - repeat times="3"
          substack:
            - set variable vmG, value=subtract(num1=data_itemoflist(lt, index=add(num1=$vmB, num2=$vmC)), num2=$vmF)
            - set variable vmI, value=subtract(num1=data_itemoflist(lu, index=add(num1=$vmB, num2=$vmC)), num2=$vmH)
            - set variable vmK, value=subtract(num1=data_itemoflist(lv, index=add(num1=$vmB, num2=$vmC)), num2=$vmJ)
            - if condition=equals(operand1=$vp$, operand2="1")
              substack:
                - set variable vmL, value=$vmG
                - set variable vmM, value=subtract(num1=multiply(num1=$vmI, num2=$vmD), num2=multiply(num1=$vmK, num2=$vmE))
                - set variable vmN, value=add(num1=multiply(num1=$vmI, num2=$vmE), num2=multiply(num1=$vmK, num2=$vmD))
            - if condition=equals(operand1=$vp$, operand2="2")
              substack:
                - set variable vmL, value=add(num1=multiply(num1=$vmG, num2=$vmD), num2=multiply(num1=$vmK, num2=$vmE))
                - set variable vmM, value=$vmI
                - set variable vmN, value=add(num1=multiply(num1=multiply(num1=$vmG, num2="-1"), num2=$vmE), num2=multiply(num1=$vmK, num2=$vmD))
            - if condition=equals(operand1=$vp$, operand2="3")
              substack:
                - set variable vmL, value=subtract(num1=multiply(num1=$vmG, num2=$vmD), num2=multiply(num1=$vmI, num2=$vmE))
                - set variable vmM, value=add(num1=multiply(num1=$vmG, num2=$vmE), num2=multiply(num1=$vmI, num2=$vmD))
                - set variable vmN, value=$vmK
            - replace list item lt, index=add(num1=$vmB, num2=$vmC), item=add(num1=$vmL, num2=$vmF)
            - replace list item lu, index=add(num1=$vmB, num2=$vmC), item=add(num1=$vmM, num2=$vmH)
            - replace list item lv, index=add(num1=$vmB, num2=$vmC), item=add(num1=$vmN, num2=$vmJ)
            - change variable by vmC, value="1"
    - change variable by vmA, value="1"
    - change variable by vmB, value="3"

### define O %s %s %s — `a=f`
- define O %s %s %s
- set variable vmv, value=add(num1=multiply(num1=argument_reporter_string_number(None), num2=$vjB), num2=multiply(num1=argument_reporter_string_number(None), num2=$vjA))
- set variable vmw, value=add(num1=multiply(num1=multiply(num1=argument_reporter_string_number(None), num2="-1"), num2=$vjA), num2=multiply(num1=argument_reporter_string_number(None), num2=$vjB))
- set variable vmx, value=add(num1=multiply(num1=argument_reporter_string_number(None), num2=$vjD), num2=multiply(num1=$vmw, num2=$vjC))
- set variable vmy, value=$vmv
- set variable vmz, value=add(num1=multiply(num1=multiply(num1=argument_reporter_string_number(None), num2="-1"), num2=$vjC), num2=multiply(num1=$vmw, num2=$vjD))

### define P %s %s %s — `a=q`
- define P %s %s %s
- set variable vj2, value="1"
- set variable vmA, value="1"
- set variable vmB, value="1"
- repeat times=divide(num1=data_lengthoflist(lt), num2="3")
  substack:
    - if condition=greater than(operand1=data_itemnumoflist(lca, item=data_itemoflist(lb{, index=$vmA)), operand2="0")
      substack:
        - set variable vmC, value="0"
        - repeat times="3"
          substack:
            - replace list item lt, index=add(num1=$vmB, num2=$vmC), item=add(num1=data_itemoflist(lt, index=add(num1=$vmB, num2=$vmC)), num2=argument_reporter_string_number(None))
            - replace list item lu, index=add(num1=$vmB, num2=$vmC), item=add(num1=data_itemoflist(lu, index=add(num1=$vmB, num2=$vmC)), num2=argument_reporter_string_number(None))
            - replace list item lv, index=add(num1=$vmB, num2=$vmC), item=add(num1=data_itemoflist(lv, index=add(num1=$vmB, num2=$vmC)), num2=argument_reporter_string_number(None))
            - change variable by vmC, value="1"
    - change variable by vmA, value="1"
    - change variable by vmB, value="3"

### define T — `a@,`
- define T
- if / else condition=equals(operand1=$vnb, operand2="1")
  substack:
    - call H
    - if condition=greater than(operand1=$vl9, operand2="0")
      substack:
        - set variable vnc, value=$vl-
        - set variable vnd, value=$vl.
        - set variable vne, value=$vl/
    - set variable v*, value=$vnf
    - set variable v), value=$vng
    - call c
    - set variable v$, value=$vnc
    - set variable v%, value=$vnd
    - set variable v(, value=$vne
    - set variable vnh, value="-1000000000"
    - set variable vni, value="1"
    - repeat times=data_lengthoflist(lt)
      substack:
        - call e %s %s %s
        - set variable vnj, value=subtract(num1=divide(num1=multiply(num1=$v#, num2=math function(None, num=$vjx)), num2="216"), num2=$vjz)
        - if condition=greater than(operand1=$vnj, operand2=$vnh)
          substack:
            - set variable vnh, value=$vnj
        - set variable vnj, value=subtract(num1=divide(num1=multiply(num1=$v#, num2=math function(None, num=$vjy)), num2="162"), num2=$vjz)
        - if condition=greater than(operand1=$vnj, operand2=$vnh)
          substack:
            - set variable vnh, value=$vnj
        - set variable vnj, value=subtract(num1="1.5", num2=$vjz)
        - if condition=greater than(operand1=$vnj, operand2=$vnh)
          substack:
            - set variable vnh, value=$vnj
        - change variable by vni, value="1"
    - set variable vnk, value=$vnh
    - if condition=less than(operand1=$vnk, operand2="1.5")
      substack:
        - set variable vnk, value="1.5"
    - if condition=greater than(operand1=$vnk, operand2="500")
      substack:
        - set variable vnk, value="500"
    - set variable vnl, value=math function(None, num=$vng)
    - set variable v$, value=subtract(num1=$vnc, num2=multiply(num1=multiply(num1=$vnk, num2=$vnl), num2=math function(None, num=$vnf)))
    - set variable v%, value=subtract(num1=$vnd, num2=multiply(num1=$vnk, num2=math function(None, num=$vng)))
    - set variable v(, value=subtract(num1=$vne, num2=multiply(num1=multiply(num1=$vnk, num2=$vnl), num2=math function(None, num=$vnf)))
  substack2:
    - set variable vnm, value="1000000000"
    - set variable vnn, value="1000000000"
    - set variable vno, value="-1000000000"
    - set variable vnp, value="-1000000000"
    - set variable vni, value="1"
    - repeat times=data_lengthoflist(lt)
      substack:
        - call e %s %s %s
        - if condition=less than(operand1=$vjx, operand2=$vnm)
          substack:
            - set variable vnm, value=$vjx
        - if condition=greater than(operand1=$vjx, operand2=$vno)
          substack:
            - set variable vno, value=$vjx
        - if condition=less than(operand1=$vjy, operand2=$vnn)
          substack:
            - set variable vnn, value=$vjy
        - if condition=greater than(operand1=$vjy, operand2=$vnp)
          substack:
            - set variable vnp, value=$vjy
        - change variable by vni, value="1"
    - set variable vnq, value=divide(num1=add(num1=$vnm, num2=$vno), num2="2")
    - set variable vnr, value=divide(num1=add(num1=$vnn, num2=$vnp), num2="2")
    - set variable vnh, value="-1000000000"
    - set variable vni, value="1"
    - repeat times=data_lengthoflist(lt)
      substack:
        - call e %s %s %s
        - set variable vnj, value=subtract(num1=divide(num1=multiply(num1=$v#, num2=math function(None, num=subtract(num1=$vjx, num2=$vnq))), num2="216"), num2=$vjz)
        - if condition=greater than(operand1=$vnj, operand2=$vnh)
          substack:
            - set variable vnh, value=$vnj
        - set variable vnj, value=subtract(num1=divide(num1=multiply(num1=$v#, num2=math function(None, num=subtract(num1=$vjy, num2=$vnr))), num2="162"), num2=$vjz)
        - if condition=greater than(operand1=$vnj, operand2=$vnh)
          substack:
            - set variable vnh, value=$vnj
        - set variable vnj, value=subtract(num1="1.5", num2=$vjz)
        - if condition=greater than(operand1=$vnj, operand2=$vnh)
          substack:
            - set variable vnh, value=$vnj
        - change variable by vni, value="1"
    - call O %s %s %s
    - change variable by v$, value=$vmx
    - change variable by v%, value=$vmy
    - change variable by v(, value=$vmz

### define S — `a@B`
- define S
- if condition=equals(operand1=$vm@, operand2="0")
  substack:
    - if / else condition=mouse down?
      substack:
        - if / else condition=equals(operand1=$vm[, operand2="0")
          substack:
            - call 1
            - if condition=equals(operand1=$vm], operand2="0")
              substack:
                - set variable vm^, value=mouse x
                - set variable vm_, value=mouse y
                - call H
                - set variable vl:, value="0"
                - if condition=greater than(operand1=$vl9, operand2="0")
                  substack:
                    - call J
                - set variable vmO, value="0"
                - set variable vm`, value="0"
                - set variable vm{, value="0"
                - if / else condition=greater than(operand1=$vl:, operand2="0")
                  substack:
                    - set variable vmO, value=$vl:
                    - set variable vmF, value=$vl-
                    - set variable vmH, value=$vl.
                    - set variable vmJ, value=$vl/
                    - if condition=equals(operand1=$vl:, operand2="1")
                      substack:
                        - call K
                        - if condition=greater than(operand1=$vl], operand2="0")
                          substack:
                            - if condition=greater than(operand1=data_itemnumoflist(lca, item=$vl]), operand2="0")
                              substack:
                                - set variable vm{, value=$vl]
                  substack2:
                    - call K
                    - if / else condition=greater than(operand1=$vl], operand2="0")
                      substack:
                        - if / else condition=greater than(operand1=data_itemnumoflist(lca, item=$vl]), operand2="0")
                          substack:
                            - set variable vm{, value=$vl]
                          substack2:
                            - call L %s
                        - call H
                        - set variable vmF, value=$vl-
                        - set variable vmH, value=$vl.
                        - set variable vmJ, value=$vl/
                        - set variable vmO, value="1"
                      substack2:
                        - delete all of list lca
                        - set variable vj2, value="1"
          substack2:
            - if condition=greater than(operand1=$vmO, operand2="0")
              substack:
                - set variable vm|, value=subtract(num1=mouse x, num2=$vm^)
                - set variable vm}, value=subtract(num1=mouse y, num2=$vm_)
                - if condition=or(operand1=not(operand=equals(operand1=$vm|, operand2="0")), operand2=not(operand=equals(operand1=$vm}, operand2="0")))
                  substack:
                    - if condition=equals(operand1=$vm`, operand2="0")
                      substack:
                        - call r
                        - set variable vm`, value="1"
                        - set variable vm{, value="0"
                    - call R %s %s
        - set variable vm^, value=mouse x
        - set variable vm_, value=mouse y
        - set variable vm[, value="1"
      substack2:
        - if condition=equals(operand1=$vm[, operand2="1")
          substack:
            - if condition=greater than(operand1=$vm{, operand2="0")
              substack:
                - call L %s
                - set variable vm{, value="0"
            - if condition=equals(operand1=$vm`, operand2="1")
              substack:
                - call m
        - if condition=greater than(operand1=$vm~, operand2="0")
          substack:
            - set variable vm~, value="0"
            - set variable vj2, value="1"
        - set variable vna, value="0"
        - set variable vmO, value="0"
        - set variable vm`, value="0"
        - set variable vm[, value="0"
        - set variable vm], value="0"

### define V — `a[P`
- define V
- set variable vns, value="0"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="2"))
  substack:
    - change variable by vnf, value="5"
    - set variable vns, value="1"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="4"))
  substack:
    - change variable by vnf, value="-5"
    - set variable vns, value="1"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="1"))
  substack:
    - change variable by vng, value="-5"
    - set variable vns, value="1"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="3"))
  substack:
    - change variable by vng, value="5"
    - set variable vns, value="1"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="5"))
  substack:
    - change variable by vng, value="5"
    - set variable vns, value="1"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="6"))
  substack:
    - change variable by vng, value="-5"
    - set variable vns, value="1"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="8"))
  substack:
    - change variable by vnf, value="5"
    - set variable vns, value="1"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="7"))
  substack:
    - change variable by vnf, value="-5"
    - set variable vns, value="1"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="9"))
  substack:
    - set variable vnk, value=multiply(num1=$vnk, num2="0.95")
    - set variable vns, value="1"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="10"))
  substack:
    - set variable vnk, value=divide(num1=$vnk, num2="0.95")
    - set variable vns, value="1"
- if condition=greater than(operand1=$vng, operand2="85")
  substack:
    - set variable vng, value="85"
- if condition=less than(operand1=$vng, operand2="-85")
  substack:
    - set variable vng, value="-85"
- if condition=less than(operand1=$vnk, operand2="1.5")
  substack:
    - set variable vnk, value="1.5"
- if condition=greater than(operand1=$vnk, operand2="500")
  substack:
    - set variable vnk, value="500"
- if condition=greater than(operand1=$vnf, operand2="180")
  substack:
    - change variable by vnf, value="-360"
- if condition=less than(operand1=$vnf, operand2="-180")
  substack:
    - change variable by vnf, value="360"
- if condition=equals(operand1=$vns, operand2="1")
  substack:
    - call H
    - if condition=greater than(operand1=$vl9, operand2="0")
      substack:
        - set variable vnc, value=$vl-
        - set variable vnd, value=$vl.
        - set variable vne, value=$vl/
- set variable v*, value=$vnf
- set variable v), value=$vng
- set variable vnl, value=math function(None, num=$vng)
- set variable v$, value=subtract(num1=$vnc, num2=multiply(num1=multiply(num1=$vnk, num2=$vnl), num2=math function(None, num=$vnf)))
- set variable v%, value=subtract(num1=$vnd, num2=multiply(num1=$vnk, num2=math function(None, num=$vng)))
- set variable v(, value=subtract(num1=$vne, num2=multiply(num1=multiply(num1=$vnk, num2=$vnl), num2=math function(None, num=$vnf)))
- call c

### define W %s %s %s %s %s %s — `a[^`
- define W %s %s %s %s %s %s
- call e %s %s %s
- set variable vnt, value=$vjx
- set variable vnu, value=$vjy
- set variable vnv, value=$vjz
- call e %s %s %s
- set variable vnw, value=$vjx
- set variable vnx, value=$vjy
- set variable vny, value=$vjz
- if condition=not(operand=and(operand1=less than(operand1=$vnv, operand2="1"), operand2=less than(operand1=$vny, operand2="1")))
  substack:
    - if condition=less than(operand1=$vnv, operand2="1")
      substack:
        - set variable vnz, value=divide(num1=subtract(num1="1", num2=$vnv), num2=subtract(num1=$vny, num2=$vnv))
        - set variable vnt, value=add(num1=$vnt, num2=multiply(num1=subtract(num1=$vnw, num2=$vnt), num2=$vnz))
        - set variable vnu, value=add(num1=$vnu, num2=multiply(num1=subtract(num1=$vnx, num2=$vnu), num2=$vnz))
        - set variable vnv, value="1"
    - if condition=less than(operand1=$vny, operand2="1")
      substack:
        - set variable vnz, value=divide(num1=subtract(num1="1", num2=$vny), num2=subtract(num1=$vnv, num2=$vny))
        - set variable vnw, value=add(num1=$vnw, num2=multiply(num1=subtract(num1=$vnt, num2=$vnw), num2=$vnz))
        - set variable vnx, value=add(num1=$vnx, num2=multiply(num1=subtract(num1=$vnu, num2=$vnx), num2=$vnz))
        - set variable vny, value="1"
    - pen setPenSizeTo size="2"
    - pen up
    - go to x/y x=multiply(num1=$v#, num2=divide(num1=$vnt, num2=$vnv)), y=multiply(num1=$v#, num2=divide(num1=$vnu, num2=$vnv))
    - pen down
    - go to x/y x=multiply(num1=$v#, num2=divide(num1=$vnw, num2=$vny)), y=multiply(num1=$v#, num2=divide(num1=$vnx, num2=$vny))
    - pen up

### define U — `a[z`
- define U
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="5"))
  substack:
    - change variable by v), value="5"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="6"))
  substack:
    - change variable by v), value="-5"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="8"))
  substack:
    - change variable by v*, value="5"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="7"))
  substack:
    - change variable by v*, value="-5"
- call c
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="1"))
  substack:
    - change variable by v$, value=multiply(num1="1", num2=$vjC)
    - change variable by v(, value=multiply(num1="1", num2=$vjD)
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="3"))
  substack:
    - change variable by v$, value=multiply(num1="-1", num2=$vjC)
    - change variable by v(, value=multiply(num1="-1", num2=$vjD)
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="2"))
  substack:
    - change variable by v$, value=multiply(num1="-1", num2=$vjD)
    - change variable by v(, value=multiply(num1="1", num2=$vjC)
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="4"))
  substack:
    - change variable by v$, value=multiply(num1="1", num2=$vjD)
    - change variable by v(, value=multiply(num1="-1", num2=$vjC)
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="9"))
  substack:
    - change variable by v%, value="1"
- if condition=or(operand1=key pressed?(key_option=sensing_keyoptions(None)), operand2=equals(operand1=$vna, operand2="10"))
  substack:
    - change variable by v%, value="-1"

### define 1 — `a]!`
- define 1
- set variable vm], value="0"
- set variable vnO, value=mouse x
- set variable vnP, value=mouse y
- call +
- if condition=equals(operand1=$vn?, operand2="1")
  substack:
    - set variable vm], value="1"
    - stop None

### define Z — `a]S`
- define Z
- call g %s %s %s
- pen setPenSizeTo size="500"
- pen up
- go to x/y x="-240", y="0"
- pen down
- go to x/y x="240", y="0"
- pen up
- pen setPenSizeTo size="1"

### define X %s %s %s %s — `a]q`
- define X %s %s %s %s
- call e %s %s %s
- if condition=greater than(operand1=$vjz, operand2="1")
  substack:
    - pen setPenSizeTo size=argument_reporter_string_number(None)
    - pen up
    - go to x/y x=multiply(num1=$v#, num2=divide(num1=$vjx, num2=$vjz)), y=multiply(num1=$v#, num2=divide(num1=$vjy, num2=$vjz))
    - pen down
    - pen up

### define Y — `a]v`
- define Y
- call H
- if condition=greater than(operand1=$vl9, operand2="0")
  substack:
    - call I
    - if / else condition=equals(operand1=$vnb, operand2="1")
      substack:
        - call g %s %s %s
      substack2:
        - if / else condition=equals(operand1=$vm3, operand2="0")
          substack:
            - call g %s %s %s
          substack2:
            - call g %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - call W %s %s %s %s %s %s
    - set variable vl=, value="1"
    - repeat times="19"
      substack:
        - set variable vnA, value=data_itemoflist(lcp, index=$vl=)
        - if / else condition=equals(operand1=$vnA, operand2="1")
          substack:
            - call g %s %s %s
            - set variable vnB, value="14"
          substack2:
            - if / else condition=equals(operand1=$vnA, operand2="2")
              substack:
                - set variable vnB, value="10"
                - if condition=equals(operand1=data_itemoflist(lcq, index=$vl=), operand2="1")
                  substack:
                    - call g %s %s %s
                - if condition=equals(operand1=data_itemoflist(lcr, index=$vl=), operand2="1")
                  substack:
                    - call g %s %s %s
                - if condition=equals(operand1=data_itemoflist(lcs, index=$vl=), operand2="1")
                  substack:
                    - call g %s %s %s
              substack2:
                - call g %s %s %s
                - set variable vnB, value="7"
        - call X %s %s %s %s
        - change variable by vl=, value="1"

### define 3 — `a^!`
- define 3
- set variable vm@, value="1"
- ask and wait question="Center? (x y z, blank = 0 0 0)"
- call B %s %s %s %s
- set variable vj(, value=$vld
- set variable vj-, value=$vle
- set variable vj/, value=$vlf
- ask and wait question="Radius? (blank = 2)"
- set variable vj), value=sensing_answer
- if / else condition=equals(operand1=$vj), operand2="")
  substack:
    - set variable vj), value="2"
  substack2:
    - set variable vj), value=add(num1=$vj), num2="0")
- if condition=less than(operand1=$vj), operand2="0.001")
  substack:
    - set variable vj), value="2"
- ask and wait question="Detail? (3-16, blank = 12)"
- set variable vj;, value=sensing_answer
- if condition=equals(operand1=$vj;, operand2="")
  substack:
    - set variable vj;, value="12"
- ask and wait question="Color? (a name like red, or R G B; blank = white)"
- call C %s
- set variable vm@, value="0"
- call r
- call y
- call m

### define 4 — `a^=`
- define 4
- if condition=equals(operand1=data_lengthoflist(lca), operand2="0")
  substack:
    - text2speech speakAndWait words="Select a shape first, then press X"
    - stop None
- call r
- call M
- call m

### define 2 — `a^S`
- define 2
- set variable vm@, value="1"
- ask and wait question="Enter your load code:"
- set variable vm@, value="0"
- call n %s
- if / else condition=equals(operand1=$vj7, operand2="1")
  substack:
    - call r
    - set variable vj$, value=subtract(num1=$vj3, num2="1")
    - call o
    - call p
    - call m
    - text2speech speakAndWait words="Done"
  substack2:
    - text2speech speakAndWait words="Invalid load code"

### define 5 — `a^^`
- define 5
- if condition=equals(operand1=data_lengthoflist(lt), operand2="0")
  substack:
    - text2speech speakAndWait words="Nothing to fit yet"
    - stop None
- call T

### define 6 — `a^{`
- define 6
- if / else condition=equals(operand1=$vnb, operand2="1")
  substack:
    - set variable vnb, value="0"
    - set variable vj2, value="1"
  substack2:
    - if condition=equals(operand1=data_lengthoflist(lca), operand2="0")
      substack:
        - text2speech speakAndWait words="Select a shape first, then press B"
        - stop None
    - call H
    - if condition=equals(operand1=$vl9, operand2="0")
      substack:
        - text2speech speakAndWait words="Select a shape first, then press B"
        - stop None
    - set variable vnc, value=$vl-
    - set variable vnd, value=$vl.
    - set variable vne, value=$vl/
    - set variable vn), value=subtract(num1=$vnc, num2=$v$)
    - set variable vn*, value=subtract(num1=$vnd, num2=$v%)
    - set variable vn+, value=subtract(num1=$vne, num2=$v()
    - set variable vn,, value=math function(None, num=add(num1=add(num1=multiply(num1=$vn), num2=$vn)), num2=multiply(num1=$vn*, num2=$vn*)), num2=multiply(num1=$vn+, num2=$vn+)))
    - if / else condition=less than(operand1=$vn,, operand2="0.001")
      substack:
        - set variable vnf, value="0"
        - set variable vng, value="0"
      substack2:
        - set variable vn-, value=divide(num1=$vn*, num2=$vn,)
        - if condition=greater than(operand1=$vn-, operand2="1")
          substack:
            - set variable vn-, value="1"
        - if condition=less than(operand1=$vn-, operand2="-1")
          substack:
            - set variable vn-, value="-1"
        - set variable vng, value=math function(None, num=$vn-)
        - if / else condition=equals(operand1=$vn+, operand2="0")
          substack:
            - if / else condition=greater than(operand1=$vn), operand2="0")
              substack:
                - set variable vnf, value="90"
              substack2:
                - if / else condition=less than(operand1=$vn), operand2="0")
                  substack:
                    - set variable vnf, value="-90"
                  substack2:
                    - set variable vnf, value="0"
          substack2:
            - set variable vnf, value=math function(None, num=divide(num1=$vn), num2=$vn+))
            - if condition=less than(operand1=$vn+, operand2="0")
              substack:
                - if / else condition=less than(operand1=$vn), operand2="0")
                  substack:
                    - change variable by vnf, value="-180"
                  substack2:
                    - change variable by vnf, value="180"
    - set variable vnk, value=$vn,
    - if condition=less than(operand1=$vnk, operand2="1.5")
      substack:
        - set variable vnk, value="1.5"
    - set variable vnb, value="1"
    - set variable vj2, value="1"

### define * — `a_!`
- define *
- set variable vn|, value=looks_costumenumbername(None)
- set variable vn}, value=looks_size
- pen up
- set size size="100"
- go to x/y x="0", y="0"
- switch costume costume=join text(string1="#d3-bar", string2=$vm3)
- stamp
- pen setPenColorToColor color=add(num1=add(num1=multiply(num1=$vn], num2="65536"), num2=multiply(num1=$vn^, num2="256")), num2=$vn_)
- pen setPenSizeTo size="10"
- go to x/y x="-116", y="121"
- pen down
- go to x/y x="-109", y="121"
- pen up
- if / else condition=equals(operand1=$vn;, operand2="shapes")
  substack:
    - go to x/y x="0", y="0"
    - switch costume costume=looks_costume(None)
    - stamp
  substack2:
    - if condition=equals(operand1=$vn;, operand2="colors")
      substack:
        - go to x/y x="0", y="0"
        - switch costume costume=looks_costume(None)
        - stamp
        - set variable vn~, value="1"
        - repeat times="24"
          substack:
            - set variable voa, value=multiply(num1=subtract(num1=$vn~, num2="1"), num2="3")
            - pen setPenColorToColor color=add(num1=add(num1=multiply(num1=data_itemoflist(lcu, index=add(num1=$voa, num2="1")), num2="65536"), num2=multiply(num1=data_itemoflist(lcu, index=add(num1=$voa, num2="2")), num2="256")), num2=data_itemoflist(lcu, index=add(num1=$voa, num2="3")))
            - pen setPenSizeTo size="17"
            - set variable vob, value=add(num1="-115", num2=multiply(num1=operator_mod(num1=subtract(num1=$vn~, num2="1"), num2="6"), num2="22"))
            - set variable voc, value=subtract(num1="96", num2=multiply(num1=math function(None, num=divide(num1=subtract(num1=$vn~, num2="1"), num2="6")), num2="22"))
            - go to x/y x=subtract(num1=$vob, num2="0.5"), y=$voc
            - pen down
            - go to x/y x=add(num1=$vob, num2="0.5"), y=$voc
            - pen up
            - change variable by vn~, value="1"
- switch costume costume=looks_costume(None)
- set size size=$vn}

### define ( — `a_K`
- define (
- set variable vnG, value=subtract(num1="1", num2=$vnG)
- set variable vj2, value="1"

### define ) — `a_L`
- define )
- set variable vm@, value="1"
- ask and wait question="Background color? (a name like Navy Blue or Brown, or R G B like 20 30 60)"
- set variable vm@, value="0"
- call A %s
- set variable vn., value="0"
- if condition=greater than(operand1=data_itemnumoflist(lct, item=sensing_answer), operand2="0")
  substack:
    - set variable vn., value="1"
- if condition=greater than(operand1=data_lengthoflist(lcw), operand2="2")
  substack:
    - set variable vn., value="1"
- if condition=equals(operand1=data_lengthoflist(lcw), operand2="1")
  substack:
    - if condition=equals(operand1=add(num1=data_itemoflist(lcw, index="1"), num2="0"), operand2=data_itemoflist(lcw, index="1"))
      substack:
        - set variable vn., value="1"
- if / else condition=equals(operand1=$vn., operand2="1")
  substack:
    - call C %s
    - set variable vjT, value=$v+
    - if condition=greater than(operand1=$vjT, operand2="255")
      substack:
        - set variable vjT, value="255"
    - if condition=less than(operand1=$vjT, operand2="0")
      substack:
        - set variable vjT, value="0"
    - set variable vjU, value=$v,
    - if condition=greater than(operand1=$vjU, operand2="255")
      substack:
        - set variable vjU, value="255"
    - if condition=less than(operand1=$vjU, operand2="0")
      substack:
        - set variable vjU, value="0"
    - set variable vjV, value=$v-
    - if condition=greater than(operand1=$vjV, operand2="255")
      substack:
        - set variable vjV, value="255"
    - if condition=less than(operand1=$vjV, operand2="0")
      substack:
        - set variable vjV, value="0"
    - set variable vj2, value="1"
  substack2:
    - text2speech speakAndWait words="Try a color name like Navy Blue, or three numbers like 20 30 60"

### define 7 — `a_k`
- define 7
- if / else condition=equals(operand1=$vjS, operand2="1")
  substack:
    - hide list lx
    - set variable vjS, value="0"
  substack2:
    - show list lx
    - set variable vjS, value="1"

### define 8 — `a_n`
- define 8
- call s

### define 9 — `a_o`
- define 9
- call t

### define ! — `a_p`
- define !
- set variable vm3, value="0"
- set variable vj2, value="1"

### define # — `a_r`
- define #
- set variable vm3, value="1"
- set variable vj2, value="1"

### define $ — `a_t`
- define $
- set variable vm@, value="1"
- ask and wait question="Center camera or Clear (cc or c)"
- set variable vm@, value="0"
- if / else condition=equals(operand1=sensing_answer, operand2=if / else(condition=equals(operand1=$vmQ, operand2="1")))
  substack:
    - set variable v#, value="240"
    - set variable v$, value="0"
    - set variable v%, value="0"
    - set variable v(, value="-10"
    - set variable v), value="0"
    - set variable v*, value="0"
    - if condition=equals(operand1=$vnb, operand2="1")
      substack:
        - set variable vnf, value="0"
        - set variable vng, value="0"
        - set variable vnk, value="10"
  substack2:
    - if / else condition=equals(operand1=sensing_answer, operand2="c")
      substack:
        - call r
        - call k
        - delete all of list lca
        - call m
      substack2:
        - text2speech speakAndWait words="Error!!!"

### define + — `a`h`
- define +
- set variable vn?, value="0"
- set variable vod, value=$vnO
- set variable voe, value=$vnP
- if condition=equals(operand1=$vn;, operand2="shapes")
  substack:
    - set variable vn?, value="1"
    - set variable vn;, value=""
    - set variable vj2, value="1"
    - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vod, operand2="-184"), operand2=less than(operand1=$vod, operand2="-14")), operand2=greater than(operand1=$voe, operand2="-32")), operand2=less than(operand1=$voe, operand2="110"))
      substack:
        - set variable vof, value=math function(None, num=divide(num1=add(num1=$vod, num2="182"), num2="42"))
        - set variable vog, value=math function(None, num=divide(num1=subtract(num1="110", num2=$voe), num2="46"))
        - set variable voh, value=add(num1=add(num1=multiply(num1=$vog, num2="4"), num2=$vof), num2="1")
        - if condition=and(operand1=and(operand1=and(operand1=not(operand=less than(operand1=$vof, operand2="0")), operand2=less than(operand1=$vof, operand2="4")), operand2=not(operand=less than(operand1=$voh, operand2="1"))), operand2=not(operand=greater than(operand1=$voh, operand2="12")))
          substack:
            - set variable vn@, value="shape"
            - set variable vn[, value=data_itemoflist(lcR, index=$voh)
            - broadcast broadcast_input=broadcast("d3 act")
    - stop None
- if condition=equals(operand1=$vn;, operand2="colors")
  substack:
    - set variable vn?, value="1"
    - set variable vn;, value=""
    - set variable vj2, value="1"
    - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vod, operand2="-128"), operand2=less than(operand1=$vod, operand2="16")), operand2=greater than(operand1=$voe, operand2="-8")), operand2=less than(operand1=$voe, operand2="110"))
      substack:
        - if / else condition=less than(operand1=$voe, operand2="20")
          substack:
            - set variable vn@, value="customcolor"
            - broadcast broadcast_input=broadcast("d3 act")
          substack2:
            - set variable vof, value=math function(None, num=divide(num1=add(num1=$vod, num2="126"), num2="22"))
            - set variable vog, value=math function(None, num=divide(num1=subtract(num1="107", num2=$voe), num2="22"))
            - if condition=and(operand1=and(operand1=and(operand1=not(operand=less than(operand1=$vof, operand2="0")), operand2=less than(operand1=$vof, operand2="6")), operand2=not(operand=less than(operand1=$vog, operand2="0"))), operand2=less than(operand1=$vog, operand2="4"))
              substack:
                - set variable vn@, value="swatch"
                - set variable vn[, value=add(num1=add(num1=multiply(num1=$vog, num2="6"), num2=$vof), num2="1")
                - broadcast broadcast_input=broadcast("d3 act")
    - stop None
- if condition=or(operand1=or(operand1=less than(operand1=$vod, operand2="-188"), operand2=and(operand1=greater than(operand1=$voe, operand2="136"), operand2=less than(operand1=$vod, operand2="-105"))), operand2=and(operand1=less than(operand1=$voe, operand2="-150"), operand2=less than(operand1=$vod, operand2="20")))
  substack:
    - set variable vn?, value="1"
    - stop None
- if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$voe, operand2="80"), operand2=less than(operand1=$voe, operand2="136")), operand2=greater than(operand1=$vod, operand2="-184")), operand2=less than(operand1=$vod, operand2="186"))
  substack:
    - set variable vn?, value="1"
    - if / else condition=greater than(operand1=$voe, operand2="108")
      substack:
        - set variable voi, value="1"
        - repeat times=subtract(num1=add(num1=data_lengthoflist(lcM), num2="1"), num2="1")
          substack:
            - if condition=less than(operand1=math function(None, num=subtract(num1=$vod, num2=data_itemoflist(lcN, index=$voi))), operand2=data_itemoflist(lcO, index=$voi))
              substack:
                - if / else condition=equals(operand1=data_itemoflist(lcM, index=$voi), operand2="add")
                  substack:
                    - set variable vn;, value="shapes"
                    - set variable vj2, value="1"
                  substack2:
                    - if / else condition=equals(operand1=data_itemoflist(lcM, index=$voi), operand2="color")
                      substack:
                        - set variable vn;, value="colors"
                        - set variable vj2, value="1"
                      substack2:
                        - set variable vn@, value=data_itemoflist(lcM, index=$voi)
                        - broadcast broadcast_input=broadcast("d3 act")
            - change variable by voi, value="1"
      substack2:
        - set variable voi, value="1"
        - repeat times=subtract(num1=add(num1=data_lengthoflist(lcP), num2="1"), num2="1")
          substack:
            - if condition=less than(operand1=math function(None, num=subtract(num1=$vod, num2=data_itemoflist(lcQ, index=$voi))), operand2="11")
              substack:
                - set variable vn@, value=data_itemoflist(lcP, index=$voi)
                - broadcast broadcast_input=broadcast("d3 act")
            - change variable by voi, value="1"

### define ; %s %s %s %s %s %s — `a{%`
- define ; %s %s %s %s %s %s
- set variable vpx, value=argument_reporter_string_number(None)
- set variable vop, value=divide(num1=multiply(num1="360", num2=argument_reporter_string_number(None)), num2=argument_reporter_string_number(None))
- set variable voq, value=divide(num1=multiply(num1="360", num2=argument_reporter_string_number(None)), num2=argument_reporter_string_number(None))
- set variable vor, value=add(num1=$vok, num2=multiply(num1=add(num1=argument_reporter_string_number(None), num2=multiply(num1=$vpx, num2=math function(None, num=$voq))), num2=math function(None, num=$vop)))
- set variable vos, value=add(num1=$vol, num2=multiply(num1=$vpx, num2=math function(None, num=$voq)))
- set variable vot, value=add(num1=$vom, num2=multiply(num1=add(num1=argument_reporter_string_number(None), num2=multiply(num1=$vpx, num2=math function(None, num=$voq))), num2=math function(None, num=$vop)))

### define = %s %s %s %s — `a{;`
- define = %s %s %s %s
- set variable vpy, value=argument_reporter_string_number(None)
- set variable vpz, value=argument_reporter_string_number(None)
- set variable vpA, value=argument_reporter_string_number(None)
- set variable vpB, value=argument_reporter_string_number(None)
- call u %s %s
- set variable vou, value="0"
- repeat times=$vpy
  substack:
    - set variable vov, value="0"
    - repeat times=$vpz
      substack:
        - call ; %s %s %s %s %s %s
        - set variable vow, value=$vor
        - set variable vox, value=$vos
        - set variable voy, value=$vot
        - call ; %s %s %s %s %s %s
        - set variable voz, value=$vor
        - set variable voA, value=$vos
        - set variable voB, value=$vot
        - call ; %s %s %s %s %s %s
        - set variable voC, value=$vor
        - set variable voD, value=$vos
        - set variable voE, value=$vot
        - call ; %s %s %s %s %s %s
        - call j %s %s %s %s %s %s %s %s %s %s %s %s
        - call j %s %s %s %s %s %s %s %s %s %s %s %s
        - change variable by vov, value="1"
    - change variable by vou, value="1"
- call v %s

### define . %s %s %s — `a{C`
- define . %s %s %s
- set variable vpv, value=argument_reporter_string_number(None)
- delete all of list lcb
- delete all of list lcc
- delete all of list lcd
- set variable von, value="0"
- repeat times=$vpv
  substack:
    - set variable voo, value=add(num1=divide(num1=multiply(num1="360", num2=$von), num2=$vpv), num2=divide(num1="180", num2=$vpv))
    - add to list lcb, item=add(num1=$vok, num2=multiply(num1=argument_reporter_string_number(None), num2=math function(None, num=$voo)))
    - add to list lcc, item=argument_reporter_string_number(None)
    - add to list lcd, item=add(num1=$vom, num2=multiply(num1=argument_reporter_string_number(None), num2=math function(None, num=$voo)))
    - change variable by von, value="1"
- set variable vkf, value=$vpv

### define / %s %s %s %s %s %s — `a{K`
- define / %s %s %s %s %s %s
- set variable vkd, value=argument_reporter_string_number(None)
- set variable vkk, value=argument_reporter_string_number(None)
- set variable vkc, value=argument_reporter_string_number(None)
- set variable vkh, value=argument_reporter_string_number(None)
- set variable vki, value=argument_reporter_string_number(None)
- set variable vkj, value=argument_reporter_string_number(None)
- call z

### define : %s — `a{L`
- define : %s
- set variable vpw, value=argument_reporter_string_number(None)
- call ,
- call -
- if / else condition=equals(operand1=$vpw, operand2="cube")
  substack:
    - call . %s %s %s
    - call / %s %s %s %s %s %s
  substack2:
    - if / else condition=equals(operand1=$vpw, operand2="pyramid")
      substack:
        - call . %s %s %s
        - call / %s %s %s %s %s %s
      substack2:
        - if / else condition=equals(operand1=$vpw, operand2="cylinder")
          substack:
            - call . %s %s %s
            - call / %s %s %s %s %s %s
          substack2:
            - if / else condition=equals(operand1=$vpw, operand2="tube")
              substack:
                - call . %s %s %s
                - call / %s %s %s %s %s %s
              substack2:
                - if / else condition=equals(operand1=$vpw, operand2="cone")
                  substack:
                    - call . %s %s %s
                    - call / %s %s %s %s %s %s
                  substack2:
                    - if / else condition=equals(operand1=$vpw, operand2="prism")
                      substack:
                        - call . %s %s %s
                        - call / %s %s %s %s %s %s
                      substack2:
                        - if / else condition=equals(operand1=$vpw, operand2="plane")
                          substack:
                            - call . %s %s %s
                            - call / %s %s %s %s %s %s
                          substack2:
                            - if / else condition=equals(operand1=$vpw, operand2="wedge")
                              substack:
                                - delete all of list lcb
                                - delete all of list lcc
                                - delete all of list lcd
                                - add to list lcb, item=subtract(num1=$vok, num2="1")
                                - add to list lcc, item=subtract(num1=$vol, num2="1")
                                - add to list lcd, item=subtract(num1=$vom, num2="1")
                                - add to list lcb, item=add(num1=$vok, num2="1")
                                - add to list lcc, item=subtract(num1=$vol, num2="1")
                                - add to list lcd, item=subtract(num1=$vom, num2="1")
                                - add to list lcb, item=subtract(num1=$vok, num2="1")
                                - add to list lcc, item=add(num1=$vol, num2="1")
                                - add to list lcd, item=subtract(num1=$vom, num2="1")
                                - set variable vkf, value="3"
                                - call / %s %s %s %s %s %s
                              substack2:
                                - if / else condition=equals(operand1=$vpw, operand2="sphere")
                                  substack:
                                    - set variable vj(, value=$vok
                                    - set variable vj-, value=$vol
                                    - set variable vj/, value=$vom
                                    - set variable vj), value="1.2"
                                    - set variable vj;, value="12"
                                    - call y
                                  substack2:
                                    - if / else condition=equals(operand1=$vpw, operand2="torus")
                                      substack:
                                        - call = %s %s %s %s
                                      substack2:
                                        - if condition=equals(operand1=$vpw, operand2="gem")
                                          substack:
                                            - call . %s %s %s
                                            - call / %s %s %s %s %s %s
                                            - call . %s %s %s
                                            - call / %s %s %s %s %s %s

### define , — `a{t`
- define ,
- set variable vok, value="0"
- set variable vol, value="0"
- set variable vom, value="0"
- if condition=equals(operand1=$vnb, operand2="1")
  substack:
    - set variable vok, value=$vnc
    - set variable vol, value=$vnd
    - set variable vom, value=$vne

### define - — `a{z`
- define -
- set variable v+, value=$vn]
- set variable v,, value=$vn^
- set variable v-, value=$vn_

### define _ — `a|=`
- define _
- if condition=equals(operand1=data_lengthoflist(lcE), operand2="0")
  substack:
    - stop None
- call r
- change variable by vn`, value="1"
- delete all of list lcH
- delete all of list lcI
- set variable voO, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lcE), num2="1"), num2="1")
  substack:
    - if condition=not(operand=data_listcontainsitem(lcH, item=data_itemoflist(lcF, index=$voO)))
      substack:
        - add to list lcH, item=data_itemoflist(lcF, index=$voO)
        - add to list lcI, item=$vj3
        - change variable by vj3, value="1"
    - change variable by voO, value="1"
- delete all of list lcL
- set variable voP, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lcz), num2="1"), num2="1")
  substack:
    - set variable vpT, value=data_itemoflist(lcz, index=$voP)
    - set variable vpU, value=$vn{
    - if condition=greater than(operand1=$vpT, operand2=$vpU)
      substack:
        - set variable vpU, value=$vpT
    - set variable vn{, value=$vpU
    - change variable by voP, value="1"
- set variable voP, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lcH), num2="1"), num2="1")
  substack:
    - set variable voR, value=data_itemoflist(lcK, index=data_itemnumoflist(lcJ, item=data_itemoflist(lcH, index=$voP)))
    - if condition=greater than(operand1=$voR, operand2="0")
      substack:
        - set variable voU, value=data_itemnumoflist(lcL, item=$voR)
        - if condition=equals(operand1=$voU, operand2="0")
          substack:
            - add to list lcL, item=$voR
            - change variable by vn{, value="1"
            - add to list lcL, item=$vn{
            - set variable voU, value=subtract(num1=data_lengthoflist(lcL), num2="1")
        - call @ %s %s
    - change variable by voP, value="1"
- set variable voQ, value=$vn`
- set variable voO, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lcE), num2="1"), num2="1")
  substack:
    - set variable vjZ, value=data_itemoflist(lcE, index=$voO)
    - set variable vj0, value=data_itemoflist(lcI, index=data_itemnumoflist(lcH, item=data_itemoflist(lcF, index=$voO)))
    - set variable voS, value=data_itemoflist(lcG, index=$voO)
    - if condition=and(operand1=greater than(operand1=$voS, operand2="0"), operand2=data_listcontainsitem(lcH, item=$voS))
      substack:
        - set variable voS, value=data_itemoflist(lcI, index=data_itemnumoflist(lcH, item=$voS))
    - set variable vj1, value=$voS
    - set variable voT, value=subtract(num1=multiply(num1=$voO, num2="3"), num2="2")
    - call j %s %s %s %s %s %s %s %s %s %s %s %s
    - change variable by voO, value="1"
- delete all of list lca
- set variable voP, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lcI), num2="1"), num2="1")
  substack:
    - add to list lca, item=data_itemoflist(lcI, index=$voP)
    - change variable by voP, value="1"
- set variable vj2, value="1"
- call m

### define ] — `a|J`
- define ]
- set variable voK, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lca), num2="1"), num2="1")
  substack:
    - call ? %s
    - set variable vpR, value=$vpt
    - if condition=greater than(operand1=$vpR, operand2="0")
      substack:
        - call @ %s %s
    - change variable by voK, value="1"
- set variable vj2, value="1"

### define ^ — `a|P`
- define ^
- if condition=equals(operand1=data_lengthoflist(lca), operand2="0")
  substack:
    - stop None
- delete all of list lcA
- delete all of list lcB
- delete all of list lcC
- delete all of list lcD
- delete all of list lcE
- delete all of list lcF
- delete all of list lcG
- delete all of list lcJ
- delete all of list lcK
- set variable voL, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lb{), num2="1"), num2="1")
  substack:
    - if condition=data_listcontainsitem(lca, item=data_itemoflist(lb{, index=$voL))
      substack:
        - set variable voN, value=subtract(num1=multiply(num1=$voL, num2="3"), num2="2")
        - repeat times=subtract(num1=add(num1=multiply(num1=$voL, num2="3"), num2="1"), num2=subtract(num1=multiply(num1=$voL, num2="3"), num2="2"))
          substack:
            - add to list lcA, item=data_itemoflist(lt, index=$voN)
            - add to list lcB, item=data_itemoflist(lu, index=$voN)
            - add to list lcC, item=data_itemoflist(lv, index=$voN)
            - add to list lcD, item=data_itemoflist(lb_, index=$voN)
            - change variable by voN, value="1"
        - add to list lcE, item=data_itemoflist(lb`, index=$voL)
        - add to list lcF, item=data_itemoflist(lb{, index=$voL)
        - add to list lcG, item=data_itemoflist(lb|, index=$voL)
    - change variable by voL, value="1"
- set variable voM, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lca), num2="1"), num2="1")
  substack:
    - add to list lcJ, item=data_itemoflist(lca, index=$voM)
    - call ? %s
    - set variable vpS, value=$vpt
    - add to list lcK, item=$vpS
    - change variable by voM, value="1"
- set variable vn`, value="0"

### define ? %s — `a|d`
- define ? %s
- set variable vpC, value=argument_reporter_string_number(None)
- if condition=and(operand1=not(operand=less than(operand1=$vpC, operand2="1")), operand2=not(operand=greater than(operand1=$vpC, operand2=data_lengthoflist(lcz))))
  substack:
    - set variable vpt, value=data_itemoflist(lcz, index=$vpC)
    - stop None
- set variable vpt, value="0"
- stop None

### define @ %s %s — `a|j`
- define @ %s %s
- repeat until condition=not(operand=less than(operand1=data_lengthoflist(lcz), operand2=argument_reporter_string_number(None)))
  substack:
    - add to list lcz, item="0"
- replace list item lcz, index=argument_reporter_string_number(None), item=argument_reporter_string_number(None)

### define [ — `a|x`
- define [
- if condition=less than(operand1=data_lengthoflist(lca), operand2="2")
  substack:
    - stop None
- set variable vn{, value="0"
- set variable voJ, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lcz), num2="1"), num2="1")
  substack:
    - set variable vpP, value=data_itemoflist(lcz, index=$voJ)
    - set variable vpQ, value=$vn{
    - if condition=greater than(operand1=$vpP, operand2=$vpQ)
      substack:
        - set variable vpQ, value=$vpP
    - set variable vn{, value=$vpQ
    - change variable by voJ, value="1"
- change variable by vn{, value="1"
- set variable voJ, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lca), num2="1"), num2="1")
  substack:
    - call @ %s %s
    - change variable by voJ, value="1"
- set variable vj2, value="1"

### define ` %s — `a}U`
- define ` %s
- if condition=equals(operand1=data_lengthoflist(lca), operand2="0")
  substack:
    - stop None
- call r
- call H
- set variable voV, value=$vl-
- set variable voW, value=$vl.
- set variable voX, value=$vl/
- set variable voY, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lb{), num2="1"), num2="1")
  substack:
    - if condition=data_listcontainsitem(lca, item=data_itemoflist(lb{, index=$voY))
      substack:
        - set variable voZ, value=subtract(num1=multiply(num1=$voY, num2="3"), num2="2")
        - set variable vo0, value=$voZ
        - repeat times=subtract(num1=add(num1=$voZ, num2="3"), num2=$voZ)
          substack:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="x")
              substack:
                - replace list item lt, index=$vo0, item=subtract(num1=multiply(num1="2", num2=$voV), num2=data_itemoflist(lt, index=$vo0))
              substack2:
                - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="y")
                  substack:
                    - replace list item lu, index=$vo0, item=subtract(num1=multiply(num1="2", num2=$voW), num2=data_itemoflist(lu, index=$vo0))
                  substack2:
                    - replace list item lv, index=$vo0, item=subtract(num1=multiply(num1="2", num2=$voX), num2=data_itemoflist(lv, index=$vo0))
            - change variable by vo0, value="1"
        - set variable vo1, value=data_itemoflist(lt, index=add(num1=$voZ, num2="1"))
        - replace list item lt, index=add(num1=$voZ, num2="1"), item=data_itemoflist(lt, index=add(num1=$voZ, num2="2"))
        - replace list item lt, index=add(num1=$voZ, num2="2"), item=$vo1
        - set variable vo1, value=data_itemoflist(lu, index=add(num1=$voZ, num2="1"))
        - replace list item lu, index=add(num1=$voZ, num2="1"), item=data_itemoflist(lu, index=add(num1=$voZ, num2="2"))
        - replace list item lu, index=add(num1=$voZ, num2="2"), item=$vo1
        - set variable vo1, value=data_itemoflist(lv, index=add(num1=$voZ, num2="1"))
        - replace list item lv, index=add(num1=$voZ, num2="1"), item=data_itemoflist(lv, index=add(num1=$voZ, num2="2"))
        - replace list item lv, index=add(num1=$voZ, num2="2"), item=$vo1
    - change variable by voY, value="1"
- set variable vj2, value="1"
- call m

### define { — `a}|`
- define {
- if condition=equals(operand1=data_lengthoflist(lca), operand2="0")
  substack:
    - stop None
- call r
- set variable vo2, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lb{), num2="1"), num2="1")
  substack:
    - if condition=data_listcontainsitem(lca, item=data_itemoflist(lb{, index=$vo2))
      substack:
        - replace list item lb_, index=subtract(num1=multiply(num1=$vo2, num2="3"), num2="2"), item=$vn]
        - replace list item lb_, index=subtract(num1=multiply(num1=$vo2, num2="3"), num2="1"), item=$vn^
        - replace list item lb_, index=multiply(num1=$vo2, num2="3"), item=$vn_
    - change variable by vo2, value="1"
- set variable vj2, value="1"
- call m

### define } %s %s — `a~A`
- define } %s %s
- set variable vpW, value=add(num1="1", num2=divide(num1=add(num1=argument_reporter_string_number(None), num2=argument_reporter_string_number(None)), num2="150"))
- set variable vpX, value="1.5"
- if condition=less than(operand1=$vpW, operand2=$vpX)
  substack:
    - set variable vpX, value=$vpW
- set variable vpV, value=$vpX
- set variable vpY, value="0.5"
- if condition=greater than(operand1=$vpV, operand2=$vpY)
  substack:
    - set variable vpY, value=$vpV
- set variable vo4, value=$vpY
- set variable vo5, value=$vl-
- set variable vo6, value=$vl.
- set variable vo7, value=$vl/
- set variable vj2, value="1"
- set variable vo8, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lb{), num2="1"), num2="1")
  substack:
    - if condition=data_listcontainsitem(lca, item=data_itemoflist(lb{, index=$vo8))
      substack:
        - set variable vo9, value=subtract(num1=multiply(num1=$vo8, num2="3"), num2="2")
        - repeat times=subtract(num1=add(num1=multiply(num1=$vo8, num2="3"), num2="1"), num2=subtract(num1=multiply(num1=$vo8, num2="3"), num2="2"))
          substack:
            - replace list item lt, index=$vo9, item=add(num1=$vo5, num2=multiply(num1=subtract(num1=data_itemoflist(lt, index=$vo9), num2=$vo5), num2=$vo4))
            - replace list item lu, index=$vo9, item=add(num1=$vo6, num2=multiply(num1=subtract(num1=data_itemoflist(lu, index=$vo9), num2=$vo6), num2=$vo4))
            - replace list item lv, index=$vo9, item=add(num1=$vo7, num2=multiply(num1=subtract(num1=data_itemoflist(lv, index=$vo9), num2=$vo7), num2=$vo4))
            - change variable by vo9, value="1"
    - change variable by vo8, value="1"

### define | — `a~i`
- define |
- delete all of list lca
- set variable vo3, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lb{), num2="1"), num2="1")
  substack:
    - if condition=not(operand=data_listcontainsitem(lca, item=data_itemoflist(lb{, index=$vo3)))
      substack:
        - add to list lca, item=data_itemoflist(lb{, index=$vo3)
    - change variable by vo3, value="1"
- set variable vj2, value="1"

### define bc — `bb%`
- define bc
- set variable vpq, value=multiply(num1=$vpq, num2=$vpp)
- change variable by vpr, value="1"
- if condition=or(operand1=not(operand=less than(operand1=multiply(num1=$vpq, num2="2"), operand2=add(num1=$vpl, num2="0.5"))), operand2=not(operand=less than(operand1=$vpr, operand2="10")))
  substack:
    - set variable vpk, value="1"
    - set variable vpq, value=divide(num1=add(num1=$vpl, num2="0.5"), num2="2")
- set variable vp8, value=subtract(num1=$vpq, num2="0.5")
- set variable vp9, value="0"
- if condition=greater than(operand1=$vp8, operand2=$vp9)
  substack:
    - set variable vp9, value=$vp8
- set variable vps, value=subtract(num1="1", num2=divide(num1=$vp9, num2=$vpl))

### define ba %s %s — `bbA`
- define ba %s %s
- set variable vpu, value=math function(None, num=add(num1=multiply(num1=argument_reporter_string_number(None), num2=argument_reporter_string_number(None)), num2=multiply(num1=argument_reporter_string_number(None), num2=argument_reporter_string_number(None))))
- stop None

### define bb %s %s %s %s %s %s — `bbC`
- define bb %s %s %s %s %s %s
- set variable vpG, value=argument_reporter_string_number(None)
- set variable vpH, value=argument_reporter_string_number(None)
- set variable vpI, value=argument_reporter_string_number(None)
- set variable vpJ, value=argument_reporter_string_number(None)
- set variable vpK, value=argument_reporter_string_number(None)
- set variable vpL, value=argument_reporter_string_number(None)
- call ba %s %s
- set variable vp1, value=$vpu
- set variable voo, value=$vp1
- call ba %s %s
- set variable vp1, value=$vpu
- set variable vph, value=$vp1
- call ba %s %s
- set variable vp1, value=$vpu
- set variable vpi, value=$vp1
- set variable vpj, value=add(num1=add(num1=$voo, num2=$vph), num2=$vpi)
- set variable vpk, value="1"
- if condition=less than(operand1=$vpj, operand2="0.05")
  substack:
    - stop None
- set variable vp1, value=divide(num1=math function(None, num=subtract(num1=multiply(num1=subtract(num1=$vpG, num2=$vpK), num2=subtract(num1=$vpJ, num2=$vpL)), num2=multiply(num1=subtract(num1=$vpI, num2=$vpL), num2=subtract(num1=$vpH, num2=$vpK)))), num2=$vpj)
- set variable vp2, value="0.02"
- if condition=greater than(operand1=$vp1, operand2=$vp2)
  substack:
    - set variable vp2, value=$vp1
- set variable vpl, value=$vp2
- set variable vpm, value=divide(num1=add(num1=add(num1=multiply(num1=$voo, num2=$vpK), num2=multiply(num1=$vph, num2=$vpG)), num2=multiply(num1=$vpi, num2=$vpH)), num2=$vpj)
- set variable vpn, value=divide(num1=add(num1=add(num1=multiply(num1=$voo, num2=$vpL), num2=multiply(num1=$vph, num2=$vpI)), num2=multiply(num1=$vpi, num2=$vpJ)), num2=$vpj)
- call ba %s %s
- set variable vp3, value=$vpu
- set variable vp2, value=$vp3
- call ba %s %s
- set variable vp5, value=$vpu
- set variable vp4, value=$vp5
- if condition=greater than(operand1=$vp2, operand2=$vp4)
  substack:
    - set variable vp4, value=$vp2
- set variable vp1, value=$vp4
- call ba %s %s
- set variable vp7, value=$vpu
- set variable vp6, value=$vp7
- if condition=greater than(operand1=$vp1, operand2=$vp6)
  substack:
    - set variable vp6, value=$vp1
- set variable vpo, value=divide(num1=$vpl, num2=$vp6)
- set variable vpp, value="3"
- if condition=less than(operand1=$vpo, operand2="0.5")
  substack:
    - set variable vp1, value=divide(num1=multiply(num1="0.95", num2=add(num1="1", num2=$vpo)), num2=subtract(num1="1", num2=$vpo))
    - set variable vp2, value="1.08"
    - if condition=greater than(operand1=$vp1, operand2=$vp2)
      substack:
        - set variable vp2, value=$vp1
    - set variable vpp, value=$vp2
- set variable vpq, value=divide(num1="0.6", num2=$vpp)
- set variable vpr, value="0"
- set variable vpk, value="0"

### define ~ %s %s %s — `bbx`
- define ~ %s %s %s
- set variable vpD, value=argument_reporter_string_number(None)
- set variable vpE, value=argument_reporter_string_number(None)
- set variable vpF, value=argument_reporter_string_number(None)
- set variable vpd, value=math function(None, num=add(num1=add(num1=multiply(num1=$vpD, num2=$vpD), num2=multiply(num1=$vpE, num2=$vpE)), num2=multiply(num1=$vpF, num2=$vpF)))
- if condition=equals(operand1=$vpd, operand2="0")
  substack:
    - set variable vpd, value="1"
- set variable vpe, value=divide(num1=$vpD, num2=$vpd)
- set variable vpf, value=divide(num1=$vpE, num2=$vpd)
- set variable vpg, value=divide(num1=$vpF, num2=$vpd)

### when I receive m0 — `c)A`
- when I receive m0
- set variable vj2, value="1"

### when I receive mU — `c)s`
- when I receive mU
- delete all of list lcz
- set variable vn;, value=""
- set variable vjS, value="0"
- hide list lx

### when I receive m6 — `c)u`
- when I receive m6
- call q %s
- delete all of list lb}
- delete all of list lb~
- delete all of list lca
- delete all of list lcz
- set variable vn;, value=""
- set variable vj2, value="1"

### when I receive m8 — `c)w`
- when I receive m8
- call l
- set variable vbx, value=$vj4

### when I receive m7 — `c)y`
- when I receive m7
- stop None

### when key pressed None — `cW+`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call 3

### when I receive mA — `cW-`
- when I receive mA
- call 3

### when key pressed None — `cW?`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call 4

### when key pressed None — `cWP`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call 2

### when I receive mD — `cWR`
- when I receive mD
- call 2

### when I receive mG — `cW[`
- when I receive mG
- call 4

### define 0 — `cWk`
- define 0

### when I receive mU — `cWp`
- when I receive mU
- hide variable vbg
- hide variable vbf
- hide variable v^
- hide variable v_
- hide variable v`
- hide variable v{
- hide variable v|
- hide variable v}
- hide variable v~
- hide variable vba
- hide variable vbb
- hide variable vbc
- hide variable vbe
- hide variable vbd
- hide list ly
- set variable v#, value="240"
- set variable v$, value="0"
- set variable v%, value="0"
- set variable v(, value="-10"
- set variable v), value="0"
- set variable v*, value="0"
- call k
- delete all of list lca
- delete all of list lb}
- delete all of list lb~
- delete all of list lx
- delete all of list ly
- set variable vm3, value="0"
- set variable vnb, value="0"
- set variable vnH, value="0"
- set variable vna, value="0"
- set variable vm~, value="0"
- set variable vm], value="0"
- set variable vmO, value="0"
- set variable vm`, value="0"
- set variable vm[, value="0"
- set variable vm@, value="0"
- set variable vm{, value="0"
- set variable vj$, value="0"
- set variable vj2, value="1"
- set variable vkI, value="0"
- switch costume costume=looks_costume(None)
- switch costume costume=looks_costume(None)
- if condition=equals(operand1=looks_costumenumbername(None), operand2="1")
  substack:
    - switch costume costume=looks_costume(None)
    - if condition=not(operand=equals(operand1=looks_costumenumbername(None), operand2="1"))
      substack:
        - set variable vkI, value="1"
- switch costume costume=looks_costume(None)
- broadcast broadcast_input=broadcast("3d loop")

### when I receive mV — `cWy`
- when I receive mV
- forever
  substack:
    - call S
    - if / else condition=equals(operand1=$vnb, operand2="1")
      substack:
        - call V
      substack2:
        - call U
    - if condition=or(operand1=or(operand1=or(operand1=not(operand=equals(operand1=$v$, operand2=$vnU)), operand2=not(operand=equals(operand1=$v%, operand2=$vnV))), operand2=or(operand1=not(operand=equals(operand1=$v(, operand2=$vnW)), operand2=not(operand=equals(operand1=$v), operand2=$vnX)))), operand2=not(operand=equals(operand1=$v*, operand2=$vnY)))
      substack:
        - set variable vj2, value="1"
    - if condition=equals(operand1=$vj2, operand2="1")
      substack:
        - set variable vj2, value="0"
        - set variable vnU, value=$v$
        - set variable vnV, value=$v%
        - set variable vnW, value=$v(
        - set variable vnX, value=$v)
        - set variable vnY, value=$v*
        - clear pen
        - call Z
        - call D
        - call E
        - call F
        - call G
        - call Y
        - call 0
        - call *
        - if condition=equals(operand1=$vbz, operand2="1")
          substack:
            - broadcast and wait broadcast_input=broadcast("@paint overlay")

### when key pressed None — `cW|`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call 5

### when I receive mJ — `cW~`
- when I receive mJ
- call 5

### when I receive mH — `cX!`
- when I receive mH
- call 8

### when key pressed None — `cX)`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call 9

### when I receive mI — `cX+`
- when I receive mI
- call 9

### when key pressed None — `cX/`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call !

### when I receive mE — `cX;`
- when I receive mE
- call !

### when key pressed None — `cXK`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call 6

### when I receive mM — `cXM`
- when I receive mM
- call 6

### when key pressed None — `cXS`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call 7

### when I receive mL — `cXU`
- when I receive mL
- call 7

### when key pressed None — `cXY`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call 8

### when key pressed None — `cX[`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call #

### when I receive mF — `cX^`
- when I receive mF
- call #

### when I receive mX — `cY+`
- when I receive mX
- stop None
- hide

### when key pressed None — `cYN`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call )

### when I receive my — `cYP`
- when I receive my
- call )

### when I receive mW — `cYR`
- when I receive mW
- set variable vj2, value="1"
- broadcast broadcast_input=broadcast("3d loop")

### when key pressed None — `cYc`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call $

### when I receive mK — `cYe`
- when I receive mK
- call $

### when key pressed None — `cYj`
- when key pressed None
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - call (

### when I receive mz — `cYl`
- when I receive mz
- call (

### when I receive m. — `cZ;`
- when I receive m.
- set variable voj, value=$vn@
- if / else condition=equals(operand1=$voj, operand2="shape")
  substack:
    - if / else condition=equals(operand1=$vn[, operand2="custom")
      substack:
        - set variable vm@, value="1"
        - ask and wait question="Custom prism: how many sides? (3 to 24)"
        - set variable vm@, value="0"
        - if condition=greater than(operand1=sensing_answer, operand2="2")
          substack:
            - call r
            - call ,
            - call -
            - set variable vpM, value=round(num=sensing_answer)
            - set variable vpN, value="24"
            - if condition=less than(operand1=$vpM, operand2=$vpN)
              substack:
                - set variable vpN, value=$vpM
            - call . %s %s %s
            - call / %s %s %s %s %s %s
            - call m
      substack2:
        - call r
        - call : %s
        - call m
  substack2:
    - if / else condition=equals(operand1=$voj, operand2="undo")
      substack:
        - call s
        - set variable vj2, value="1"
      substack2:
        - if / else condition=equals(operand1=$voj, operand2="redo")
          substack:
            - call t
            - set variable vj2, value="1"
          substack2:
            - if / else condition=equals(operand1=$voj, operand2="copy")
              substack:
                - call ^
              substack2:
                - if / else condition=equals(operand1=$voj, operand2="paste")
                  substack:
                    - call _
                  substack2:
                    - if / else condition=equals(operand1=$voj, operand2="dup")
                      substack:
                        - if condition=greater than(operand1=data_lengthoflist(lca), operand2="0")
                          substack:
                            - call ^
                            - call _
                      substack2:
                        - if / else condition=equals(operand1=$voj, operand2="delete")
                          substack:
                            - if condition=greater than(operand1=data_lengthoflist(lca), operand2="0")
                              substack:
                                - call r
                                - call M
                                - call m
                          substack2:
                            - if / else condition=equals(operand1=$voj, operand2="group")
                              substack:
                                - call [
                              substack2:
                                - if / else condition=equals(operand1=$voj, operand2="ungroup")
                                  substack:
                                    - call ]
                                  substack2:
                                    - if / else condition=equals(operand1=$voj, operand2="flipx")
                                      substack:
                                        - call ` %s
                                      substack2:
                                        - if / else condition=equals(operand1=$voj, operand2="flipy")
                                          substack:
                                            - call ` %s
                                          substack2:
                                            - if / else condition=equals(operand1=$voj, operand2="flipz")
                                              substack:
                                                - call ` %s
                                              substack2:
                                                - if / else condition=equals(operand1=$voj, operand2="move")
                                                  substack:
                                                    - set variable vm3, value="0"
                                                    - set variable vj2, value="1"
                                                  substack2:
                                                    - if / else condition=equals(operand1=$voj, operand2="rotate")
                                                      substack:
                                                        - set variable vm3, value="1"
                                                        - set variable vj2, value="1"
                                                      substack2:
                                                        - if / else condition=equals(operand1=$voj, operand2="scale")
                                                          substack:
                                                            - set variable vm3, value="2"
                                                            - set variable vj2, value="1"
                                                          substack2:
                                                            - if / else condition=equals(operand1=$voj, operand2="selall")
                                                              substack:
                                                                - call |
                                                              substack2:
                                                                - if / else condition=equals(operand1=$voj, operand2="fit")
                                                                  substack:
                                                                    - broadcast broadcast_input=broadcast("act f")
                                                                  substack2:
                                                                    - if / else condition=equals(operand1=$voj, operand2="orbit")
                                                                      substack:
                                                                        - broadcast broadcast_input=broadcast("act b")
                                                                      substack2:
                                                                        - if / else condition=equals(operand1=$voj, operand2="bg")
                                                                          substack:
                                                                            - set variable vn=, value=add(num1=operator_mod(num1=$vn=, num2="4"), num2="1")
                                                                            - set variable vjT, value=data_itemoflist(lcy, index=subtract(num1=multiply(num1=$vn=, num2="3"), num2="2"))
                                                                            - set variable vjU, value=data_itemoflist(lcy, index=subtract(num1=multiply(num1=$vn=, num2="3"), num2="1"))
                                                                            - set variable vjV, value=data_itemoflist(lcy, index=multiply(num1=$vn=, num2="3"))
                                                                            - set variable vj2, value="1"
                                                                          substack2:
                                                                            - if / else condition=equals(operand1=$voj, operand2="export")
                                                                              substack:
                                                                                - broadcast broadcast_input=broadcast("act h")
                                                                              substack2:
                                                                                - if / else condition=equals(operand1=$voj, operand2="import")
                                                                                  substack:
                                                                                    - broadcast broadcast_input=broadcast("act l")
                                                                                  substack2:
                                                                                    - if / else condition=equals(operand1=$voj, operand2="swatch")
                                                                                      substack:
                                                                                        - set variable vn], value=data_itemoflist(lcu, index=subtract(num1=multiply(num1=$vn[, num2="3"), num2="2"))
                                                                                        - set variable vn^, value=data_itemoflist(lcu, index=subtract(num1=multiply(num1=$vn[, num2="3"), num2="1"))
                                                                                        - set variable vn_, value=data_itemoflist(lcu, index=multiply(num1=$vn[, num2="3"))
                                                                                        - call {
                                                                                      substack2:
                                                                                        - if condition=equals(operand1=$voj, operand2="customcolor")
                                                                                          substack:
                                                                                            - set variable vm@, value="1"
                                                                                            - ask and wait question="Color? (a name like red, or R G B like 255 120 0)"
                                                                                            - set variable vm@, value="0"
                                                                                            - if condition=not(operand=equals(operand1=sensing_answer, operand2=""))
                                                                                              substack:
                                                                                                - call C %s
                                                                                                - set variable vn], value=$v+
                                                                                                - set variable vn^, value=$v,
                                                                                                - set variable vn_, value=$v-
                                                                                                - call {
- set variable vj2, value="1"
