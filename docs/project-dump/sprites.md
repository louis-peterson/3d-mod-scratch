# Sprites

- Stage: False
- Blocks: 2096
- Variables: 190
- Lists: 4
- Costumes: 144
- Sounds: 0

Block names and values are kept as exported. This is a readable structural
dump, not executable JavaScript or a translated implementation.

## Scripts and custom blocks

### define Q %s %s — `b!J`
- define Q %s %s
- set variable vBu, value=argument_reporter_string_number(None)
- set variable vA-, value=data_itemoflist(l{, index=$vBu)
- repeat times=subtract(num1=add(num1=data_itemoflist(l{, index=$vBu), num2=data_itemoflist(l|, index=$vBu)), num2=data_itemoflist(l{, index=$vBu))
  substack:
    - add to list lbj, item=argument_reporter_string_number(None)
    - add to list lbk, item=data_itemoflist(l@, index=$vA-)
    - add to list lbl, item="V"
    - add to list lbm, item=add(num1=data_lengthoflist(lbu), num2="1")
    - add to list lbn, item="2"
    - add to list lbu, item="V"
    - add to list lbu, item="0"
    - add to list lbo, item="1"
    - add to list lbp, item="0"
    - add to list lbq, item=data_itemoflist(l[, index=$vA-)
    - add to list lbr, item=data_itemoflist(l], index=$vA-)
    - add to list lbs, item=data_itemoflist(l^, index=$vA-)
    - add to list lbt, item=data_itemoflist(l_, index=$vA-)
    - add to list lbb, item=data_itemoflist(l?, index=$vA-)
    - change variable by vA-, value="1"

### define R %s — `b!R`
- define R %s
- set variable vA+, value=$vbp
- change variable by vbp, value="1"
- call x %s
- set variable vB-, value=$vA}
- call w %s %s
- set variable vA,, value=data_lengthoflist(lz)
- replace list item lB, index=$vA,, item=pick random(from="-120", to="120")
- replace list item lC, index=$vA,, item=pick random(from="-80", to="80")
- call Q %s %s
- set variable vbo, value=$vA+

### define S %s — `b!^`
- define S %s
- delete all of list ld8
- set variable vA., value=""
- set variable vA/, value="1"
- repeat times=subtract(num1=add(num1=text length(string=argument_reporter_string_number(None)), num2="1"), num2="1")
  substack:
    - set variable vA;, value=letter of text(letter=$vA/, string=argument_reporter_string_number(None))
    - if / else condition=equals(operand1=$vA;, operand2=",")
      substack:
        - add to list ld8, item=$vA.
        - set variable vA., value=""
      substack2:
        - set variable vA., value=join text(string1=$vA., string2=$vA;)
    - change variable by vA/, value="1"
- add to list ld8, item=$vA.
- set variable vA:, value=""
- set variable vA/, value="1"
- repeat until condition=not(operand=less than(operand1=$vA/, operand2=data_lengthoflist(ld8)))
  substack:
    - set variable vA=, value=join text(string1=data_itemoflist(ld8, index=add(num1=$vA/, num2="1")), string2=join text(string1=",", string2=join text(string1=data_itemoflist(ld8, index=add(num1=$vA/, num2="2")), string2=join text(string1=",", string2=data_itemoflist(ld8, index=add(num1=$vA/, num2="3"))))))
    - set variable vA=, value=join text(string1=$vA=, string2=join text(string1=",", string2=join text(string1=data_itemoflist(ld8, index=add(num1=$vA/, num2="4")), string2=join text(string1=",", string2=join text(string1=data_itemoflist(ld8, index=$vA/), string2=",0,")))))
    - set variable vA?, value=add(num1=$vA/, num2="6")
    - set variable vA/, value=add(num1=$vA?, num2=multiply(num1=data_itemoflist(ld8, index=add(num1=$vA/, num2="5")), num2="3"))
    - set variable vA@, value=data_itemoflist(ld8, index=$vA/)
    - change variable by vA/, value="1"
    - repeat times=$vA@
      substack:
        - set variable vA:, value=join text(string1=$vA:, string2=$vA=)
        - set variable vA[, value="0"
        - repeat times="3"
          substack:
            - set variable vA], value=add(num1=$vA?, num2=multiply(num1=data_itemoflist(ld8, index=add(num1=$vA/, num2=$vA[)), num2="3"))
            - set variable vA:, value=join text(string1=$vA:, string2=join text(string1=divide(num1=data_itemoflist(ld8, index=$vA]), num2="100"), string2=join text(string1=",", string2=join text(string1=divide(num1=data_itemoflist(ld8, index=add(num1=$vA], num2="1")), num2="100"), string2=join text(string1=",", string2=join text(string1=divide(num1=data_itemoflist(ld8, index=add(num1=$vA], num2="2")), num2="100"), string2=","))))))
            - change variable by vA[, value="1"
        - change variable by vA/, value="3"
- set variable vBc, value=$vA:
- stop None

### define P %s %s %s — `b!w`
- define P %s %s %s
- add to list lbj, item=argument_reporter_string_number(None)
- add to list lbk, item=argument_reporter_string_number(None)
- add to list lbl, item="V"
- add to list lbm, item=add(num1=data_lengthoflist(lbu), num2="1")
- add to list lbn, item="2"
- add to list lbu, item="V"
- add to list lbu, item="0"
- add to list lbo, item="1"
- add to list lbp, item="0"
- add to list lbq, item="-1"
- add to list lbr, item="-1"
- add to list lbs, item="1"
- add to list lbt, item="1"
- add to list lbb, item=""
- set variable vby, value=data_lengthoflist(lbj)
- set variable vbx, value=argument_reporter_string_number(None)
- broadcast and wait broadcast_input=broadcast("@paint make3")

### define a %s — `bR,`
- define a %s
- set variable vA^, value=data_itemnumoflist(lz, item=argument_reporter_string_number(None))
- stop None

### define b %s %s %s %s — `bR/`
- define b %s %s %s %s
- switch costume costume=argument_reporter_string_number(None)
- set size size=argument_reporter_string_number(None)
- go to x/y x=argument_reporter_string_number(None), y=argument_reporter_string_number(None)
- stamp

### define c %s %s %s %s %s — `bR:`
- define c %s %s %s %s %s
- set size size=argument_reporter_string_number(None)
- if condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
  substack:
    - set effect None, value="100"
- set variable vz?, value=argument_reporter_string_number(None)
- set variable vz@, value="1"
- repeat times=subtract(num1=add(num1=text length(string=argument_reporter_string_number(None)), num2="1"), num2="1")
  substack:
    - switch costume costume=looks_costume(None)
    - switch costume costume=letter of text(letter=$vz@, string=argument_reporter_string_number(None))
    - go to x/y x=$vz?, y=argument_reporter_string_number(None)
    - stamp
    - change variable by vz?, value=divide(num1=multiply(num1=data_itemoflist(ld5, index=subtract(num1=looks_costumenumbername(None), num2="1")), num2=argument_reporter_string_number(None)), num2="100")
    - change variable by vz@, value="1"
- if condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
  substack:
    - set effect None, value="0"
- set size size="100"

### define d %s %s — `bR}`
- define d %s %s
- set variable vz[, value="0"
- set variable vz], value="1"
- repeat times=subtract(num1=add(num1=text length(string=argument_reporter_string_number(None)), num2="1"), num2="1")
  substack:
    - switch costume costume=looks_costume(None)
    - switch costume costume=letter of text(letter=$vz], string=argument_reporter_string_number(None))
    - change variable by vz[, value=divide(num1=multiply(num1=data_itemoflist(ld5, index=subtract(num1=looks_costumenumbername(None), num2="1")), num2=argument_reporter_string_number(None)), num2="100")
    - change variable by vz], value="1"
- set variable vA_, value=$vz[
- stop None

### define g %s %s %s %s %s — `bSD`
- define g %s %s %s %s %s
- set variable vBg, value=argument_reporter_string_number(None)
- call c %s %s %s %s %s
- call d %s %s
- set variable vBv, value=$vA_
- set variable vz{, value=add(num1=add(num1=argument_reporter_string_number(None), num2=$vBv), num2="4")
- call f %s %s %s %s %s %s
- call f %s %s %s %s %s %s
- call e %s %s
- set variable vBv, value=$vA`
- call c %s %s %s %s %s

### define h %s %s %s %s %s %s %s — `bSJ`
- define h %s %s %s %s %s %s %s
- set variable vBh, value=argument_reporter_string_number(None)
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="left-right")
  substack:
    - motion setrotationstyle None
  substack2:
    - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="don't rotate")
      substack:
        - motion setrotationstyle None
      substack2:
        - motion setrotationstyle None
- point in direction direction=argument_reporter_string_number(None)
- switch costume costume=argument_reporter_string_number(None)
- set size size=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vBh, operand2="0")
  substack:
    - set effect None, value=$vBh
- go to x/y x=argument_reporter_string_number(None), y=argument_reporter_string_number(None)
- stamp
- if condition=greater than(operand1=$vBh, operand2="0")
  substack:
    - set effect None, value="0"
- set size size="100"
- point in direction direction="90"

### define i %s %s %s %s %s %s — `bSO`
- define i %s %s %s %s %s %s
- set variable vBi, value=argument_reporter_string_number(None)
- set variable vBj, value=argument_reporter_string_number(None)
- set variable vBk, value=argument_reporter_string_number(None)
- set variable vBl, value=argument_reporter_string_number(None)
- set variable vBm, value=argument_reporter_string_number(None)
- set variable vBn, value=argument_reporter_string_number(None)
- if condition=not(operand=equals(operand1=data_itemoflist(lbb, index=$vBi), operand2=""))
  substack:
    - call h %s %s %s %s %s %s %s
    - motion setrotationstyle None
- set variable vz|, value="1"
- set variable vz}, value=data_itemoflist(lbo, index=$vBi)
- set variable vz~, value=data_itemoflist(lbp, index=$vBi)
- if / else condition=equals(operand1=data_itemoflist(lbl, index=$vBi), operand2="3")
  substack:
    - set variable vAe, value="0"
    - if condition=and(operand1=greater than(operand1=data_itemoflist(lbn, index=$vBi), operand2="3"), operand2=equals(operand1=data_itemoflist(lbu, index=data_itemoflist(lbm, index=$vBi)), operand2="3"))
      substack:
        - set variable vAi, value=data_itemoflist(lbm, index=$vBi)
        - set variable vAj, value=data_itemoflist(lbu, index=add(num1=$vAi, num2="2"))
        - set variable vAk, value="0"
        - if condition=not(operand=equals(operand1=$vBn, operand2="don't rotate"))
          substack:
            - set variable vAk, value=operator_mod(num1=round(num=divide(num1=subtract(num1="90", num2=$vBm), num2=divide(num1="360", num2=$vAj))), num2=$vAj)
        - set variable vz}, value=add(num1=data_itemoflist(lbo, index=$vBi), num2=data_itemoflist(lbu, index=add(num1=add(num1=$vAi, num2="3"), num2=$vAk)))
        - set variable vz~, value=data_itemoflist(lbu, index=add(num1=add(num1=add(num1=$vAi, num2="3"), num2=$vAj), num2=$vAk))
  substack2:
    - if / else condition=equals(operand1=$vBn, operand2="all around")
      substack:
        - set variable vAe, value=subtract(num1="90", num2=$vBm)
      substack2:
        - set variable vAe, value="0"
        - if condition=and(operand1=equals(operand1=$vBn, operand2="left-right"), operand2=less than(operand1=$vBm, operand2="0"))
          substack:
            - set variable vz|, value="-1"
- set variable vAa, value=multiply(num1=math function(None, num=$vAe), num2=$vBj)
- set variable vAb, value=multiply(num1=math function(None, num=$vAe), num2=$vBj)
- set variable vAc, value=$vz}
- set variable vAd, value=add(num1=$vz}, num2=$vz~)
- repeat until condition=not(operand=less than(operand1=$vAc, operand2=$vAd))
  substack:
    - pen setPenColorToColor color=data_itemoflist(lbw, index=$vAc)
    - set variable vAf, value=multiply(num1=data_itemoflist(lbB, index=$vAc), num2=$vBj)
    - if condition=equals(operand1=data_itemoflist(lbv, index=$vAc), operand2="1")
      substack:
        - change variable by vAf, value="0.5"
    - set variable vBw, value="0.5"
    - if condition=greater than(operand1=$vAf, operand2=$vBw)
      substack:
        - set variable vBw, value=$vAf
    - pen setPenSizeTo size=$vBw
    - set variable vAg, value=multiply(num1=data_itemoflist(lbx, index=$vAc), num2=$vz|)
    - set variable vAh, value=data_itemoflist(lby, index=$vAc)
    - go to x/y x=subtract(num1=add(num1=$vBk, num2=multiply(num1=$vAa, num2=$vAg)), num2=multiply(num1=$vAb, num2=$vAh)), y=add(num1=add(num1=$vBl, num2=multiply(num1=$vAb, num2=$vAg)), num2=multiply(num1=$vAa, num2=$vAh))
    - pen down
    - set variable vAg, value=multiply(num1=data_itemoflist(lbz, index=$vAc), num2=$vz|)
    - set variable vAh, value=data_itemoflist(lbA, index=$vAc)
    - go to x/y x=subtract(num1=add(num1=$vBk, num2=multiply(num1=$vAa, num2=$vAg)), num2=multiply(num1=$vAb, num2=$vAh)), y=add(num1=add(num1=$vBl, num2=multiply(num1=$vAb, num2=$vAg)), num2=multiply(num1=$vAa, num2=$vAh))
    - if condition=equals(operand1=data_itemoflist(lbv, index=$vAc), operand2="3")
      substack:
        - change variable by vAc, value="1"
        - set variable vAg, value=multiply(num1=data_itemoflist(lbx, index=$vAc), num2=$vz|)
        - set variable vAh, value=data_itemoflist(lby, index=$vAc)
        - go to x/y x=subtract(num1=add(num1=$vBk, num2=multiply(num1=$vAa, num2=$vAg)), num2=multiply(num1=$vAb, num2=$vAh)), y=add(num1=add(num1=$vBl, num2=multiply(num1=$vAb, num2=$vAg)), num2=multiply(num1=$vAa, num2=$vAh))
        - set variable vAg, value=multiply(num1=data_itemoflist(lbx, index=subtract(num1=$vAc, num2="1")), num2=$vz|)
        - set variable vAh, value=data_itemoflist(lby, index=subtract(num1=$vAc, num2="1"))
        - go to x/y x=subtract(num1=add(num1=$vBk, num2=multiply(num1=$vAa, num2=$vAg)), num2=multiply(num1=$vAb, num2=$vAh)), y=add(num1=add(num1=$vBl, num2=multiply(num1=$vAb, num2=$vAg)), num2=multiply(num1=$vAa, num2=$vAh))
    - pen up
    - change variable by vAc, value="1"

### define e %s %s — `bSj`
- define e %s %s
- set variable vBd, value=argument_reporter_string_number(None)
- if condition=not(operand=greater than(operand1=text length(string=$vBd), operand2=argument_reporter_string_number(None)))
  substack:
    - set variable vA`, value=$vBd
    - stop None
- set variable vz^, value=""
- set variable vz_, value="1"
- repeat times=subtract(num1=subtract(num1=argument_reporter_string_number(None), num2="1"), num2="1")
  substack:
    - set variable vz^, value=join text(string1=$vz^, string2=letter of text(letter=$vz_, string=$vBd))
    - change variable by vz_, value="1"
- set variable vA`, value=join text(string1=$vz^, string2="..")
- stop None

### define f %s %s %s %s %s %s — `bSr`
- define f %s %s %s %s %s %s
- set variable vBe, value=argument_reporter_string_number(None)
- set variable vBf, value=argument_reporter_string_number(None)
- pen setPenColorToColor color=argument_reporter_string_number(None)
- pen setPenSizeTo size=multiply(num1=$vBe, num2="2")
- set variable vz`, value=subtract(num1=argument_reporter_string_number(None), num2=$vBe)
- repeat until condition=not(operand=greater than(operand1=$vz`, operand2=add(num1=$vBf, num2=$vBe)))
  substack:
    - go to x/y x=add(num1=argument_reporter_string_number(None), num2=$vBe), y=$vz`
    - pen down
    - go to x/y x=subtract(num1=argument_reporter_string_number(None), num2=$vBe), y=$vz`
    - pen up
    - change variable by vz`, value=subtract(num1="0", num2=$vBe)
- go to x/y x=add(num1=argument_reporter_string_number(None), num2=$vBe), y=add(num1=$vBf, num2=$vBe)
- pen down
- go to x/y x=subtract(num1=argument_reporter_string_number(None), num2=$vBe), y=add(num1=$vBf, num2=$vBe)
- pen up

### define n — `bT%`
- define n
- pen up
- call k %s %s
- set variable vBA, value=$vA{
- set variable vAs, value=$vBA
- if condition=greater than(operand1=$vAs, operand2="0")
  substack:
    - call i %s %s %s %s %s %s
- set variable vAt, value="2"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lz), num2="1"), num2="2")
  substack:
    - if condition=equals(operand1=data_itemoflist(lF, index=$vAt), operand2="1")
      substack:
        - call k %s %s
        - set variable vBA, value=$vA{
        - set variable vAu, value=$vBA
        - if condition=greater than(operand1=$vAu, operand2="0")
          substack:
            - call i %s %s %s %s %s %s
    - change variable by vAt, value="1"

### define l %s — `bTE`
- define l %s
- set variable vAq, value="0"
- set variable vAr, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbj), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbj, index=$vAr), operand2=argument_reporter_string_number(None))
      substack:
        - change variable by vAq, value="1"
    - change variable by vAr, value="1"
- set variable vA|, value=$vAq
- stop None

### define m — `bTL`
- define m
- show
- clear pen
- pen up
- if condition=equals(operand1=$vz$, operand2="lib")
  substack:
    - call L
    - hide
    - stop None
- call b %s %s %s %s
- call n
- call b %s %s %s %s
- call q
- call b %s %s %s %s
- call o
- call r
- if condition=equals(operand1=$vz$, operand2="tile")
  substack:
    - call f %s %s %s %s %s %s
    - call f %s %s %s %s %s %s
    - call c %s %s %s %s %s
    - call c %s %s %s %s %s
    - call c %s %s %s %s %s
- if condition=equals(operand1=$vz$, operand2="add")
  substack:
    - call f %s %s %s %s %s %s
    - call f %s %s %s %s %s %s
    - call c %s %s %s %s %s
    - call c %s %s %s %s %s
    - call c %s %s %s %s %s
- hide

### define o — `bT^`
- define o
- call a %s
- set variable vBB, value=$vA^
- set variable vAv, value=$vBB
- if condition=equals(operand1=$vbo, operand2="0")
  substack:
    - call c %s %s %s %s %s
    - call l %s
    - set variable vBB, value=$vA|
    - call c %s %s %s %s %s
    - call c %s %s %s %s %s
    - stop None
- call g %s %s %s %s %s
- call g %s %s %s %s %s
- call g %s %s %s %s %s
- call c %s %s %s %s %s
- if / else condition=equals(operand1=data_itemoflist(lF, index=$vAv), operand2="1")
  substack:
    - call f %s %s %s %s %s %s
    - call b %s %s %s %s
    - call f %s %s %s %s %s %s
    - call f %s %s %s %s %s %s
    - call b %s %s %s %s
  substack2:
    - call f %s %s %s %s %s %s
    - call f %s %s %s %s %s %s
    - call b %s %s %s %s
    - call f %s %s %s %s %s %s
    - call b %s %s %s %s
- call g %s %s %s %s %s
- call g %s %s %s %s %s

### define j %s %s %s %s %s — `bTm`
- define j %s %s %s %s %s
- set variable vBo, value=argument_reporter_string_number(None)
- if condition=less than(operand1=$vBo, operand2="1")
  substack:
    - stop None
- set variable vAl, value=subtract(num1=data_itemoflist(lbs, index=$vBo), num2=data_itemoflist(lbq, index=$vBo))
- set variable vAm, value=subtract(num1=data_itemoflist(lbt, index=$vBo), num2=data_itemoflist(lbr, index=$vBo))
- if condition=and(operand1=greater than(operand1=$vAl, operand2="0"), operand2=greater than(operand1=$vAm, operand2="0"))
  substack:
    - set variable vBy, value=divide(num1=argument_reporter_string_number(None), num2=$vAm)
    - set variable vBz, value=divide(num1=argument_reporter_string_number(None), num2=$vAl)
    - if condition=less than(operand1=$vBy, operand2=$vBz)
      substack:
        - set variable vBz, value=$vBy
    - set variable vBx, value=$vBz
    - if condition=less than(operand1="0.6", operand2=$vBx)
      substack:
        - set variable vBx, value="0.6"
    - set variable vAn, value=$vBx
    - call i %s %s %s %s %s %s

### define k %s %s — `bTv`
- define k %s %s
- set variable vAo, value="0"
- set variable vAp, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbj), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbj, index=$vAp), operand2=argument_reporter_string_number(None))
      substack:
        - change variable by vAo, value="1"
        - if condition=equals(operand1=$vAo, operand2=argument_reporter_string_number(None))
          substack:
            - set variable vA{, value=$vAp
            - stop None
    - change variable by vAp, value="1"
- set variable vA{, value="0"
- stop None

### define q — `bUB`
- define q
- set variable vAA, value="2"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lz), num2="1"), num2="2")
  substack:
    - call p %s
    - if condition=and(operand1=less than(operand1=$vAz, operand2="100"), operand2=greater than(operand1=$vAz, operand2="-200"))
      substack:
        - if / else condition=equals(operand1=data_itemoflist(lz, index=$vAA), operand2=$vbo)
          substack:
            - call f %s %s %s %s %s %s
            - call f %s %s %s %s %s %s
          substack2:
            - call f %s %s %s %s %s %s
            - call f %s %s %s %s %s %s
        - call k %s %s
        - set variable vBC, value=$vA{
        - call j %s %s %s %s %s
        - call e %s %s
        - set variable vBC, value=$vA`
        - set variable vAB, value=$vBC
        - call d %s %s
        - set variable vBC, value=$vA_
        - call c %s %s %s %s %s
        - if condition=equals(operand1=data_itemoflist(lz, index=$vAA), operand2=$vbo)
          substack:
            - pen setPenColorToColor color="8740054"
            - pen setPenSizeTo size="15"
            - go to x/y x=add(num1=$vAy, num2="30"), y=subtract(num1=$vAz, num2="4")
            - pen down
            - pen up
            - call b %s %s %s %s
    - change variable by vAA, value="1"

### define r — `bUR`
- define r
- if condition=equals(operand1=$vbo, operand2="0")
  substack:
    - call f %s %s %s %s %s %s
    - call f %s %s %s %s %s %s
- call k %s %s
- set variable vBD, value=$vA{
- call j %s %s %s %s %s
- call c %s %s %s %s %s
- call l %s
- set variable vBD, value=$vA|
- call c %s %s %s %s %s

### define s — `bUZ`
- define s
- set variable vz+, value=mouse x
- set variable vz,, value=mouse y
- if condition=equals(operand1=$vz$, operand2="lib")
  substack:
    - call N
    - stop None
- if condition=equals(operand1=$vz$, operand2="tile")
  substack:
    - set variable vz$, value=""
    - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vz+, operand2=$vz(), operand2=less than(operand1=$vz+, operand2=add(num1=$vz(, num2="96"))), operand2=less than(operand1=$vz,, operand2=$vz))), operand2=greater than(operand1=$vz,, operand2=subtract(num1=$vz), num2="72")))
      substack:
        - if / else condition=greater than(operand1=$vz,, operand2=subtract(num1=$vz), num2="24"))
          substack:
            - call A
          substack2:
            - if / else condition=greater than(operand1=$vz,, operand2=subtract(num1=$vz), num2="48"))
              substack:
                - call a %s
                - set variable vBE, value=$vA^
                - ask and wait question=join text(string1="Rename sprite (", string2=join text(string1=data_itemoflist(lA, index=$vBE), string2=")"))
                - if condition=and(operand1=not(operand=equals(operand1=sensing_answer, operand2="")), operand2=not(operand=data_listcontainsitem(lA, item=sensing_answer)))
                  substack:
                    - call a %s
                    - set variable vBE, value=$vA^
                    - replace list item lA, index=$vBE, item=sensing_answer
              substack2:
                - call a %s
                - set variable vBE, value=$vA^
                - call B %s
    - call m
    - stop None
- if condition=equals(operand1=$vz$, operand2="add")
  substack:
    - set variable vz$, value=""
    - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vz+, operand2="-60"), operand2=less than(operand1=$vz+, operand2="76")), operand2=greater than(operand1=$vz,, operand2="-134")), operand2=less than(operand1=$vz,, operand2="-40"))
      substack:
        - if / else condition=greater than(operand1=$vz,, operand2="-75")
          substack:
            - call y
            - stop None
          substack2:
            - if / else condition=greater than(operand1=$vz,, operand2="-100")
              substack:
                - call A
              substack2:
                - set variable vz=, value="2d"
                - call C
                - stop None
    - call m
    - stop None
- if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vz+, operand2="82"), operand2=less than(operand1=$vz+, operand2="238")), operand2=greater than(operand1=$vz,, operand2="36")), operand2=less than(operand1=$vz,, operand2="156"))
  substack:
    - call v
    - stop None
- if condition=and(operand1=less than(operand1=math function(None, num=subtract(num1=$vz+, num2="48")), operand2="16"), operand2=less than(operand1=math function(None, num=add(num1=$vz,, num2="150")), operand2="16"))
  substack:
    - set variable vz$, value="add"
    - call m
    - stop None
- if condition=and(operand1=less than(operand1=math function(None, num=subtract(num1=$vz+, num2="210")), operand2="16"), operand2=less than(operand1=math function(None, num=add(num1=$vz,, num2="150")), operand2="16"))
  substack:
    - call z
    - stop None
- if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vz+, operand2="82"), operand2=less than(operand1=$vz+, operand2="238")), operand2=greater than(operand1=$vz,, operand2="-34")), operand2=less than(operand1=$vz,, operand2="30"))
  substack:
    - set variable vbo, value="0"
    - call m
    - stop None
- if condition=and(operand1=greater than(operand1=$vz,, operand2="98"), operand2=less than(operand1=$vz+, operand2="40"))
  substack:
    - call t
    - stop None
- if condition=and(operand1=and(operand1=less than(operand1=$vz+, operand2="76"), operand2=less than(operand1=$vz,, operand2="94")), operand2=greater than(operand1=$vz,, operand2="-176"))
  substack:
    - call u

### define p %s — `bUq`
- define p %s
- set variable vAw, value=operator_mod(num1=subtract(num1=argument_reporter_string_number(None), num2="1"), num2="4")
- set variable vAx, value=math function(None, num=divide(num1=subtract(num1=argument_reporter_string_number(None), num2="1"), num2="4"))
- set variable vAy, value=add(num1="-194", num2=multiply(num1=$vAw, num2="76"))
- set variable vAz, value=add(num1=subtract(num1="88", num2=multiply(num1=$vAx, num2="82")), num2=$vz*)

### define u — `bVZ`
- define u
- set variable vAD, value="2"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lz), num2="1"), num2="2")
  substack:
    - call p %s
    - if condition=and(operand1=and(operand1=less than(operand1=math function(None, num=subtract(num1=$vz+, num2=$vAy)), operand2="34"), operand2=less than(operand1=$vz,, operand2=$vAz)), operand2=greater than(operand1=$vz,, operand2=subtract(num1=$vAz, num2="76")))
      substack:
        - if condition=and(operand1=and(operand1=equals(operand1=data_itemoflist(lz, index=$vAD), operand2=$vbo), operand2=greater than(operand1=$vz+, operand2=add(num1=$vAy, num2="22"))), operand2=greater than(operand1=$vz,, operand2=subtract(num1=$vAz, num2="14")))
          substack:
            - call B %s
            - stop None
        - if condition=and(operand1=equals(operand1=data_itemoflist(lz, index=$vAD), operand2=$vbo), operand2=less than(operand1=subtract(num1=timer, num2=$vz%), operand2="1.1"))
          substack:
            - set variable vz$, value="tile"
            - set variable vz(, value=subtract(num1=$vAy, num2="30")
            - set variable vz), value=subtract(num1=$vAz, num2="50")
            - call m
            - stop None
        - set variable vz%, value=timer
        - if condition=not(operand=equals(operand1=data_itemoflist(lz, index=$vAD), operand2=$vbo))
          substack:
            - set variable vbo, value=data_itemoflist(lz, index=$vAD)
            - call m
        - stop None
    - change variable by vAD, value="1"
- set variable vAE, value=$vz,
- set variable vAF, value=$vz*
- repeat until condition=not(operand=mouse down?)
  substack:
    - set variable vBK, value=subtract(num1=add(num1=$vAF, num2=mouse y), num2=$vAE)
    - set variable vBM, value=subtract(num1=math function(None, num=divide(num1=subtract(num1=data_lengthoflist(lz), num2="2"), num2="4")), num2="2")
    - set variable vBN, value="0"
    - if condition=greater than(operand1=$vBM, operand2=$vBN)
      substack:
        - set variable vBN, value=$vBM
    - set variable vBL, value=multiply(num1=$vBN, num2="82")
    - if condition=less than(operand1=$vBK, operand2=$vBL)
      substack:
        - set variable vBL, value=$vBK
    - set variable vBJ, value=$vBL
    - set variable vBO, value="0"
    - if condition=greater than(operand1=$vBJ, operand2=$vBO)
      substack:
        - set variable vBO, value=$vBJ
    - set variable vz*, value=$vBO
    - call m

### define t — `bVp`
- define t
- if condition=equals(operand1=$vbo, operand2="0")
  substack:
    - stop None
- call a %s
- set variable vBF, value=$vA^
- set variable vAC, value=$vBF
- if / else condition=greater than(operand1=$vz,, operand2="126")
  substack:
    - if / else condition=less than(operand1=$vz+, operand2="-96")
      substack:
        - ask and wait question=join text(string1="Rename sprite (", string2=join text(string1=data_itemoflist(lA, index=$vAC), string2=")"))
        - if condition=and(operand1=not(operand=equals(operand1=sensing_answer, operand2="")), operand2=not(operand=data_listcontainsitem(lA, item=sensing_answer)))
          substack:
            - replace list item lA, index=$vAC, item=sensing_answer
      substack2:
        - if / else condition=less than(operand1=$vz+, operand2="-30")
          substack:
            - ask and wait question="x position"
            - if condition=not(operand=equals(operand1=sensing_answer, operand2=""))
              substack:
                - replace list item lB, index=$vAC, item=add(num1=sensing_answer, num2="0")
          substack2:
            - ask and wait question="y position"
            - if condition=not(operand=equals(operand1=sensing_answer, operand2=""))
              substack:
                - replace list item lC, index=$vAC, item=add(num1=sensing_answer, num2="0")
  substack2:
    - if / else condition=and(operand1=greater than(operand1=$vz+, operand2="-196"), operand2=less than(operand1=$vz+, operand2="-176"))
      substack:
        - replace list item lF, index=$vAC, item="1"
      substack2:
        - if / else condition=and(operand1=greater than(operand1=$vz+, operand2="-174"), operand2=less than(operand1=$vz+, operand2="-154"))
          substack:
            - replace list item lF, index=$vAC, item="0"
          substack2:
            - if / else condition=and(operand1=greater than(operand1=$vz+, operand2="-140"), operand2=less than(operand1=$vz+, operand2="-78"))
              substack:
                - ask and wait question="Size (%)"
                - if condition=not(operand=equals(operand1=sensing_answer, operand2=""))
                  substack:
                    - set variable vBG, value=add(num1=sensing_answer, num2="0")
                    - set variable vBH, value="500"
                    - if condition=less than(operand1=$vBG, operand2=$vBH)
                      substack:
                        - set variable vBH, value=$vBG
                    - set variable vBF, value=$vBH
                    - set variable vBI, value="5"
                    - if condition=greater than(operand1=$vBF, operand2=$vBI)
                      substack:
                        - set variable vBI, value=$vBF
                    - replace list item lE, index=$vAC, item=$vBI
              substack2:
                - if condition=greater than(operand1=$vz+, operand2="-70")
                  substack:
                    - ask and wait question="Direction (-179 to 180)"
                    - if condition=not(operand=equals(operand1=sensing_answer, operand2=""))
                      substack:
                        - replace list item lD, index=$vAC, item=subtract(num1=operator_mod(num1=add(num1=add(num1=sensing_answer, num2="0"), num2="179"), num2="360"), num2="179")
- call m

### define x %s — `bW%`
- define x %s
- set variable vAO, value=argument_reporter_string_number(None)
- if condition=not(operand=data_listcontainsitem(lA, item=$vAO))
  substack:
    - set variable vA}, value=$vAO
    - stop None
- set variable vAP, value=argument_reporter_string_number(None)
- repeat until condition=not(operand=and(operand1=greater than(operand1=text length(string=$vAP), operand2="1"), operand2=data_listcontainsitem(ld6, item=letter of text(letter=text length(string=$vAP), string=$vAP))))
  substack:
    - set variable vAR, value=""
    - set variable vAS, value="1"
    - repeat times=subtract(num1=text length(string=$vAP), num2="1")
      substack:
        - set variable vAR, value=join text(string1=$vAR, string2=letter of text(letter=$vAS, string=$vAP))
        - change variable by vAS, value="1"
    - set variable vAP, value=$vAR
- set variable vAQ, value="2"
- set variable vAO, value=join text(string1=$vAP, string2=$vAQ)
- repeat until condition=not(operand=data_listcontainsitem(lA, item=$vAO))
  substack:
    - change variable by vAQ, value="1"
    - set variable vAO, value=join text(string1=$vAP, string2=$vAQ)
- set variable vA}, value=$vAO
- stop None

### define w %s %s — `bWV`
- define w %s %s
- add to list lz, item=argument_reporter_string_number(None)
- add to list lA, item=argument_reporter_string_number(None)
- add to list lB, item="0"
- add to list lC, item="0"
- add to list lD, item="90"
- add to list lE, item="100"
- add to list lF, item="1"
- add to list lG, item="1"
- add to list lH, item="all around"

### define y — `bW_`
- define y
- set variable vAT, value=$vbp
- change variable by vbp, value="1"
- call x %s
- set variable vBT, value=$vA}
- call w %s %s
- set variable vbo, value=$vAT
- broadcast and wait broadcast_input=broadcast("@paint new costume")
- set variable vbv, value="costumes"
- broadcast broadcast_input=broadcast("@ui tab")

### define v — `bWf`
- define v
- set variable vAG, value="0"
- set variable vAH, value=data_lengthoflist(lz)
- repeat until condition=not(operand=greater than(operand1=$vAH, operand2="1"))
  substack:
    - if condition=equals(operand1=data_itemoflist(lF, index=$vAH), operand2="1")
      substack:
        - call k %s %s
        - set variable vBP, value=$vA{
        - set variable vAK, value=$vBP
        - if condition=greater than(operand1=$vAK, operand2="0")
          substack:
            - set variable vAL, value=multiply(num1=divide(num1=data_itemoflist(lE, index=$vAH), num2="100"), num2=$vz-)
            - set variable vAM, value=add(num1=$vz., num2=multiply(num1=data_itemoflist(lB, index=$vAH), num2=$vz-))
            - set variable vAN, value=add(num1=$vz/, num2=multiply(num1=data_itemoflist(lC, index=$vAH), num2=$vz-))
            - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vz+, operand2=subtract(num1=add(num1=$vAM, num2=multiply(num1=data_itemoflist(lbq, index=$vAK), num2=$vAL)), num2="3")), operand2=less than(operand1=$vz+, operand2=add(num1=add(num1=$vAM, num2=multiply(num1=data_itemoflist(lbs, index=$vAK), num2=$vAL)), num2="3"))), operand2=greater than(operand1=$vz,, operand2=subtract(num1=add(num1=$vAN, num2=multiply(num1=data_itemoflist(lbr, index=$vAK), num2=$vAL)), num2="3"))), operand2=less than(operand1=$vz,, operand2=add(num1=add(num1=$vAN, num2=multiply(num1=data_itemoflist(lbt, index=$vAK), num2=$vAL)), num2="3")))
              substack:
                - set variable vAG, value=$vAH
                - set variable vAH, value="0"
    - change variable by vAH, value="-1"
- if condition=equals(operand1=$vAG, operand2="0")
  substack:
    - stop None
- set variable vbo, value=data_itemoflist(lz, index=$vAG)
- set variable vAI, value=data_itemoflist(lB, index=$vAG)
- set variable vAJ, value=data_itemoflist(lC, index=$vAG)
- repeat until condition=not(operand=mouse down?)
  substack:
    - set variable vBQ, value=add(num1=$vAI, num2=divide(num1=subtract(num1=mouse x, num2=$vz+), num2=$vz-))
    - set variable vBR, value="240"
    - if condition=less than(operand1=$vBQ, operand2=$vBR)
      substack:
        - set variable vBR, value=$vBQ
    - set variable vBP, value=$vBR
    - set variable vBS, value="-240"
    - if condition=greater than(operand1=$vBP, operand2=$vBS)
      substack:
        - set variable vBS, value=$vBP
    - replace list item lB, index=$vAG, item=round(num=$vBS)
    - set variable vBQ, value=add(num1=$vAJ, num2=divide(num1=subtract(num1=mouse y, num2=$vz,), num2=$vz-))
    - set variable vBR, value="180"
    - if condition=less than(operand1=$vBQ, operand2=$vBR)
      substack:
        - set variable vBR, value=$vBQ
    - set variable vBP, value=$vBR
    - set variable vBS, value="-180"
    - if condition=greater than(operand1=$vBP, operand2=$vBS)
      substack:
        - set variable vBS, value=$vBP
    - replace list item lC, index=$vAG, item=round(num=$vBS)
    - call m
- call m

### define z — `bXd`
- define z
- set variable vbo, value="0"
- broadcast and wait broadcast_input=broadcast("@paint new costume")
- set variable vbv, value="costumes"
- broadcast broadcast_input=broadcast("@ui tab")

### define A — `bXh`
- define A
- if condition=equals(operand1=$vbo, operand2="0")
  substack:
    - stop None
- call a %s
- set variable vBU, value=$vA^
- set variable vAU, value=$vBU
- set variable vAV, value=$vbp
- change variable by vbp, value="1"
- call x %s
- set variable vBU, value=$vA}
- call w %s %s
- set variable vAW, value=data_lengthoflist(lz)
- replace list item lB, index=$vAW, item=add(num1=data_itemoflist(lB, index=$vAU), num2="20")
- replace list item lC, index=$vAW, item=subtract(num1=data_itemoflist(lC, index=$vAU), num2="20")
- replace list item lD, index=$vAW, item=data_itemoflist(lD, index=$vAU)
- replace list item lE, index=$vAW, item=data_itemoflist(lE, index=$vAU)
- replace list item lF, index=$vAW, item=data_itemoflist(lF, index=$vAU)
- replace list item lG, index=$vAW, item=data_itemoflist(lG, index=$vAU)
- replace list item lH, index=$vAW, item=data_itemoflist(lH, index=$vAU)
- set variable vAX, value=data_lengthoflist(lbj)
- set variable vAY, value="1"
- repeat times=subtract(num1=add(num1=$vAX, num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbj, index=$vAY), operand2=$vbo)
      substack:
        - add to list lbj, item=$vAV
        - add to list lbk, item=data_itemoflist(lbk, index=$vAY)
        - add to list lbl, item=data_itemoflist(lbl, index=$vAY)
        - add to list lbm, item=data_itemoflist(lbm, index=$vAY)
        - add to list lbn, item=data_itemoflist(lbn, index=$vAY)
        - add to list lbo, item=data_itemoflist(lbo, index=$vAY)
        - add to list lbp, item=data_itemoflist(lbp, index=$vAY)
        - add to list lbq, item=data_itemoflist(lbq, index=$vAY)
        - add to list lbr, item=data_itemoflist(lbr, index=$vAY)
        - add to list lbs, item=data_itemoflist(lbs, index=$vAY)
        - add to list lbt, item=data_itemoflist(lbt, index=$vAY)
        - add to list lbb, item=data_itemoflist(lbb, index=$vAY)
    - change variable by vAY, value="1"
- set variable vbq, value=$vbo
- set variable vbr, value=$vAV
- broadcast and wait broadcast_input=broadcast("@dup scripts")
- set variable vbo, value=$vAV

### define B %s — `bXz`
- define B %s
- set variable vAV, value=data_itemoflist(lz, index=argument_reporter_string_number(None))
- delete item from list lz, index=argument_reporter_string_number(None)
- delete item from list lA, index=argument_reporter_string_number(None)
- delete item from list lB, index=argument_reporter_string_number(None)
- delete item from list lC, index=argument_reporter_string_number(None)
- delete item from list lD, index=argument_reporter_string_number(None)
- delete item from list lE, index=argument_reporter_string_number(None)
- delete item from list lF, index=argument_reporter_string_number(None)
- delete item from list lG, index=argument_reporter_string_number(None)
- delete item from list lH, index=argument_reporter_string_number(None)
- set variable vAZ, value=data_lengthoflist(lbj)
- repeat until condition=not(operand=greater than(operand1=$vAZ, operand2="0"))
  substack:
    - if condition=equals(operand1=data_itemoflist(lbj, index=$vAZ), operand2=$vAV)
      substack:
        - delete item from list lbj, index=$vAZ
        - delete item from list lbk, index=$vAZ
        - delete item from list lbl, index=$vAZ
        - delete item from list lbm, index=$vAZ
        - delete item from list lbn, index=$vAZ
        - delete item from list lbo, index=$vAZ
        - delete item from list lbp, index=$vAZ
        - delete item from list lbq, index=$vAZ
        - delete item from list lbr, index=$vAZ
        - delete item from list lbs, index=$vAZ
        - delete item from list lbt, index=$vAZ
        - delete item from list lbb, index=$vAZ
    - change variable by vAZ, value="-1"
- set variable vbs, value=$vAV
- broadcast and wait broadcast_input=broadcast("@del scripts")
- if / else condition=greater than(operand1=data_lengthoflist(lz), operand2="1")
  substack:
    - set variable vBV, value=data_lengthoflist(lz)
    - set variable vBW, value=argument_reporter_string_number(None)
    - if condition=less than(operand1=$vBV, operand2=$vBW)
      substack:
        - set variable vBW, value=$vBV
    - set variable vbo, value=data_itemoflist(lz, index=$vBW)
  substack2:
    - set variable vbo, value="0"
- call m

### define J %s %s %s %s %s — `bY-`
- define J %s %s %s %s %s
- set variable vBq, value=argument_reporter_string_number(None)
- set variable vA5, value=subtract(num1=data_itemoflist(lbh, index=$vBq), num2=data_itemoflist(lbf, index=$vBq))
- set variable vA6, value=subtract(num1=data_itemoflist(lbi, index=$vBq), num2=data_itemoflist(lbg, index=$vBq))
- if condition=and(operand1=greater than(operand1=$vA5, operand2="0"), operand2=greater than(operand1=$vA6, operand2="0"))
  substack:
    - set variable vB6, value=divide(num1=argument_reporter_string_number(None), num2=$vA6)
    - set variable vB7, value=divide(num1=argument_reporter_string_number(None), num2=$vA5)
    - if condition=less than(operand1=$vB6, operand2=$vB7)
      substack:
        - set variable vB7, value=$vB6
    - set variable vB5, value=$vB7
    - set variable vB8, value="1"
    - if condition=less than(operand1=$vB5, operand2=$vB8)
      substack:
        - set variable vB8, value=$vB5
    - set variable vA7, value=$vB8
    - switch costume costume=data_itemoflist(lbe, index=$vBq)
    - set size size=multiply(num1=$vA7, num2="100")
    - go to x/y x=subtract(num1=argument_reporter_string_number(None), num2=multiply(num1=divide(num1=add(num1=data_itemoflist(lbf, index=$vBq), num2=data_itemoflist(lbh, index=$vBq)), num2="2"), num2=$vA7)), y=subtract(num1=argument_reporter_string_number(None), num2=multiply(num1=divide(num1=add(num1=data_itemoflist(lbg, index=$vBq), num2=data_itemoflist(lbi, index=$vBq)), num2="2"), num2=$vA7))
    - stamp
    - set size size="100"

### define G %s — `bYF`
- define G %s
- set variable vA1, value=operator_mod(num1=subtract(num1=argument_reporter_string_number(None), num2="1"), num2="5")
- set variable vA2, value=math function(None, num=divide(num1=subtract(num1=argument_reporter_string_number(None), num2="1"), num2="5"))
- set variable vA3, value=add(num1="-192", num2=multiply(num1=$vA1, num2="96"))
- set variable vA4, value=add(num1=subtract(num1="124", num2=multiply(num1=$vA2, num2="96")), num2=$vz:)

### define H — `bYQ`
- define H
- set variable vBZ, value=multiply(num1=subtract(num1=math function(None, num=divide(num1=data_lengthoflist(ld7), num2="5")), num2="3"), num2="96")
- set variable vB0, value="0"
- if condition=greater than(operand1=$vBZ, operand2=$vB0)
  substack:
    - set variable vB0, value=$vBZ
- set variable vBb, value=$vB0
- stop None

### define I %s %s %s %s %s — `bYX`
- define I %s %s %s %s %s
- set variable vBp, value=argument_reporter_string_number(None)
- set variable vA5, value=subtract(num1=data_itemoflist(l^, index=$vBp), num2=data_itemoflist(l[, index=$vBp))
- set variable vA6, value=subtract(num1=data_itemoflist(l_, index=$vBp), num2=data_itemoflist(l], index=$vBp))
- if condition=and(operand1=greater than(operand1=$vA5, operand2="0"), operand2=greater than(operand1=$vA6, operand2="0"))
  substack:
    - set variable vB2, value=divide(num1=argument_reporter_string_number(None), num2=$vA6)
    - set variable vB3, value=divide(num1=argument_reporter_string_number(None), num2=$vA5)
    - if condition=less than(operand1=$vB2, operand2=$vB3)
      substack:
        - set variable vB3, value=$vB2
    - set variable vB1, value=$vB3
    - set variable vB4, value="1"
    - if condition=less than(operand1=$vB1, operand2=$vB4)
      substack:
        - set variable vB4, value=$vB1
    - set variable vA7, value=$vB4
    - switch costume costume=data_itemoflist(l?, index=$vBp)
    - set size size=multiply(num1=$vA7, num2="100")
    - go to x/y x=subtract(num1=argument_reporter_string_number(None), num2=multiply(num1=divide(num1=add(num1=data_itemoflist(l[, index=$vBp), num2=data_itemoflist(l^, index=$vBp)), num2="2"), num2=$vA7)), y=subtract(num1=argument_reporter_string_number(None), num2=multiply(num1=divide(num1=add(num1=data_itemoflist(l], index=$vBp), num2=data_itemoflist(l_, index=$vBp)), num2="2"), num2=$vA7))
    - stamp
    - set size size="100"

### define K %s %s %s %s — `bY_`
- define K %s %s %s %s
- set variable vBr, value=argument_reporter_string_number(None)
- set variable vBs, value=argument_reporter_string_number(None)
- set variable vBt, value=argument_reporter_string_number(None)
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
  substack:
    - call f %s %s %s %s %s %s
    - call d %s %s
    - set variable vB9, value=$vA_
    - call c %s %s %s %s %s
  substack2:
    - call f %s %s %s %s %s %s
    - call f %s %s %s %s %s %s
    - call d %s %s
    - set variable vB9, value=$vA_
    - call c %s %s %s %s %s

### define C — `bYo`
- define C
- set variable vz$, value="lib"
- set variable vz:, value="0"
- call F
- call m

### define D — `bYs`
- define D
- if condition=equals(operand1=$vz=, operand2="3d")
  substack:
    - set variable vA~, value=data_lengthoflist(lbc)
    - stop None
- set variable vA~, value=data_lengthoflist(l`)
- stop None

### define E %s — `bYt`
- define E %s
- if condition=equals(operand1=$vz=, operand2="3d")
  substack:
    - set variable vBa, value=data_itemoflist(lbc, index=argument_reporter_string_number(None))
    - stop None
- set variable vBa, value=data_itemoflist(l`, index=argument_reporter_string_number(None))
- stop None

### define F — `bYx`
- define F
- delete all of list ld7
- set variable vA0, value="1"
- call D
- set variable vBX, value=$vA~
- repeat times=subtract(num1=add(num1=$vBX, num2="1"), num2="1")
  substack:
    - call E %s
    - set variable vBY, value=$vBa
    - if condition=or(operand1=equals(operand1=$vz;, operand2=""), operand2=contains(string1=$vBY, string2=$vz;))
      substack:
        - add to list ld7, item=$vA0
    - change variable by vA0, value="1"

### define M — `bZO`
- define M
- set variable vz$, value=""
- if condition=equals(operand1=$vbA, operand2="costume")
  substack:
    - set variable vbA, value=""
    - set variable vbv, value="costumes"
    - broadcast broadcast_input=broadcast("@ui tab")
    - stop None
- call m

### define N — `bZT`
- define N
- if condition=greater than(operand1=$vz,, operand2="154")
  substack:
    - if condition=less than(operand1=$vz+, operand2="-150")
      substack:
        - call M
    - stop None
- if condition=greater than(operand1=$vz,, operand2="128")
  substack:
    - if / else condition=less than(operand1=$vz+, operand2="-40")
      substack:
        - ask and wait question="Search"
        - set variable vz;, value=sensing_answer
        - set variable vz:, value="0"
        - call F
        - call m
      substack2:
        - if condition=and(operand1=greater than(operand1=$vz+, operand2="40"), operand2=less than(operand1=$vz+, operand2="206"))
          substack:
            - set variable vz=, value="2d"
            - if condition=greater than(operand1=$vz+, operand2="123")
              substack:
                - set variable vz=, value="3d"
            - set variable vz:, value="0"
            - call F
            - call m
    - stop None
- set variable vA$, value=$vz,
- set variable vA%, value=$vz:
- set variable vA(, value="0"
- repeat until condition=not(operand=mouse down?)
  substack:
    - if condition=greater than(operand1=math function(None, num=subtract(num1=mouse y, num2=$vA$)), operand2="4")
      substack:
        - set variable vA(, value="1"
    - if condition=equals(operand1=$vA(, operand2="1")
      substack:
        - set variable vB%, value=subtract(num1=add(num1=$vA%, num2=mouse y), num2=$vA$)
        - call H
        - set variable vB), value=$vBb
        - set variable vB(, value=$vB)
        - if condition=less than(operand1=$vB%, operand2=$vB()
          substack:
            - set variable vB(, value=$vB%
        - set variable vB$, value=$vB(
        - set variable vB*, value="0"
        - if condition=greater than(operand1=$vB$, operand2=$vB*)
          substack:
            - set variable vB*, value=$vB$
        - set variable vz:, value=$vB*
        - call m
- if condition=equals(operand1=$vA(, operand2="1")
  substack:
    - stop None
- set variable vA), value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ld7), num2="1"), num2="1")
  substack:
    - call G %s
    - if condition=and(operand1=and(operand1=less than(operand1=math function(None, num=subtract(num1=$vz+, num2=$vA3)), operand2="44"), operand2=less than(operand1=$vz,, operand2=$vA4)), operand2=greater than(operand1=$vz,, operand2=subtract(num1=$vA4, num2="88")))
      substack:
        - call O %s
        - stop None
    - change variable by vA), value="1"

### define L — `bZg`
- define L
- call b %s %s %s %s
- set variable vA8, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ld7), num2="1"), num2="1")
  substack:
    - call G %s
    - if condition=and(operand1=less than(operand1=$vA4, operand2="240"), operand2=greater than(operand1=$vA4, operand2="-180"))
      substack:
        - call f %s %s %s %s %s %s
        - call f %s %s %s %s %s %s
        - set variable vA!, value=data_itemoflist(ld7, index=$vA8)
        - if / else condition=equals(operand1=$vz=, operand2="3d")
          substack:
            - call J %s %s %s %s %s
          substack2:
            - call I %s %s %s %s %s
        - call E %s
        - set variable vB!, value=$vBa
        - call e %s %s
        - set variable vB#, value=$vA`
        - set variable vA#, value=$vB#
        - call d %s %s
        - set variable vB!, value=$vA_
        - call c %s %s %s %s %s
    - change variable by vA8, value="1"
- if / else condition=equals(operand1=$vbA, operand2="costume")
  substack:
    - call b %s %s %s %s
  substack2:
    - call b %s %s %s %s
- if / else condition=equals(operand1=$vz;, operand2="")
  substack:
    - call c %s %s %s %s %s
  substack2:
    - call e %s %s
    - set variable vB!, value=$vA`
    - call c %s %s %s %s %s
- if / else condition=equals(operand1=$vz=, operand2="3d")
  substack:
    - call K %s %s %s %s
    - call K %s %s %s %s
  substack2:
    - call K %s %s %s %s
    - call K %s %s %s %s
- call H
- set variable vB!, value=$vBb
- if condition=greater than(operand1=$vB!, operand2="0")
  substack:
    - call f %s %s %s %s %s %s
    - call H
    - set variable vB!, value=$vBb
    - set variable vA9, value=subtract(num1="124", num2=multiply(num1=divide(num1=$vz:, num2=add(num1=$vB!, num2="288")), num2="300"))
    - call H
    - set variable vB!, value=$vBb
    - call f %s %s %s %s %s %s
- if condition=equals(operand1=data_lengthoflist(ld7), operand2="0")
  substack:
    - call c %s %s %s %s %s

### define O %s — `bZ|`
- define O %s
- if condition=equals(operand1=$vbA, operand2="costume")
  substack:
    - set variable vA*, value=add(num1=data_lengthoflist(lbj), num2="1")
    - if / else condition=equals(operand1=$vz=, operand2="3d")
      substack:
        - call S %s
        - set variable vB+, value=$vBc
        - call P %s %s %s
      substack2:
        - call Q %s %s
    - call a %s
    - set variable vB+, value=$vA^
    - call l %s
    - set variable vB,, value=$vA|
    - replace list item lG, index=$vB+, item=subtract(num1=$vB,, num2=subtract(num1=data_lengthoflist(lbj), num2=$vA*))
    - call M
    - stop None
- if / else condition=equals(operand1=$vz=, operand2="3d")
  substack:
    - set variable vA+, value=$vbp
    - change variable by vbp, value="1"
    - call x %s
    - set variable vB+, value=$vA}
    - call w %s %s
    - set variable vA,, value=data_lengthoflist(lz)
    - replace list item lB, index=$vA,, item=pick random(from="-120", to="120")
    - replace list item lC, index=$vA,, item=pick random(from="-80", to="80")
    - call S %s
    - set variable vB+, value=$vBc
    - call P %s %s %s
    - set variable vbo, value=$vA+
  substack2:
    - call R %s
- set variable vz$, value=""
- call m

### when I receive m: — `dJB`
- when I receive m:
- hide
- motion setrotationstyle None
- point in direction direction="90"
- set variable vz$, value=""
- if / else condition=equals(operand1=$vbA, operand2="costume")
  substack:
    - set variable vz=, value=$vbB
    - set variable vz;, value=""
    - call C
  substack2:
    - call m
- forever
  substack:
    - if condition=mouse down?
      substack:
        - call s
        - wait until condition=not(operand=mouse down?)

### when I receive mX — `dJH`
- when I receive mX
- stop None
- hide

### when I receive m; — `dJJ`
- when I receive m;
- delete all of list lz
- delete all of list lA
- delete all of list lB
- delete all of list lC
- delete all of list lD
- delete all of list lE
- delete all of list lF
- delete all of list lG
- delete all of list lH
- delete all of list lbj
- delete all of list lbk
- delete all of list lbl
- delete all of list lbm
- delete all of list lbn
- delete all of list lbo
- delete all of list lbp
- delete all of list lbq
- delete all of list lbr
- delete all of list lbs
- delete all of list lbt
- delete all of list lbb
- delete all of list lbu
- delete all of list lbv
- delete all of list lbw
- delete all of list lbx
- delete all of list lby
- delete all of list lbz
- delete all of list lbA
- delete all of list lbB
- call w %s %s
- call w %s %s
- set variable vbp, value="2"
- set variable vbo, value="1"
- set variable vz*, value="0"
- broadcast and wait broadcast_input=broadcast("@paint default")
- broadcast and wait broadcast_input=broadcast("@init scripts")

### when key pressed None — `dMC`
- when key pressed None
- if condition=equals(operand1=$vbh, operand2="sprites")
  substack:
    - if / else condition=equals(operand1=$vz$, operand2="lib")
      substack:
        - set variable vB., value=subtract(num1=$vz:, num2="48")
        - set variable vB/, value="0"
        - if condition=greater than(operand1=$vB., operand2=$vB/)
          substack:
            - set variable vB/, value=$vB.
        - set variable vz:, value=$vB/
        - call m
      substack2:
        - if condition=and(operand1=less than(operand1=mouse x, operand2="76"), operand2=less than(operand1=mouse y, operand2="94"))
          substack:
            - set variable vB., value=subtract(num1=$vz*, num2="41")
            - set variable vB/, value="0"
            - if condition=greater than(operand1=$vB., operand2=$vB/)
              substack:
                - set variable vB/, value=$vB.
            - set variable vz*, value=$vB/
            - call m

### when key pressed None — `dMP`
- when key pressed None
- if condition=equals(operand1=$vbh, operand2="sprites")
  substack:
    - if / else condition=equals(operand1=$vz$, operand2="lib")
      substack:
        - set variable vB., value=add(num1=$vz:, num2="48")
        - call H
        - set variable vB:, value=$vBb
        - set variable vB/, value=$vB:
        - if condition=less than(operand1=$vB., operand2=$vB/)
          substack:
            - set variable vB/, value=$vB.
        - set variable vz:, value=$vB/
        - call m
      substack2:
        - if condition=and(operand1=less than(operand1=mouse x, operand2="76"), operand2=less than(operand1=mouse y, operand2="94"))
          substack:
            - set variable vB/, value=add(num1=$vz*, num2="41")
            - set variable vB;, value=subtract(num1=math function(None, num=divide(num1=subtract(num1=data_lengthoflist(lz), num2="2"), num2="4")), num2="2")
            - set variable vB=, value="0"
            - if condition=greater than(operand1=$vB;, operand2=$vB=)
              substack:
                - set variable vB=, value=$vB;
            - set variable vB:, value=multiply(num1=$vB=, num2="82")
            - if condition=less than(operand1=$vB/, operand2=$vB:)
              substack:
                - set variable vB:, value=$vB/
            - set variable vB., value=$vB:
            - set variable vB?, value="0"
            - if condition=greater than(operand1=$vB., operand2=$vB?)
              substack:
                - set variable vB?, value=$vB.
            - set variable vz*, value=$vB?
            - call m
