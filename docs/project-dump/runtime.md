# Runtime

- Stage: False
- Blocks: 6306
- Variables: 449
- Lists: 25
- Costumes: 107
- Sounds: 0

Block names and values are kept as exported. This is a readable structural
dump, not executable JavaScript or a translated implementation.

## Scripts and custom blocks

### define bH %s %s %s %s %s — `a!!`
- define bH %s %s %s %s %s
- set variable vhG, value=argument_reporter_string_number(None)
- pen up
- pen setPenColorToColor color=argument_reporter_string_number(None)
- pen setPenSizeTo size=$vhG
- go to x/y x=add(num1=argument_reporter_string_number(None), num2=divide(num1=$vhG, num2="2")), y=argument_reporter_string_number(None)
- pen down
- go to x/y x=subtract(num1=argument_reporter_string_number(None), num2=divide(num1=$vhG, num2="2")), y=argument_reporter_string_number(None)
- pen up

### define bI %s — `a!)`
- define bI %s
- set variable vf2, value=""
- set variable vf3, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
- repeat until condition=not(operand=greater than(operand1=$vf3, operand2="0"))
  substack:
    - if / else condition=equals(operand1=data_itemoflist(lf, index=$vf3), operand2="")
      substack:
        - set variable vf2, value=join text(string1=$vf2, string2=join text(string1=data_itemoflist(lf, index=add(num1=$vf3, num2="5")), string2=" "))
      substack2:
        - set variable vf2, value=join text(string1=$vf2, string2="% ")
    - set variable vf3, value=data_itemoflist(lf, index=add(num1=$vf3, num2="9"))
- set variable vg:, value=$vf2
- stop None

### define bJ — `a!_`
- define bJ
- set variable vf4, value=$vdq
- call bI %s
- set variable vif, value=$vg:
- set variable vf5, value=join text(string1="define ", string2=$vif)
- set variable vf6, value="0"
- set variable vf7, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lV), num2="1"), num2="1")
  substack:
    - if condition=and(operand1=equals(operand1=data_itemoflist(lW, index=$vf7), operand2=$vdY), operand2=equals(operand1=$vf6, operand2="0"))
      substack:
        - if condition=equals(operand1=data_itemoflist(lf, index=add(num1=data_itemoflist(lV, index=$vf7), num2="11")), operand2="194")
          substack:
            - call bI %s
            - set variable vif, value=$vg:
            - if condition=equals(operand1=$vif, operand2=$vf5)
              substack:
                - set variable vf6, value=data_itemoflist(lV, index=$vf7)
    - change variable by vf7, value="1"
- if condition=equals(operand1=$vf6, operand2="0")
  substack:
    - call bf
    - stop None
- set variable vf8, value=add(num1=data_lengthoflist(lbT), num2="1")
- add to list lbT, item="0"
- set variable vf9, value=data_itemoflist(lf, index=add(num1=$vf4, num2="6"))
- set variable vf!, value=data_itemoflist(lf, index=add(num1=$vf6, num2="6"))
- repeat until condition=not(operand=and(operand1=greater than(operand1=$vf9, operand2="0"), operand2=greater than(operand1=$vf!, operand2="0")))
  substack:
    - if condition=not(operand=equals(operand1=data_itemoflist(lf, index=$vf9), operand2=""))
      substack:
        - call L %n
        - add to list lbT, item=data_itemoflist(lf, index=add(num1=$vf!, num2="5"))
        - add to list lbT, item=data_itemoflist(lbQ, index=data_lengthoflist(lbQ))
        - delete item from list lbQ, index=data_lengthoflist(lbQ)
        - replace list item lbT, index=$vf8, item=add(num1=data_itemoflist(lbT, index=$vf8), num2="1")
    - set variable vf9, value=data_itemoflist(lf, index=add(num1=$vf9, num2="9"))
    - set variable vf!, value=data_itemoflist(lf, index=add(num1=$vf!, num2="9"))
- set variable vdq, value=$vf4
- call r %n
- replace list item lbP, index=add(num1=$vdr, num2="2"), item=$vf8
- set variable vdq, value=data_itemoflist(lf, index=add(num1=$vf6, num2="9"))
- replace list item lbP, index=$vdr, item=$vdq

### define bF %s %s — `a!u`
- define bF %s %s
- set variable vd/, value=data_itemnumoflist(l:, item=argument_reporter_string_number(None))
- if condition=and(operand1=equals(operand1=argument_reporter_string_number(None), operand2="1"), operand2=equals(operand1=$vd/, operand2="0"))
  substack:
    - add to list l:, item=argument_reporter_string_number(None)
- if condition=and(operand1=equals(operand1=argument_reporter_string_number(None), operand2="0"), operand2=greater than(operand1=$vd/, operand2="0"))
  substack:
    - delete item from list l:, index=$vd/

### define bG — `a!z`
- define bG
- set variable vfX, value="168"
- set variable vfY, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(l:), num2="1"), num2="1")
  substack:
    - call z %s
    - set variable vfZ, value=""
    - if condition=greater than(operand1=$vdp, operand2="0")
      substack:
        - set variable vfZ, value=data_itemoflist(ln, index=add(num1=$vdp, num2="1"))
    - call T %s
    - set variable vf0, value=$vdW
    - call T %s
    - set variable vid, value=add(num1=$vdW, num2="10")
    - set variable vie, value="26"
    - if condition=greater than(operand1=$vid, operand2=$vie)
      substack:
        - set variable vie, value=$vid
    - set variable vf1, value=$vie
    - call bH %s %s %s %s %s
    - call bH %s %s %s %s %s
    - pen setPenColorToColor color="5000268"
    - pen setPenSizeTo size="1"
    - call S %s %n %n
    - call bH %s %s %s %s %s
    - pen setPenColorToColor color="16777215"
    - pen setPenSizeTo size="1"
    - call S %s %n %n
    - change variable by vfX, value="-22"
    - change variable by vfY, value="1"

### define bN %s %s — `a#(`
- define bN %s %s
- set variable vhH, value=argument_reporter_string_number(None)
- set variable vhI, value=argument_reporter_string_number(None)
- set variable vf., value=data_itemoflist(lbu, index=$vhH)
- set variable vf/, value=data_itemoflist(lbu, index=add(num1=$vhH, num2="1"))
- set variable vf:, value=data_itemoflist(lbu, index=add(num1=$vhH, num2="2"))
- set variable vf;, value=multiply(num1=add(num1=add(num1=multiply(num1=$vf}, num2=$vf.), num2=multiply(num1=$vgb, num2=$vf/)), num2=multiply(num1=$vge, num2=$vf:)), num2=$vhI)
- set variable vf=, value=multiply(num1=add(num1=add(num1=multiply(num1=$vf~, num2=$vf.), num2=multiply(num1=$vgc, num2=$vf/)), num2=multiply(num1=$vgf, num2=$vf:)), num2=$vhI)
- set variable vf:, value=multiply(num1=add(num1=add(num1=multiply(num1=$vga, num2=$vf.), num2=multiply(num1=$vgd, num2=$vf/)), num2=multiply(num1=$vgg, num2=$vf:)), num2=$vhI)
- set variable vf., value=$vf;
- set variable vf/, value=$vf=
- if condition=greater than(operand1=$vhI, operand2="0")
  substack:
    - change variable by vf., value=$vgh
    - change variable by vf/, value=$vgi
    - change variable by vf:, value=$vgj

### define bO %s — `a#=`
- define bO %s
- set variable vhJ, value=argument_reporter_string_number(None)
- set variable vf?, value="0"
- if / else condition=equals(operand1=data_itemoflist(lQ, index=$vhJ), operand2="all around")
  substack:
    - set variable vf?, value=subtract(num1="90", num2=data_itemoflist(lL, index=$vhJ))
  substack2:
    - if condition=and(operand1=equals(operand1=data_itemoflist(lQ, index=$vhJ), operand2="left-right"), operand2=less than(operand1=data_itemoflist(lL, index=$vhJ), operand2="0"))
      substack:
        - set variable vf?, value="180"
- set variable vf@, value=math function(None, num=data_itemoflist(l(, index=$vhJ))
- set variable vf[, value=math function(None, num=data_itemoflist(l(, index=$vhJ))
- set variable vf], value=math function(None, num=data_itemoflist(l%, index=$vhJ))
- set variable vf^, value=math function(None, num=data_itemoflist(l%, index=$vhJ))
- set variable vf_, value=math function(None, num=add(num1=$vf?, num2=$vbF))
- set variable vf`, value=math function(None, num=add(num1=$vf?, num2=$vbF))
- set variable vf{, value=math function(None, num=$vbG)
- set variable vf|, value=math function(None, num=$vbG)
- call bM %s %s %s
- set variable vf}, value=$vf*
- set variable vf~, value=$vf+
- set variable vga, value=$vf,
- call bM %s %s %s
- set variable vgb, value=$vf*
- set variable vgc, value=$vf+
- set variable vgd, value=$vf,
- call bM %s %s %s
- set variable vge, value=$vf*
- set variable vgf, value=$vf+
- set variable vgg, value=$vf,
- set variable vf@, value="1"
- set variable vf[, value="0"
- set variable vf], value="1"
- set variable vf^, value="0"
- set variable vf_, value=math function(None, num=$vbF)
- set variable vf`, value=math function(None, num=$vbF)
- call bM %s %s %s
- set variable vgh, value=$vf*
- set variable vgi, value=$vf+
- set variable vgj, value=add(num1=$vf,, num2="400")
- set variable vgk, value=multiply(num1=data_itemoflist(lM, index=$vhJ), num2="0.4")
- set variable vgl, value="0"
- if condition=greater than(operand1=data_itemoflist(lP, index=$vhJ), operand2="0")
  substack:
    - set variable vgl, value=multiply(num1=round(num=subtract(num1="255", num2=multiply(num1=data_itemoflist(lP, index=$vhJ), num2="2.55"))), num2="16777216")
- replace list item l), index=$vhJ, item="99999"
- replace list item l*, index=$vhJ, item="99999"
- replace list item l+, index=$vhJ, item="-99999"
- replace list item l,, index=$vhJ, item="-99999"
- set variable vgm, value=add(num1=data_itemoflist(lbm, index=data_itemoflist(lO, index=$vhJ)), num2="3")
- replace list item l., index=$vhJ, item=add(num1=data_lengthoflist(lb!), num2="1")
- repeat times=data_itemoflist(lbu, index=subtract(num1=$vgm, num2="1"))
  substack:
    - call bN %s %s
    - set variable vgn, value=$vf.
    - set variable vgo, value=$vf/
    - set variable vgp, value=$vf:
    - set variable vgq, value="0"
    - set variable vgr, value="0"
    - set variable vgs, value="0"
    - repeat times="3"
      substack:
        - call bN %s %s
        - add to list lb8, item=$vf.
        - add to list lb8, item=$vf/
        - add to list lb8, item=$vf:
        - change variable by vgq, value=add(num1=add(num1=multiply(num1=$vgn, num2=$vf.), num2=multiply(num1=$vgo, num2=$vf/)), num2=multiply(num1=$vgp, num2=$vf:))
        - if condition=less than(operand1=$vf:, operand2="20")
          substack:
            - set variable vgr, value="1"
        - change variable by vgs, value="1"
    - set variable vgt, value=subtract(num1=data_lengthoflist(lb8), num2="8")
    - if / else condition=or(operand1=equals(operand1=$vgr, operand2="1"), operand2=and(operand1=greater than(operand1=data_itemoflist(lbu, index=add(num1=$vgm, num2="10")), operand2="1"), operand2=less than(operand1=$vgq, operand2="0")))
      substack:
        - repeat times="9"
          substack:
            - delete item from list lb8, index=data_lengthoflist(lb8)
      substack2:
        - if condition=greater than(operand1=$vgq, operand2="0")
          substack:
            - set variable vgn, value=subtract(num1="0", num2=$vgn)
            - set variable vgo, value=subtract(num1="0", num2=$vgo)
            - set variable vgp, value=subtract(num1="0", num2=$vgp)
        - set variable vgu, value="1"
        - if condition=equals(operand1=operator_mod(num1=data_itemoflist(lbu, index=add(num1=$vgm, num2="10")), num2="2"), operand2="1")
          substack:
            - set variable vig, value=add(num1=add(num1=multiply(num1=$vgn, num2="-0.398"), num2=multiply(num1=$vgo, num2="0.597")), num2=multiply(num1=$vgp, num2="-0.697"))
            - set variable vih, value="0"
            - if condition=greater than(operand1=$vig, operand2=$vih)
              substack:
                - set variable vih, value=$vig
            - set variable vgu, value=add(num1="0.4", num2=multiply(num1="0.6", num2=$vih))
        - set variable vgv, value=data_itemoflist(lbu, index=add(num1=$vgm, num2="9"))
        - add to list lb9, item=add(num1=add(num1=add(num1=multiply(num1=round(num=multiply(num1=math function(None, num=divide(num1=$vgv, num2="65536")), num2=$vgu)), num2="65536"), num2=multiply(num1=round(num=multiply(num1=operator_mod(num1=math function(None, num=divide(num1=$vgv, num2="256")), num2="256"), num2=$vgu)), num2="256")), num2=round(num=multiply(num1=operator_mod(num1=$vgv, num2="256"), num2=$vgu))), num2=$vgl)
        - if / else condition=greater than(operand1=data_itemoflist(lbu, index=add(num1=$vgm, num2="10")), operand2="1")
          substack:
            - call bN %s %s
            - add to list lb!, item=multiply(num1=$vf:, num2="3")
          substack2:
            - add to list lb!, item=add(num1=add(num1=data_itemoflist(lb8, index=add(num1=$vgt, num2="2")), num2=data_itemoflist(lb8, index=add(num1=$vgt, num2="5"))), num2=data_itemoflist(lb8, index=add(num1=$vgt, num2="8")))
        - set variable vgs, value="0"
        - repeat times="3"
          substack:
            - set variable vgw, value=divide(num1=multiply(num1=data_itemoflist(lb8, index=$vgt), num2="400"), num2=data_itemoflist(lb8, index=add(num1=$vgt, num2="2")))
            - set variable vgx, value=divide(num1=multiply(num1=data_itemoflist(lb8, index=add(num1=$vgt, num2="1")), num2="400"), num2=data_itemoflist(lb8, index=add(num1=$vgt, num2="2")))
            - replace list item lb8, index=$vgt, item=$vgw
            - replace list item lb8, index=add(num1=$vgt, num2="1"), item=$vgx
            - if condition=less than(operand1=$vgw, operand2=data_itemoflist(l), index=$vhJ))
              substack:
                - replace list item l), index=$vhJ, item=$vgw
            - if condition=greater than(operand1=$vgw, operand2=data_itemoflist(l+, index=$vhJ))
              substack:
                - replace list item l+, index=$vhJ, item=$vgw
            - if condition=less than(operand1=$vgx, operand2=data_itemoflist(l*, index=$vhJ))
              substack:
                - replace list item l*, index=$vhJ, item=$vgx
            - if condition=greater than(operand1=$vgx, operand2=data_itemoflist(l,, index=$vhJ))
              substack:
                - replace list item l,, index=$vhJ, item=$vgx
            - change variable by vgt, value="3"
            - change variable by vgs, value="1"
    - change variable by vgm, value="17"
- replace list item l/, index=$vhJ, item=subtract(num1=add(num1=data_lengthoflist(lb!), num2="1"), num2=data_itemoflist(l., index=$vhJ))

### define bK %s — `a#B`
- define bK %s
- set variable vf#, value=$vdr
- repeat until condition=not(operand=greater than(operand1=$vf#, operand2="0"))
  substack:
    - set variable vf$, value=data_itemoflist(lbP, index=add(num1=$vf#, num2="1"))
    - if condition=greater than(operand1=$vf$, operand2="0")
      substack:
        - if condition=equals(operand1=data_itemoflist(lf, index=add(num1=data_itemoflist(lbP, index=$vf$), num2="11")), operand2="195")
          substack:
            - set variable vf%, value=data_itemoflist(lbP, index=add(num1=$vf#, num2="2"))
            - set variable vf(, value="0"
            - repeat times=data_itemoflist(lbT, index=$vf%)
              substack:
                - if condition=equals(operand1=data_itemoflist(lbT, index=add(num1=add(num1=$vf%, num2="1"), num2=multiply(num1=$vf(, num2="2"))), operand2=argument_reporter_string_number(None))
                  substack:
                    - set variable vg;, value=data_itemoflist(lbT, index=add(num1=add(num1=$vf%, num2="2"), num2=multiply(num1=$vf(, num2="2")))
                    - stop None
                - change variable by vf(, value="1"
            - set variable vg;, value=""
            - stop None
    - set variable vf#, value=$vf$
- set variable vg;, value=""
- stop None

### define bL — `a#P`
- define bL
- set variable vf), value=data_itemoflist(lbP, index=add(num1=$vdr, num2="2"))
- repeat until condition=not(operand=and(operand1=not(operand=less than(operand1=data_lengthoflist(lbT), operand2=$vf))), operand2=greater than(operand1=$vf), operand2="0")))
  substack:
    - delete item from list lbT, index=data_lengthoflist(lbT)

### define bM %s %s %s — `a#V`
- define bM %s %s %s
- set variable vf*, value=add(num1=multiply(num1=argument_reporter_string_number(None), num2=$vf@), num2=multiply(num1=argument_reporter_string_number(None), num2=$vf[))
- set variable vf+, value=subtract(num1=multiply(num1=argument_reporter_string_number(None), num2=$vf@), num2=multiply(num1=argument_reporter_string_number(None), num2=$vf[))
- set variable vf,, value=add(num1=multiply(num1=$vf+, num2=$vf^), num2=multiply(num1=argument_reporter_string_number(None), num2=$vf]))
- set variable vf+, value=subtract(num1=multiply(num1=$vf+, num2=$vf]), num2=multiply(num1=argument_reporter_string_number(None), num2=$vf^))
- set variable vf-, value=subtract(num1=multiply(num1=$vf*, num2=$vf_), num2=multiply(num1=$vf,, num2=$vf`))
- set variable vf,, value=add(num1=multiply(num1=$vf*, num2=$vf`), num2=multiply(num1=$vf,, num2=$vf_))
- set variable vf*, value=$vf-
- set variable vf-, value=add(num1=multiply(num1=$vf+, num2=$vf{), num2=multiply(num1=$vf,, num2=$vf|))
- set variable vf,, value=subtract(num1=multiply(num1=$vf,, num2=$vf{), num2=multiply(num1=$vf+, num2=$vf|))
- set variable vf+, value=$vf-

### define bQ — `a(D`
- define bQ
- delete all of list lb8
- delete all of list lb9
- delete all of list lb!
- set variable vgy, value="0"
- if condition=equals(operand1=$vbH, operand2="2D")
  substack:
    - set variable vgy, value="1"
    - set variable vgF, value=$vbC
    - set variable vgG, value=$vbD
    - set variable vgH, value=$vbE
    - set variable vgI, value=$vbF
    - set variable vgJ, value=$vbG
    - set variable vbC, value="0"
    - set variable vbD, value="0"
    - set variable vbE, value="0"
    - set variable vbF, value="0"
    - set variable vbG, value="20"
- set variable vgz, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lU), num2="1"), num2="1")
  substack:
    - set variable vgK, value=data_itemoflist(lU, index=$vgz)
    - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=data_itemoflist(lI, index=$vgK), operand2="0"), operand2=equals(operand1=data_itemoflist(lR, index=$vgK), operand2="1")), operand2=equals(operand1=data_itemoflist(lN, index=$vgK), operand2="1")), operand2=greater than(operand1=data_itemoflist(lO, index=$vgK), operand2="0"))
      substack:
        - call bP %s
        - set variable vii, value=$vg=
        - if condition=and(operand1=equals(operand1=$vii, operand2="1"), operand2=less than(operand1=data_itemoflist(lP, index=$vgK), operand2="100"))
          substack:
            - call bO %s
    - change variable by vgz, value="1"
- set variable vgA, value="999999"
- set variable vgB, value="-999999"
- set variable vgC, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lb!), num2="1"), num2="1")
  substack:
    - if condition=less than(operand1=data_itemoflist(lb!, index=$vgC), operand2=$vgA)
      substack:
        - set variable vgA, value=data_itemoflist(lb!, index=$vgC)
    - if condition=greater than(operand1=data_itemoflist(lb!, index=$vgC), operand2=$vgB)
      substack:
        - set variable vgB, value=data_itemoflist(lb!, index=$vgC)
    - change variable by vgC, value="1"
- delete all of list lb#
- delete all of list lb$
- repeat times="256"
  substack:
    - add to list lb#, item="0"
- set variable vgD, value=divide(num1="255.99", num2=add(num1=subtract(num1=$vgB, num2=$vgA), num2="0.0001"))
- set variable vgC, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lb!), num2="1"), num2="1")
  substack:
    - set variable vgE, value=add(num1=math function(None, num=multiply(num1=subtract(num1=data_itemoflist(lb!, index=$vgC), num2=$vgA), num2=$vgD)), num2="1")
    - add to list lb$, item=data_itemoflist(lb#, index=$vgE)
    - replace list item lb#, index=$vgE, item=$vgC
    - change variable by vgC, value="1"
- set variable vgE, value="256"
- repeat until condition=not(operand=greater than(operand1=$vgE, operand2="0"))
  substack:
    - set variable vgC, value=data_itemoflist(lb#, index=$vgE)
    - repeat until condition=not(operand=greater than(operand1=$vgC, operand2="0"))
      substack:
        - pen setPenColorToColor color=data_itemoflist(lb9, index=$vgC)
        - set variable vgL, value=subtract(num1=multiply(num1=$vgC, num2="9"), num2="8")
        - call bR %s %s %s %s %s %s
        - set variable vgC, value=data_itemoflist(lb$, index=$vgC)
    - change variable by vgE, value="-1"
- if condition=equals(operand1=$vgy, operand2="1")
  substack:
    - set variable vbC, value=$vgF
    - set variable vbD, value=$vgG
    - set variable vbE, value=$vgH
    - set variable vbF, value=$vgI
    - set variable vbG, value=$vgJ

### define bP %s — `a(u`
- define bP %s
- if condition=equals(operand1=data_itemoflist(lbl, index=argument_reporter_string_number(None)), operand2="3")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbu, index=data_itemoflist(lbm, index=argument_reporter_string_number(None))), operand2="3m")
      substack:
        - set variable vg=, value="1"
        - stop None
- set variable vg=, value="0"
- stop None

### define bU — `a):`
- define bU
- set variable vgW, value=multiply(num1=$vgW, num2=$vgV)
- change variable by vgX, value="1"
- if condition=or(operand1=not(operand=less than(operand1=multiply(num1=$vgW, num2="2"), operand2=add(num1=$vgR, num2="0.5"))), operand2=not(operand=less than(operand1=$vgX, operand2="10")))
  substack:
    - set variable vgQ, value="1"
    - set variable vgW, value=divide(num1=add(num1=$vgR, num2="0.5"), num2="2")
- set variable viq, value=subtract(num1=$vgW, num2="0.5")
- set variable vir, value="0"
- if condition=greater than(operand1=$viq, operand2=$vir)
  substack:
    - set variable vir, value=$viq
- set variable vgY, value=subtract(num1="1", num2=divide(num1=$vir, num2=$vgR))

### define bS %s %s — `a)J`
- define bS %s %s
- set variable vg?, value=math function(None, num=add(num1=multiply(num1=argument_reporter_string_number(None), num2=argument_reporter_string_number(None)), num2=multiply(num1=argument_reporter_string_number(None), num2=argument_reporter_string_number(None))))
- stop None

### define bT %s %s %s %s %s %s — `a)L`
- define bT %s %s %s %s %s %s
- set variable vhM, value=argument_reporter_string_number(None)
- set variable vhN, value=argument_reporter_string_number(None)
- set variable vhO, value=argument_reporter_string_number(None)
- set variable vhP, value=argument_reporter_string_number(None)
- set variable vhQ, value=argument_reporter_string_number(None)
- set variable vhR, value=argument_reporter_string_number(None)
- call bS %s %s
- set variable vij, value=$vg?
- set variable vgM, value=$vij
- call bS %s %s
- set variable vij, value=$vg?
- set variable vgN, value=$vij
- call bS %s %s
- set variable vij, value=$vg?
- set variable vgO, value=$vij
- set variable vgP, value=add(num1=add(num1=$vgM, num2=$vgN), num2=$vgO)
- set variable vgQ, value="1"
- if condition=less than(operand1=$vgP, operand2="0.05")
  substack:
    - stop None
- set variable vij, value=divide(num1=math function(None, num=subtract(num1=multiply(num1=subtract(num1=$vhM, num2=$vhQ), num2=subtract(num1=$vhP, num2=$vhR)), num2=multiply(num1=subtract(num1=$vhO, num2=$vhR), num2=subtract(num1=$vhN, num2=$vhQ)))), num2=$vgP)
- set variable vik, value="0.02"
- if condition=greater than(operand1=$vij, operand2=$vik)
  substack:
    - set variable vik, value=$vij
- set variable vgR, value=$vik
- set variable vgS, value=divide(num1=add(num1=add(num1=multiply(num1=$vgM, num2=$vhQ), num2=multiply(num1=$vgN, num2=$vhM)), num2=multiply(num1=$vgO, num2=$vhN)), num2=$vgP)
- set variable vgT, value=divide(num1=add(num1=add(num1=multiply(num1=$vgM, num2=$vhR), num2=multiply(num1=$vgN, num2=$vhO)), num2=multiply(num1=$vgO, num2=$vhP)), num2=$vgP)
- call bS %s %s
- set variable vil, value=$vg?
- set variable vik, value=$vil
- call bS %s %s
- set variable vin, value=$vg?
- set variable vim, value=$vin
- if condition=greater than(operand1=$vik, operand2=$vim)
  substack:
    - set variable vim, value=$vik
- set variable vij, value=$vim
- call bS %s %s
- set variable vip, value=$vg?
- set variable vio, value=$vip
- if condition=greater than(operand1=$vij, operand2=$vio)
  substack:
    - set variable vio, value=$vij
- set variable vgU, value=divide(num1=$vgR, num2=$vio)
- set variable vgV, value="3"
- if condition=less than(operand1=$vgU, operand2="0.5")
  substack:
    - set variable vij, value=divide(num1=multiply(num1="0.95", num2=add(num1="1", num2=$vgU)), num2=subtract(num1="1", num2=$vgU))
    - set variable vik, value="1.08"
    - if condition=greater than(operand1=$vij, operand2=$vik)
      substack:
        - set variable vik, value=$vij
    - set variable vgV, value=$vik
- set variable vgW, value=divide(num1="0.6", num2=$vgV)
- set variable vgX, value="0"
- set variable vgQ, value="0"

### define bR %s %s %s %s %s %s — `a)l`
- define bR %s %s %s %s %s %s
- set variable vhK, value=argument_reporter_string_number(None)
- set variable vhL, value=argument_reporter_string_number(None)
- call bT %s %s %s %s %s %s
- repeat until condition=not(operand=equals(operand1=$vgQ, operand2="0"))
  substack:
    - call bU
    - pen setPenSizeTo size=multiply(num1=$vgW, num2="2")
    - go to x/y x=add(num1=$vgS, num2=multiply(num1=subtract(num1=$vhK, num2=$vgS), num2=$vgY)), y=add(num1=$vgT, num2=multiply(num1=subtract(num1=$vhL, num2=$vgT), num2=$vgY))
    - pen down
    - go to x/y x=add(num1=$vgS, num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vgS), num2=$vgY)), y=add(num1=$vgT, num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vgT), num2=$vgY))
    - go to x/y x=add(num1=$vgS, num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vgS), num2=$vgY)), y=add(num1=$vgT, num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vgT), num2=$vgY))
    - go to x/y x=add(num1=$vgS, num2=multiply(num1=subtract(num1=$vhK, num2=$vgS), num2=$vgY)), y=add(num1=$vgT, num2=multiply(num1=subtract(num1=$vhL, num2=$vgT), num2=$vgY))
    - pen up

### define n %n %n %n — `aD-`
- define n %n %n %n
- set variable vdB, value=add(num1=argument_reporter_string_number(None), num2="1")
- repeat times=divide(num1=subtract(num1=argument_reporter_string_number(None), num2=argument_reporter_string_number(None)), num2="4")
  substack:
    - replace list item lm, index=$vdB, item=add(num1=argument_reporter_string_number(None), num2=data_itemoflist(lm, index=$vdB))
    - change variable by vdB, value="4"

### define s %n %s — `aD=`
- define s %n %s
- set variable vis, value=argument_reporter_string_number(None)
- call D %s %b
- set variable vdv, value=data_itemoflist(lm, index=add(num1=$vdA, num2="2"))
- set variable vdu, value=data_itemoflist(lm, index=add(num1=$vdA, num2="1"))
- if / else condition=or(operand1=less than(operand1=$vis, operand2="1"), operand2=greater than(operand1=$vis, operand2=$vdv))
  substack2:
    - delete item from list lm, index=add(num1=$vdu, num2=$vis)
    - insert into list lm, item="", index=add(num1=$vdu, num2=$vdv)
    - replace list item lm, index=add(num1=$vdA, num2="2"), item=subtract(num1=$vdv, num2="1")

### define j — `aDN`
- define j
- if / else condition=equals(operand1=$vds, operand2="69")
  substack:
    - hide
    - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
    - set variable vdz, value="true"
  substack2:
    - if / else condition=equals(operand1=$vds, operand2="66")
      substack:
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
        - call L %n
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
        - call L %n
        - set variable vdv, value=data_itemoflist(lbQ, index="last")
        - delete item from list lbQ, index="last"
        - go to x/y x=data_itemoflist(lbQ, index="last"), y=$vdv
        - call ?
        - delete item from list lbQ, index="last"
        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
        - set variable vdz, value="true"
        - if condition=greater than(operand1=data_lengthoflist(lbS), operand2="0")
          substack:
            - add to list lbS, item=motion_xposition
            - add to list lbS, item=motion_yposition
      substack2:
        - if / else condition=equals(operand1=$vds, operand2="68")
          substack:
            - call k
            - point in direction direction=$vdv
            - set variable vdz, value="true"
          substack2:
            - if / else condition=equals(operand1=$vds, operand2="74")
              substack:
                - call p %b %n
                - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                - call L %n
                - set variable vdB, value=data_itemoflist(lbQ, index="last")
                - delete item from list lbQ, index="last"
                - if / else condition=equals(operand1=$vdD, operand2="last")
                  substack:
                    - call u %s
                    - call o %n %s %s
                  substack2:
                    - if / else condition=equals(operand1=$vdD, operand2="random")
                      substack:
                        - call u %s
                        - call o %n %s %s
                      substack2:
                        - call o %n %s %s
                - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
              substack2:
                - if / else condition=equals(operand1=$vds, operand2="91")
                  substack:
                    - call k
                    - call _ %s
                  substack2:
                    - if / else condition=equals(operand1=$vds, operand2="92")
                      substack:
                        - call k
                        - set variable vdR, value=$vdv
                        - call ] %s
                      substack2:
                        - if / else condition=equals(operand1=$vds, operand2="65")
                          substack:
                            - call k
                            - if / else condition=equals(operand1=$vdv, operand2="mouse-pointer")
                              substack:
                                - motion goto to=motion_goto_menu(None)
                                - call ?
                                - if condition=greater than(operand1=data_lengthoflist(lbS), operand2="0")
                                  substack:
                                    - add to list lbS, item=motion_xposition
                                    - add to list lbS, item=motion_yposition
                            - set variable vdz, value="true"
                          substack2:
                            - if / else condition=equals(operand1=$vds, operand2="95")
                              substack:
                                - call k
                                - if / else condition=equals(operand1=$vdv, operand2="mouse-pointer")
                                  substack:
                                    - point towards towards=motion_pointtowards_menu(None)
                                - set variable vdz, value="true"
                              substack2:
                                - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define S %s %n %n — `aD^`
- define S %s %n %n
- set variable vdS, value=add(num1=math function(None, num=argument_reporter_string_number(None)), num2="6")
- set variable vdT, value="1"
- set x x=subtract(num1=argument_reporter_string_number(None), num2="1")
- call ?
- repeat times=text length(string=argument_reporter_string_number(None))
  substack:
    - switch costume costume=letter of text(letter=$vdT, string=argument_reporter_string_number(None))
    - set variable vdU, value=data_itemoflist(lo, index=looks_costumenumbername(None))
    - switch costume costume=looks_costume(None)
    - if / else condition=equals(operand1=$vdU, operand2="0")
      substack:
        - change x by dx="4"
        - call ?
      substack2:
        - set variable vdV, value="1"
        - repeat times=letter of text(letter="1", string=$vdU)
          substack:
            - change variable by vdV, value="1"
            - if / else condition=equals(operand1=letter of text(letter=$vdV, string=$vdU), operand2="0")
              substack:
                - change variable by vdV, value="1"
                - set y y=add(num1=$vdS, num2="1")
                - call ?
              substack2:
                - set y y=$vdS
                - call ?
                - pen down
                - call @
                - change y by dy=subtract(num1="1", num2=letter of text(letter=$vdV, string=$vdU))
                - call ?
                - pen up
                - call [
                - change variable by vdV, value="1"
            - repeat until condition=equals(operand1=letter of text(letter=$vdV, string=$vdU), operand2="0")
              substack:
                - change y by dy=subtract(num1="-1", num2=letter of text(letter=$vdV, string=$vdU))
                - call ?
                - change variable by vdV, value="1"
                - pen down
                - call @
                - change y by dy=subtract(num1="1", num2=letter of text(letter=$vdV, string=$vdU))
                - call ?
                - pen up
                - call [
                - change variable by vdV, value="1"
            - change x by dx="1"
            - call ?
        - change x by dx="1"
        - call ?
    - change variable by vdT, value="1"

### define a %n — `aD{`
- define a %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- say message=data_itemoflist(lbQ, index="last")
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="102")
  substack:
    - delete item from list lbQ, index="last"
    - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
    - set variable vdz, value="true"
  substack2:
    - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
    - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
    - call L %n
    - call d %n
    - delete item from list lbQ, index="last"

### define b %n — `aD|`
- define b %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vdv, value=data_itemoflist(lbQ, index="last")
- delete item from list lbQ, index="last"
- set variable vdu, value=data_itemoflist(lbQ, index="last")
- delete item from list lbQ, index="last"
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="120")
  substack:
    - call P %s %s
  substack2:
    - call m %s %n
- set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define c %s — `aD}`
- define c %s
- delete item from list lbQ, index="last"
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- if / else condition=less than(operand1=argument_reporter_string_number(None), operand2="floor")
  substack:
    - if / else condition=less than(operand1=argument_reporter_string_number(None), operand2="atan")
      substack:
        - if / else condition=less than(operand1=argument_reporter_string_number(None), operand2="acos")
          substack:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="10 ^")
              substack:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
              substack2:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
          substack2:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="acos")
              substack:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
              substack2:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
      substack2:
        - if / else condition=less than(operand1=argument_reporter_string_number(None), operand2=data_itemoflist(lL, index=$vg_))
          substack:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="atan")
              substack:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
              substack2:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
          substack2:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2=data_itemoflist(lL, index=$vg_))
              substack:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
              substack2:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
  substack2:
    - if / else condition=less than(operand1=argument_reporter_string_number(None), operand2="sqrt")
      substack:
        - if / else condition=less than(operand1=argument_reporter_string_number(None), operand2="log")
          substack:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="floor")
              substack:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
              substack2:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
          substack2:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="log")
              substack:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
              substack2:
                - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
      substack2:
        - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="sqrt")
          substack:
            - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))
          substack2:
            - replace list item lbQ, index="last", item=math function(None, num=data_itemoflist(lbQ, index="last"))

### define d %n — `aD~`
- define d %n
- call r %n
- set variable vdq, value="-102"
- replace list item lbP, index=$vdr, item=$vdq
- replace list item lbP, index=add(num1=$vdr, num2="2"), item=add(num1=timer, num2=argument_reporter_string_number(None))
- set variable vdy, value="wait"

### define g %b %b — `aE(`
- define g %b %b
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- if / else condition=argument_reporter_boolean(None)
  substack:
    - if / else condition=argument_reporter_boolean(None)
      substack:
        - change x by dx=data_itemoflist(lbQ, index="last")
        - call ?
      substack2:
        - change y by dy=data_itemoflist(lbQ, index="last")
        - call ?
  substack2:
    - if / else condition=argument_reporter_boolean(None)
      substack:
        - set x x=data_itemoflist(lbQ, index="last")
        - call ?
      substack2:
        - set y y=data_itemoflist(lbQ, index="last")
        - call ?
- delete item from list lbQ, index="last"
- set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
- set variable vdz, value="true"
- if condition=greater than(operand1=data_lengthoflist(lbS), operand2="0")
  substack:
    - add to list lbS, item=motion_xposition
    - add to list lbS, item=motion_yposition

### define h — `aE;`
- define h
- if / else condition=or(operand1=equals(operand1=$vds, operand2="161"), operand2=equals(operand1=$vds, operand2="164"))
  substack:
    - call g %b %b
  substack2:
    - if / else condition=equals(operand1=$vds, operand2="166")
      substack:
        - call R
        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
      substack2:
        - if / else condition=equals(operand1=$vds, operand2="167")
          substack:
            - call O
            - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
          substack2:
            - if / else condition=equals(operand1=$vds, operand2="168")
              substack:
                - call k
                - call V %n %n %n %s
              substack2:
                - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define f — `aEA`
- define f
- if / else condition=or(operand1=equals(operand1=$vds, operand2="102"), operand2=equals(operand1=$vds, operand2="103"))
  substack:
    - call a %n
    - set variable vdz, value="true"
  substack2:
    - if / else condition=equals(operand1=$vds, operand2="124")
      substack:
        - show
        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
        - set variable vdz, value="true"
      substack2:
        - if / else condition=equals(operand1=$vds, operand2="120")
          substack:
            - call b %n
          substack2:
            - if / else condition=equals(operand1=$vds, operand2="96")
              substack:
                - pen down
                - call @
                - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
                - set variable vdz, value="true"
                - delete item from list lbS, index="all"
                - add to list lbS, item=motion_xposition
                - add to list lbS, item=motion_yposition
              substack2:
                - if / else condition=equals(operand1=$vds, operand2="97")
                  substack:
                    - pen up
                    - call [
                    - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
                    - set variable vdz, value="true"
                    - delete item from list lbS, index="all"
                  substack2:
                    - if / else condition=equals(operand1=$vds, operand2="114")
                      substack:
                        - call p %b %n
                        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                        - call L %n
                        - set variable vdB, value=data_itemoflist(lbQ, index="last")
                        - delete item from list lbQ, index="last"
                        - if / else condition=equals(operand1=$vdC, operand2="last")
                          substack:
                            - call u %s
                            - call t %n %s %s
                          substack2:
                            - if / else condition=equals(operand1=$vdC, operand2="random")
                              substack:
                                - call u %s
                                - call t %n %s %s
                              substack2:
                                - call t %n %s %s
                        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
                      substack2:
                        - if / else condition=equals(operand1=$vds, operand2="115")
                          substack:
                            - call k
                            - call { %s
                          substack2:
                            - if / else condition=equals(operand1=$vds, operand2="116")
                              substack:
                                - call k
                                - call } %s
                              substack2:
                                - if / else condition=equals(operand1=$vds, operand2="117")
                                  substack:
                                    - call k
                                    - if / else condition=equals(operand1=$vdv, operand2="left-right")
                                      substack:
                                        - motion setrotationstyle None
                                      substack2:
                                        - if / else condition=equals(operand1=$vdv, operand2="don't rotate")
                                          substack:
                                            - motion setrotationstyle None
                                          substack2:
                                            - motion setrotationstyle None
                                    - set variable vdz, value="true"
                                  substack2:
                                    - if / else condition=equals(operand1=$vds, operand2="118")
                                      substack:
                                        - call k
                                        - set size size=$vdv
                                        - set variable vdz, value="true"
                                      substack2:
                                        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define e %s — `aEf`
- define e %s
- call z %s
- if / else condition=greater than(operand1=$vdp, operand2="0")
  substack:
    - add to list lbQ, item=data_itemoflist(ln, index=add(num1=$vdp, num2="1"))
  substack2:
    - add to list lbQ, item=""

### define i — `aE}`
- define i
- broadcast broadcast_input=if / else(condition=equals(operand1=$vhp, operand2="171"))

### define k — `aFE`
- define k
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vdv, value=data_itemoflist(lbQ, index="last")
- delete item from list lbQ, index="last"
- set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define l — `aF}`
- define l
- if / else condition=or(operand1=equals(operand1=$vds, operand2="43"), operand2=or(operand1=equals(operand1=$vds, operand2="49"), operand2=or(operand1=equals(operand1=$vds, operand2="51"), operand2=equals(operand1=$vds, operand2="52"))))
  substack:
    - call r %n
    - if condition=equals(operand1=$vds, operand2="49")
      substack:
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
        - call L %n
        - replace list item lbP, index=add(num1=$vdr, num2="2"), item=data_itemoflist(lbQ, index="last")
        - delete item from list lbQ, index="last"
    - call K %s
  substack2:
    - if / else condition=equals(operand1=$vds, operand2="41")
      substack:
        - call r %n
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
        - call L %n
        - set variable vdq, value="-101"
        - replace list item lbP, index=$vdr, item=$vdq
        - replace list item lbP, index=add(num1=$vdr, num2="2"), item=data_itemoflist(lbQ, index="last")
        - delete item from list lbQ, index="last"
        - set variable vdx, value=$vdr
        - broadcast broadcast_input=if / else(condition=equals(operand1=$vfe, operand2="14"))
      substack2:
        - if / else condition=or(operand1=equals(operand1=$vds, operand2="46"), operand2=equals(operand1=$vds, operand2="47"))
          substack:
            - call J %n
          substack2:
            - if / else condition=equals(operand1=$vds, operand2="56")
              substack:
                - call k
                - move steps steps=$vdv
                - call ?
                - set variable vdz, value="true"
                - if condition=greater than(operand1=data_lengthoflist(lbS), operand2="0")
                  substack:
                    - add to list lbS, item=motion_xposition
                    - add to list lbS, item=motion_yposition
              substack2:
                - if / else condition=equals(operand1=$vds, operand2="39")
                  substack:
                    - call p %b %n
                    - if / else condition=equals(operand1=$vdC, operand2="all")
                      substack:
                        - call w %s
                      substack2:
                        - if / else condition=equals(operand1=$vdC, operand2="last")
                          substack:
                            - call u %s
                            - call s %n %s
                          substack2:
                            - call s %n %s
                    - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
                  substack2:
                    - if / else condition=equals(operand1=$vds, operand2="42")
                      substack:
                        - call r %n
                        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
                        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                        - call L %n
                        - set variable vdq, value="-103"
                        - set variable vdv, value=data_itemoflist(lbQ, index="last")
                        - delete item from list lbQ, index="last"
                        - replace list item lbP, index=$vdr, item=$vdq
                        - replace list item lbP, index=add(num1=$vdr, num2="2"), item=$vdv
                        - call q %s %s
                        - if condition=equals(operand1=$vdv, operand2="0")
                          substack:
                            - call K %s
                      substack2:
                        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define q %s %s — `aG(`
- define q %s %s
- add to list lZ, item=argument_reporter_string_number(None)
- add to list l1, item="0"
- add to list l2, item="0"
- add to list l3, item=$vbm
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - add to list l0, item="0"
  substack2:
    - add to list l0, item=join text(string1="w", string2=data_lengthoflist(lZ))
    - replace list item lbP, index=add(num1=$vdr, num2="2"), item=data_lengthoflist(lZ)
- set variable vdv, value="1"

### define r %n — `aG)`
- define r %n
- set variable viw, value=argument_reporter_string_number(None)
- replace list item lbP, index=$viw, item=$vdq
- if / else condition=greater than(operand1=$vdw, operand2="0")
  substack:
    - set variable vdr, value=$vdw
    - set variable vdw, value=data_itemoflist(lbP, index=$vdw)
    - replace list item lbP, index=add(num1=$vdr, num2="1"), item=$viw
  substack2:
    - add to list lbP, item=""
    - set variable vdr, value=data_lengthoflist(lbP)
    - add to list lbP, item=$viw
    - add to list lbP, item=""

### define t %n %s %s — `aG.`
- define t %n %s %s
- set variable viv, value=argument_reporter_string_number(None)
- call D %s %b
- set variable vdv, value=data_itemoflist(lm, index=add(num1=$vdA, num2="2"))
- if / else condition=or(operand1=less than(operand1=$viv, operand2="1"), operand2=greater than(operand1=$viv, operand2=$vdv))
  substack2:
    - replace list item lm, index=add(num1=data_itemoflist(lm, index=add(num1=$vdA, num2="1")), num2=$viv), item=argument_reporter_string_number(None)

### define u %s — `aG=`
- define u %s
- call D %s %b
- set variable vdv, value=data_itemoflist(lm, index=add(num1=$vdA, num2="2"))

### define m %s %n — `aGE`
- define m %s %n
- call z %s
- if / else condition=greater than(operand1=$vdp, operand2="0")
  substack:
    - replace list item ln, index=add(num1=$vdp, num2="1"), item=add(num1=data_itemoflist(ln, index=add(num1=$vdp, num2="1")), num2=argument_reporter_string_number(None))
  substack2:
    - add to list ln, item=argument_reporter_string_number(None)
    - add to list ln, item=add(num1="", num2=argument_reporter_string_number(None))

### define o %n %s %s — `aGI`
- define o %n %s %s
- set variable viu, value=argument_reporter_string_number(None)
- call D %s %b
- set variable vdv, value=add(num1=data_itemoflist(lm, index=add(num1=$vdA, num2="2")), num2="1")
- set variable vdu, value=data_itemoflist(lm, index=add(num1=$vdA, num2="1"))
- if / else condition=or(operand1=less than(operand1=$viu, operand2="1"), operand2=greater than(operand1=$viu, operand2=$vdv))
  substack2:
    - if condition=greater than(operand1=$vdv, operand2=data_itemoflist(lm, index=add(num1=$vdA, num2="3")))
      substack:
        - replace list item lm, index=add(num1=$vdA, num2="3"), item=add(num1="10", num2=data_itemoflist(lm, index=add(num1=$vdA, num2="3")))
        - call n %n %n %n
        - repeat times="10"
          substack:
            - insert into list lm, item="", index=add(num1=$vdu, num2=$vdv)
    - delete item from list lm, index=add(num1=$vdu, num2=$vdv)
    - insert into list lm, item=argument_reporter_string_number(None), index=add(num1=$vdu, num2=$viu)
    - replace list item lm, index=add(num1=$vdA, num2="2"), item=$vdv

### define p %b %n — `aGT`
- define p %b %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
- if condition=argument_reporter_boolean(None)
  substack:
    - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vdD, value=data_itemoflist(lbQ, index="last")
- delete item from list lbQ, index="last"
- set variable vdC, value=data_itemoflist(lbQ, index="last")
- delete item from list lbQ, index="last"

### define v %s %s — `aG[`
- define v %s %s
- call D %s %b
- set variable vdv, value=data_itemoflist(lm, index=add(num1=$vdA, num2="1"))
- repeat times=data_itemoflist(lm, index=add(num1=$vdA, num2="2"))
  substack:
    - change variable by vdv, value="1"
    - if condition=equals(operand1=data_itemoflist(lm, index=$vdv), operand2=argument_reporter_string_number(None))
      substack:
        - change variable by vdv, value=subtract(num1="0", num2=data_itemoflist(lm, index=add(num1=$vdA, num2="1")))
        - stop None
- set variable vdv, value="0"

### define w %s — `aG|`
- define w %s
- call D %s %b
- replace list item lm, index=add(num1=$vdA, num2="2"), item="0"

### define x — `aG~`
- define x
- call ;
- delete item from list lbO, index=$vdo
- set variable vdB, value=data_itemoflist(lbO, index=$vdo)
- delete item from list lbO, index=$vdo
- delete item from list lbO, index=$vdo
- if condition=greater than(operand1=$vdB, operand2="")
  substack:
    - set variable vdC, value="2"
    - repeat times=divide(num1=data_lengthoflist(lbO), num2="3")
      substack:
        - if condition=equals(operand1=data_itemoflist(lbO, index=$vdC), operand2=$vdB)
          substack:
            - stop None
        - change variable by vdC, value="3"
    - set variable vdC, value="1"
    - repeat times=divide(num1=data_lengthoflist(lbO), num2="3")
      substack:
        - set variable vdr, value=data_itemoflist(lbO, index=$vdC)
        - if condition=equals(operand1=data_itemoflist(lbP, index=$vdr), operand2="-103")
          substack:
            - if condition=equals(operand1=data_itemoflist(lbP, index=add(num1=$vdr, num2="2")), operand2=$vdB)
              substack:
                - replace list item lbP, index=$vdr, item="-100"
        - change variable by vdC, value="3"

### define C %s %s — `aH%`
- define C %s %s
- call D %s %b
- set variable vdv, value=add(num1=data_itemoflist(lm, index=add(num1=$vdA, num2="2")), num2="1")
- set variable vdu, value=add(num1=data_itemoflist(lm, index=add(num1=$vdA, num2="1")), num2=$vdv)
- if condition=greater than(operand1=$vdv, operand2=data_itemoflist(lm, index=add(num1=$vdA, num2="3")))
  substack:
    - replace list item lm, index=add(num1=$vdA, num2="3"), item=add(num1="10", num2=data_itemoflist(lm, index=add(num1=$vdA, num2="3")))
    - call n %n %n %n
    - repeat times="10"
      substack:
        - insert into list lm, item="", index=$vdu
- replace list item lm, index=$vdu, item=argument_reporter_string_number(None)
- replace list item lm, index=add(num1=$vdA, num2="2"), item=$vdv

### define D %s %b — `aH=`
- define D %s %b
- set variable vdA, value="2"
- repeat times=divide(num1=subtract(num1=data_itemoflist(lm, index="1"), num2="2"), num2="4")
  substack:
    - set variable vdu, value=data_itemoflist(lm, index=$vdA)
    - if condition=equals(operand1=$vdu, operand2=argument_reporter_string_number(None))
      substack:
        - stop None
    - change variable by vdA, value="4"
- if / else condition=argument_reporter_boolean(None)
  substack:
    - set variable vdA, value="0"
  substack2:
    - call n %n %n %n
    - replace list item lm, index="1", item=add(num1="4", num2=data_itemoflist(lm, index="1"))
    - insert into list lm, item="10", index=$vdA
    - insert into list lm, item="0", index=$vdA
    - insert into list lm, item=add(num1=data_lengthoflist(lm), num2="2"), index=$vdA
    - insert into list lm, item=argument_reporter_string_number(None), index=$vdA
    - repeat times="10"
      substack:
        - add to list lm, item=""

### define A %s — `aHA`
- define A %s
- call D %s %b
- set variable vdv, value=data_itemoflist(lm, index=add(num1=$vdA, num2="1"))
- repeat times=data_itemoflist(lm, index=add(num1=$vdA, num2="3"))
  substack:
    - delete item from list lm, index=$vdv
- call n %n %n %n
- call n %n %n %n
- delete item from list lm, index=$vdA
- delete item from list lm, index=$vdA
- delete item from list lm, index=$vdA
- delete item from list lm, index=$vdA
- replace list item lm, index="1", item=subtract(num1=data_itemoflist(lm, index="1"), num2="4")

### define B %s — `aHL`
- define B %s
- call D %s %b
- set variable vdB, value=data_itemoflist(lm, index=add(num1=$vdA, num2="1"))
- repeat times=data_itemoflist(lm, index=add(num1=$vdA, num2="2"))
  substack:
    - change variable by vdB, value="1"
    - add to list lbR, item=data_itemoflist(lm, index=$vdB)
- set variable vdv, value=list(lbR)
- delete item from list lbR, index="all"

### define y %n %s — `aHm`
- define y %n %s
- set variable vit, value=argument_reporter_string_number(None)
- call D %s %b
- set variable vdv, value=data_itemoflist(lm, index=add(num1=$vdA, num2="2"))
- if / else condition=or(operand1=less than(operand1=$vit, operand2="1"), operand2=greater than(operand1=$vit, operand2=$vdv))
  substack:
    - set variable vdv, value=""
  substack2:
    - set variable vdv, value=data_itemoflist(lm, index=add(num1=data_itemoflist(lm, index=add(num1=$vdA, num2="1")), num2=$vit))

### define z %s — `aHs`
- define z %s
- set variable vdp, value=subtract(num1=data_lengthoflist(ln), num2="1")
- repeat times=divide(num1=data_lengthoflist(ln), num2="2")
  substack:
    - if condition=equals(operand1=data_itemoflist(ln, index=$vdp), operand2=argument_reporter_string_number(None))
      substack:
        - stop None
    - change variable by vdp, value="-2"

### define E — `aH~`
- define E
- if / else condition=equals(operand1=$vds, operand2="134")
  substack:
    - repeat until condition=less than(operand1=$vdr, operand2="1")
      substack:
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
        - call L %n
        - if / else condition=equals(operand1=data_itemoflist(lbQ, index="last"), operand2="all")
          substack:
            - delete item from list lbO, index="all"
            - set variable vdr, value="0"
            - set variable vdq, value="0"
          substack2:
            - delete item from list lbQ, index="last"
            - set variable vdv, value=data_itemoflist(lbP, index=add(num1=$vdr, num2="1"))
            - call Q %n
            - set variable vdr, value=$vdv
  substack2:
    - if / else condition=equals(operand1=$vds, operand2="151")
      substack:
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
        - call L %n
        - call d %n
        - delete item from list lbQ, index="last"
      substack2:
        - if / else condition=equals(operand1=$vds, operand2="147")
          substack:
            - call k
            - turn clockwise degrees=$vdv
            - set variable vdz, value="true"
          substack2:
            - if / else condition=equals(operand1=$vds, operand2="148")
              substack:
                - call k
                - turn counterclockwise degrees=$vdv
                - set variable vdz, value="true"
              substack2:
                - if / else condition=equals(operand1=$vds, operand2="156")
                  substack:
                    - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
                  substack2:
                    - if / else condition=equals(operand1=$vds, operand2="129")
                      substack:
                        - stamp
                        - set variable vdz, value="true"
                        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
                      substack2:
                        - if / else condition=equals(operand1=$vds, operand2="152")
                          substack:
                            - call r %n
                            - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="7"))
                            - replace list item lbP, index=$vdr, item=$vdq
                            - set variable vdF, value=add(num1=data_itemoflist(lbO, index=add(num1=$vdo, num2="2")), num2="1")
                            - replace list item lbO, index=add(num1=$vdo, num2="2"), item=$vdF
                          substack2:
                            - if / else condition=equals(operand1=$vds, operand2="142")
                              substack:
                                - set variable vdL, value=timer
                                - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
                              substack2:
                                - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define F — `aIG`
- define F
- set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define G %n %s — `aIK`
- define G %n %s
- if / else condition=greater than(operand1=$vdw, operand2="0")
  substack:
    - set variable vdB, value=$vdw
    - set variable vdw, value=data_itemoflist(lbP, index=$vdw)
    - replace list item lbP, index=$vdB, item=argument_reporter_string_number(None)
    - replace list item lbP, index=add(num1=$vdB, num2="1"), item="0"
  substack2:
    - add to list lbP, item=argument_reporter_string_number(None)
    - set variable vdB, value=data_lengthoflist(lbP)
    - add to list lbP, item="0"
    - add to list lbP, item=""
- if / else condition=greater than(operand1=timer, operand2=$vdE)
  substack:
    - insert into list lbO, item=$vdB, index="1"
    - insert into list lbO, item=argument_reporter_string_number(None), index="2"
    - insert into list lbO, item="0", index="3"
    - change variable by vdo, value="3"
  substack2:
    - add to list lbO, item=$vdB
    - add to list lbO, item=argument_reporter_string_number(None)
    - add to list lbO, item="0"

### define H %n %n — `aIS`
- define H %n %n
- set variable vdy, value=""
- repeat until condition=or(operand1=greater than(operand1=$vdy, operand2=""), operand2=less than(operand1=$vdr, operand2="1"))
  substack:
    - if / else condition=less than(operand1=$vdq, operand2="1")
      substack:
        - if condition=less than(operand1=$vdq, operand2="-100")
          substack:
            - if / else condition=equals(operand1=$vdq, operand2="-101")
              substack:
                - if condition=greater than(operand1=$vdx, operand2="0")
                  substack:
                    - set variable vdy, value="wait"
                    - stop None
              substack2:
                - if / else condition=equals(operand1=$vdq, operand2="-102")
                  substack:
                    - if condition=less than(operand1=timer, operand2=data_itemoflist(lbP, index=add(num1=$vdr, num2="2")))
                      substack:
                        - set variable vdy, value="wait"
                        - stop None
                  substack2:
                    - call =
                    - if condition=equals(operand1=$vdy, operand2="wait")
                      substack:
                        - stop None
        - if condition=greater than(operand1=$vdr, operand2="0")
          substack:
            - if / else condition=greater than(operand1=$vdF, operand2="0")
              substack:
                - if / else condition=greater than(operand1=timer, operand2=argument_reporter_string_number(None))
                  substack:
                    - call K %s
                  substack2:
                    - call K %s
              substack2:
                - if / else condition=greater than(operand1=timer, operand2=argument_reporter_string_number(None))
                  substack:
                    - call K %s
                  substack2:
                    - call K %s
        - if condition=less than(operand1=$vdr, operand2="1")
          substack:
            - stop None
      substack2:
        - set variable vds, value=data_itemoflist(lf, index=add(num1=$vdq, num2="11"))
        - if / else condition=data_listcontainsitem(lb6, item=$vds)
          substack:
            - call bi
          substack2:
            - if / else condition=less than(operand1=$vds, operand2="128")
              substack:
                - if / else condition=less than(operand1=$vds, operand2="64")
                  substack:
                    - if / else condition=less than(operand1=$vds, operand2="32")
                      substack:
                        - call I
                      substack2:
                        - call l
                  substack2:
                    - if / else condition=less than(operand1=$vds, operand2="96")
                      substack:
                        - call j
                      substack2:
                        - call f
              substack2:
                - if / else condition=less than(operand1=$vds, operand2="192")
                  substack:
                    - if / else condition=less than(operand1=$vds, operand2="160")
                      substack:
                        - call E
                      substack2:
                        - call h
                  substack2:
                    - if / else condition=less than(operand1=$vds, operand2="224")
                      substack:
                        - call F

### define I — `aIZ`
- define I
- if / else condition=equals(operand1=$vds, operand2="23")
  substack:
    - call b %n
  substack2:
    - if / else condition=or(operand1=equals(operand1=$vds, operand2="25"), operand2=equals(operand1=$vds, operand2="26"))
      substack:
        - call g %b %b
      substack2:
        - if / else condition=equals(operand1=$vds, operand2="27")
          substack:
            - call ba
            - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
            - set variable vdz, value="true"
          substack2:
            - if / else condition=equals(operand1=$vds, operand2="13")
              substack:
                - call p %b %n
                - call C %s %s
                - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
              substack2:
                - if / else condition=equals(operand1=$vds, operand2="16")
                  substack:
                    - call k
                    - call q %s %s
                  substack2:
                    - if / else condition=equals(operand1=$vds, operand2="18")
                      substack:
                        - call k
                        - call | %s
                      substack2:
                        - if / else condition=equals(operand1=$vds, operand2="19")
                          substack:
                            - call k
                            - call ~ %s
                          substack2:
                            - if / else condition=equals(operand1=$vds, operand2="20")
                              substack:
                                - call k
                                - set variable vdR, value=$vdv
                                - call ^ %s
                              substack2:
                                - if / else condition=equals(operand1=$vds, operand2="21")
                                  substack:
                                    - call k
                                    - change size by change=$vdv
                                    - set variable vdz, value="true"
                                  substack2:
                                    - if / else condition=equals(operand1=$vds, operand2="15")
                                      substack:
                                        - bounce on edge
                                        - call ?
                                        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
                                        - set variable vdz, value="true"
                                      substack2:
                                        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define J %n — `aI]`
- define J %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- if / else condition=equals(operand1=data_itemoflist(lbQ, index="last"), operand2="true")
  substack:
    - call r %n
    - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="7"))
    - replace list item lbP, index=$vdr, item=$vdq
  substack2:
    - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="47")
      substack:
        - call r %n
        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="8"))
        - replace list item lbP, index=$vdr, item=$vdq
      substack2:
        - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
- delete item from list lbQ, index="last"

### define L %n — `aJU`
- define L %n
- if condition=less than(operand1=argument_reporter_string_number(None), operand2="1")
  substack:
    - add to list lbQ, item=""
    - stop None
- set variable vds, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="11"))
- if condition=data_listcontainsitem(lb7, item=$vds)
  substack:
    - call bo %s
    - stop None
- if condition=less than(operand1=$vds, operand2="1")
  substack:
    - add to list lbQ, item=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="5"))
    - stop None
- if / else condition=less than(operand1=$vds, operand2="128")
  substack:
    - if / else condition=less than(operand1=$vds, operand2="64")
      substack:
        - if / else condition=less than(operand1=$vds, operand2="32")
          substack:
            - if condition=less than(operand1=$vds, operand2="11")
              substack:
                - call M %n %n
                - set variable vdt, value=argument_reporter_string_number(None)
                - stop None
            - if condition=equals(operand1=$vds, operand2="12")
              substack:
                - add to list lbQ, item=$vdI
                - stop None
            - if condition=equals(operand1=$vds, operand2="31")
              substack:
                - set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
                - call L %n
                - call c %s
                - set variable vdt, value=argument_reporter_string_number(None)
                - stop None
          substack2:
            - if condition=equals(operand1=$vds, operand2="32")
              substack:
                - set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
                - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                - call L %n
                - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                - call L %n
                - set variable vdt, value=data_itemoflist(lbQ, index="last")
                - delete item from list lbQ, index="last"
                - replace list item lbQ, index="last", item=join text(string1=data_itemoflist(lbQ, index="last"), string2=$vdt)
                - set variable vdt, value=argument_reporter_string_number(None)
                - stop None
            - if condition=equals(operand1=$vds, operand2="33")
              substack:
                - call B %s
                - add to list lbQ, item=$vdv
                - stop None
            - if condition=equals(operand1=$vds, operand2="59")
              substack:
                - call p %b %n
                - if / else condition=equals(operand1=$vdC, operand2="last")
                  substack:
                    - call u %s
                    - call y %n %s
                  substack2:
                    - if / else condition=equals(operand1=$vdC, operand2="random")
                      substack:
                        - call u %s
                        - call y %n %s
                      substack2:
                        - call y %n %s
                - add to list lbQ, item=$vdv
                - set variable vdt, value=argument_reporter_string_number(None)
                - stop None
            - if condition=equals(operand1=$vds, operand2="62")
              substack:
                - add to list lbQ, item=sensing_username
                - set variable vdt, value=argument_reporter_string_number(None)
                - stop None
      substack2:
        - if / else condition=less than(operand1=$vds, operand2="96")
          substack:
            - if / else condition=less than(operand1=$vds, operand2="80")
              substack:
                - if condition=equals(operand1=$vds, operand2="67")
                  substack:
                    - add to list lbQ, item=motion_direction
                    - stop None
                - if condition=equals(operand1=$vds, operand2="77")
                  substack:
                    - set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
                    - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                    - call L %n
                    - replace list item lbQ, index="last", item=key pressed?(key_option=data_itemoflist(lbQ, index="last"))
                    - set variable vdt, value=argument_reporter_string_number(None)
                    - stop None
                - if condition=equals(operand1=$vds, operand2="78")
                  substack:
                    - call p %b %n
                    - add to list lbQ, item=letter of text(letter=$vdC, string=$vdD)
                    - set variable vdt, value=argument_reporter_string_number(None)
                    - stop None
                - if condition=equals(operand1=$vds, operand2="79")
                  substack:
                    - set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
                    - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                    - call L %n
                    - call u %s
                    - replace list item lbQ, index="last", item=$vdv
                    - set variable vdt, value=argument_reporter_string_number(None)
                    - stop None
              substack2:
                - if condition=equals(operand1=$vds, operand2="80")
                  substack:
                    - call p %b %n
                    - call v %s %s
                    - if / else condition=greater than(operand1=$vdv, operand2="0")
                      substack:
                        - add to list lbQ, item="true"
                      substack2:
                        - add to list lbQ, item="false"
                    - set variable vdt, value=argument_reporter_string_number(None)
                    - stop None
                - if condition=equals(operand1=$vds, operand2="83")
                  substack:
                    - add to list lbQ, item=mouse down?
                    - stop None
                - if condition=equals(operand1=$vds, operand2="84")
                  substack:
                    - add to list lbQ, item=mouse x
                    - stop None
                - if condition=equals(operand1=$vds, operand2="85")
                  substack:
                    - add to list lbQ, item=mouse y
                    - stop None
                - if condition=equals(operand1=$vds, operand2="88")
                  substack:
                    - set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
                    - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                    - call L %n
                    - if / else condition=equals(operand1=data_itemoflist(lbQ, index="last"), operand2="true")
                      substack:
                        - replace list item lbQ, index="last", item="false"
                      substack2:
                        - replace list item lbQ, index="last", item="true"
                    - set variable vdt, value=argument_reporter_string_number(None)
                    - stop None
          substack2:
            - if condition=equals(operand1=$vds, operand2="98")
              substack:
                - call p %b %n
                - add to list lbQ, item=pick random(from=$vdC, to=$vdD)
                - set variable vdt, value=argument_reporter_string_number(None)
                - stop None
            - if condition=equals(operand1=$vds, operand2="99")
              substack:
                - set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
                - call L %n
                - set variable vdt, value=data_itemoflist(lbQ, index="last")
                - delete item from list lbQ, index="last"
                - call e %s
                - set variable vdt, value=argument_reporter_string_number(None)
                - stop None
            - if condition=equals(operand1=$vds, operand2="101")
              substack:
                - set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
                - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                - call L %n
                - replace list item lbQ, index="last", item=round(num=data_itemoflist(lbQ, index="last"))
                - set variable vdt, value=argument_reporter_string_number(None)
                - stop None
  substack2:
    - if / else condition=less than(operand1=$vds, operand2="160")
      substack:
        - if condition=equals(operand1=$vds, operand2="136")
          substack:
            - set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
            - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
            - call L %n
            - replace list item lbQ, index="last", item=text length(string=data_itemoflist(lbQ, index="last"))
            - set variable vdt, value=argument_reporter_string_number(None)
            - stop None
        - if condition=equals(operand1=$vds, operand2="140")
          substack:
            - set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
            - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
            - call L %n
            - set variable vdB, value=data_itemoflist(lbQ, index="last")
            - if / else condition=equals(operand1=$vdB, operand2="year")
              substack:
                - replace list item lbQ, index="last", item=sensing_current(None)
              substack2:
                - if / else condition=equals(operand1=$vdB, operand2="month")
                  substack:
                    - replace list item lbQ, index="last", item=sensing_current(None)
                  substack2:
                    - if / else condition=equals(operand1=$vdB, operand2="date")
                      substack:
                        - replace list item lbQ, index="last", item=sensing_current(None)
                      substack2:
                        - if / else condition=equals(operand1=$vdB, operand2="day of week")
                          substack:
                            - replace list item lbQ, index="last", item=sensing_current(None)
                          substack2:
                            - if / else condition=equals(operand1=$vdB, operand2="hour")
                              substack:
                                - replace list item lbQ, index="last", item=sensing_current(None)
                              substack2:
                                - if / else condition=equals(operand1=$vdB, operand2="minute")
                                  substack:
                                    - replace list item lbQ, index="last", item=sensing_current(None)
                                  substack2:
                                    - replace list item lbQ, index="last", item=sensing_current(None)
            - set variable vdt, value=argument_reporter_string_number(None)
            - stop None
        - if condition=equals(operand1=$vds, operand2="141")
          substack:
            - add to list lbQ, item=subtract(num1=timer, num2=$vdL)
            - stop None
      substack2:
        - if condition=equals(operand1=$vds, operand2="160")
          substack:
            - add to list lbQ, item=motion_xposition
            - stop None
        - if condition=equals(operand1=$vds, operand2="163")
          substack:
            - add to list lbQ, item=motion_yposition
            - stop None
        - if condition=equals(operand1=$vds, operand2="169")
          substack:
            - set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
            - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
            - call L %n
            - call T %s
            - replace list item lbQ, index="last", item=$vdW
            - set variable vdt, value=argument_reporter_string_number(None)
            - stop None
- add to list lbQ, item=""

### define K %s — `aJe`
- define K %s
- set variable vdv, value=data_itemoflist(lbP, index=add(num1=$vdr, num2="1"))
- if condition=less than(operand1=$vdv, operand2="1")
  substack:
    - call Q %n
    - set variable vdr, value="0"
    - set variable vdq, value="0"
    - stop None
- set variable vdq, value=data_itemoflist(lbP, index=$vdv)
- if condition=less than(operand1=$vdq, operand2="-99")
  substack:
    - call Q %n
    - set variable vdr, value=$vdv
    - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
    - stop None
- set variable vds, value=data_itemoflist(lf, index=add(num1=$vdq, num2="11"))
- if / else condition=equals(operand1=$vds, operand2="43")
  substack:
    - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="7"))
    - replace list item lbP, index=$vdr, item=$vdq
    - set variable vdy, value=argument_reporter_string_number(None)
    - stop None
  substack2:
    - if / else condition=equals(operand1=$vds, operand2="49")
      substack:
        - set variable vdu, value=data_itemoflist(lbP, index=add(num1=$vdr, num2="2"))
        - if / else condition=less than(operand1=$vdu, operand2="1")
          substack:
            - call Q %n
            - set variable vdr, value=$vdv
            - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
          substack2:
            - replace list item lbP, index=add(num1=$vdr, num2="2"), item=subtract(num1=$vdu, num2="1")
            - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="7"))
            - replace list item lbP, index=$vdr, item=$vdq
        - set variable vdy, value=argument_reporter_string_number(None)
        - stop None
      substack2:
        - if / else condition=or(operand1=equals(operand1=$vds, operand2="51"), operand2=equals(operand1=$vds, operand2="52"))
          substack:
            - set variable vdy, value=argument_reporter_string_number(None)
            - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
            - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
            - call L %n
            - if / else condition=equals(operand1=data_itemoflist(lbQ, index="last"), operand2="true")
              substack:
                - set variable vdv, value=data_itemoflist(lbP, index=add(num1=$vdr, num2="1"))
                - call Q %n
                - set variable vdr, value=$vdv
                - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
              substack2:
                - if / else condition=equals(operand1=data_itemoflist(lf, index=add(num1=$vdq, num2="11")), operand2="51")
                  substack:
                    - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="7"))
                    - replace list item lbP, index=$vdr, item=$vdq
                  substack2:
                    - set variable vdq, value="-100"
                    - replace list item lbP, index=$vdr, item=$vdq
                    - set variable vdy, value="wait"
            - delete item from list lbQ, index="last"
            - stop None
          substack2:
            - if / else condition=equals(operand1=$vds, operand2="152")
              substack:
                - call Q %n
                - set variable vdr, value=$vdv
                - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))
                - set variable vdF, value=subtract(num1=data_itemoflist(lbO, index=add(num1=$vdo, num2="2")), num2="1")
                - replace list item lbO, index=add(num1=$vdo, num2="2"), item=$vdF
              substack2:
                - if condition=equals(operand1=$vds, operand2="195")
                  substack:
                    - call bL
                - if condition=or(operand1=equals(operand1=$vds, operand2="103"), operand2=equals(operand1=$vds, operand2="139"))
                  substack:
                    - say message=""
                - call Q %n
                - set variable vdr, value=$vdv
                - set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define M %n %n — `aKT`
- define M %n %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
- call L %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vdt, value=data_itemoflist(lbQ, index="last")
- delete item from list lbQ, index="last"
- if / else condition=less than(operand1=argument_reporter_string_number(None), operand2="9")
  substack:
    - if / else condition=less than(operand1=argument_reporter_string_number(None), operand2="5")
      substack:
        - if / else condition=less than(operand1=argument_reporter_string_number(None), operand2="3")
          substack:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
              substack:
                - replace list item lbQ, index="last", item=subtract(num1=data_itemoflist(lbQ, index="last"), num2=$vdt)
              substack2:
                - replace list item lbQ, index="last", item=multiply(num1=data_itemoflist(lbQ, index="last"), num2=$vdt)
          substack2:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="3")
              substack:
                - replace list item lbQ, index="last", item=divide(num1=data_itemoflist(lbQ, index="last"), num2=$vdt)
              substack2:
                - replace list item lbQ, index="last", item=and(operand1=equals(operand1=data_itemoflist(lbQ, index="last"), operand2="true"), operand2=equals(operand1=$vdt, operand2="true"))
      substack2:
        - if / else condition=less than(operand1=argument_reporter_string_number(None), operand2="7")
          substack:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="5")
              substack:
                - replace list item lbQ, index="last", item=operator_mod(num1=data_itemoflist(lbQ, index="last"), num2=$vdt)
              substack2:
                - replace list item lbQ, index="last", item=add(num1=data_itemoflist(lbQ, index="last"), num2=$vdt)
          substack2:
            - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="7")
              substack:
                - replace list item lbQ, index="last", item=less than(operand1=data_itemoflist(lbQ, index="last"), operand2=$vdt)
              substack2:
                - replace list item lbQ, index="last", item=equals(operand1=data_itemoflist(lbQ, index="last"), operand2=$vdt)
  substack2:
    - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="9")
      substack:
        - replace list item lbQ, index="last", item=greater than(operand1=data_itemoflist(lbQ, index="last"), operand2=$vdt)
      substack2:
        - replace list item lbQ, index="last", item=or(operand1=equals(operand1=data_itemoflist(lbQ, index="last"), operand2="true"), operand2=equals(operand1=$vdt, operand2="true"))

### define T %s — `aL-`
- define T %s
- set variable vdT, value="1"
- set variable vdW, value="0"
- repeat times=text length(string=argument_reporter_string_number(None))
  substack:
    - switch costume costume=letter of text(letter=$vdT, string=argument_reporter_string_number(None))
    - set variable vdU, value=data_itemoflist(lo, index=looks_costumenumbername(None))
    - switch costume costume=looks_costume(None)
    - if / else condition=equals(operand1=$vdU, operand2="0")
      substack:
        - change variable by vdW, value="4"
      substack2:
        - change variable by vdW, value=add(num1=letter of text(letter="1", string=$vdU), num2="1")
    - change variable by vdT, value="1"

### define U — `aL@`
- define U
- delete item from list lbQ, index="all"
- set variable vdo, value="1"
- set variable vdE, value=add(num1=timer, num2="0.03")
- repeat until condition=greater than(operand1=$vdo, operand2=data_lengthoflist(lbO))
  substack:
    - set variable vdr, value=data_itemoflist(lbO, index=$vdo)
    - set variable vdF, value=data_itemoflist(lbO, index=add(num1=$vdo, num2="2"))
    - set variable vdq, value=data_itemoflist(lbP, index=$vdr)
    - set variable vdz, value=""
    - call H %n %n
    - if / else condition=greater than(operand1=$vdr, operand2="0")
      substack:
        - replace list item lbP, index=$vdr, item=$vdq
        - if / else condition=or(operand1=greater than(operand1=$vdz, operand2=""), operand2=equals(operand1=$vdy, operand2="wait"))
          substack:
            - replace list item lbO, index=$vdo, item=$vdr
            - change variable by vdo, value="3"
          substack2:
            - add to list lbO, item=$vdr
            - add to list lbO, item=data_itemoflist(lbO, index=add(num1=$vdo, num2="1"))
            - add to list lbO, item=data_itemoflist(lbO, index=add(num1=$vdo, num2="2"))
            - delete item from list lbO, index=$vdo
            - delete item from list lbO, index=$vdo
            - delete item from list lbO, index=$vdo
      substack2:
        - call x

### define N %n %n %n %n %n %n %n %b — `aLf`
- define N %n %n %n %n %n %n %n %b
- call bR %s %s %s %s %s %s

### define O — `aLg`
- define O
- call p %b %n
- call D %s %b
- if condition=less than(operand1=$vdA, operand2="1")
  substack:
    - stop None
- set variable vdB, value=add(num1=data_itemoflist(lm, index=add(num1=$vdA, num2="1")), num2=$vdC)
- repeat times=subtract(num1=divide(num1=subtract(num1=data_itemoflist(lm, index=add(num1=$vdA, num2="2")), num2=$vdC), num2="2"), num2="2")
  substack:
    - if condition=equals(operand1=data_itemoflist(lm, index=add(num1=$vdB, num2="4")), operand2="")
      substack:
        - stop None
    - call N %n %n %n %n %n %n %n %b
    - change variable by vdB, value="2"

### define P %s %s — `aLu`
- define P %s %s
- call z %s
- if / else condition=greater than(operand1=$vdp, operand2="0")
  substack:
    - replace list item ln, index=add(num1=$vdp, num2="1"), item=argument_reporter_string_number(None)
  substack2:
    - add to list ln, item=argument_reporter_string_number(None)
    - add to list ln, item=argument_reporter_string_number(None)

### define Q %n — `aLw`
- define Q %n
- replace list item lbP, index=argument_reporter_string_number(None), item=$vdw
- set variable vdw, value=argument_reporter_string_number(None)

### define R — `aLy`
- define R
- if condition=greater than(operand1=data_lengthoflist(lbS), operand2="5")
  substack:
    - if condition=not(operand=and(operand1=equals(operand1=data_itemoflist(lbS, index="1"), operand2=data_itemoflist(lbS, index=subtract(num1=data_lengthoflist(lbS), num2="1"))), operand2=equals(operand1=data_itemoflist(lbS, index="2"), operand2=data_itemoflist(lbS, index="last"))))
      substack:
        - go to x/y x=data_itemoflist(lbS, index="1"), y=data_itemoflist(lbS, index="2")
        - call ?
        - add to list lbS, item=data_itemoflist(lbS, index="1")
        - add to list lbS, item=data_itemoflist(lbS, index="2")
    - pen up
    - call [
    - set variable vdC, value=data_itemoflist(lbS, index="1")
    - delete item from list lbS, index="1"
    - set variable vdD, value=data_itemoflist(lbS, index="1")
    - delete item from list lbS, index="1"
    - repeat times=subtract(num1=divide(num1=data_lengthoflist(lbS), num2="2"), num2="1")
      substack:
        - call N %n %n %n %n %n %n %n %b
        - delete item from list lbS, index="1"
        - delete item from list lbS, index="1"
    - delete item from list lbS, index="all"
    - go to x/y x=$vdC, y=$vdD
    - call ?

### define 1 %s %s %s %s %s %s %s %s %s — `aM,`
- define 1 %s %s %s %s %s %s %s %s %s
- set variable vg[, value=argument_reporter_string_number(None)
- set variable vg], value=argument_reporter_string_number(None)
- set variable vg^, value=argument_reporter_string_number(None)
- add to list lI, item=argument_reporter_string_number(None)
- add to list lJ, item=$vg[
- add to list lK, item=$vg]
- add to list lL, item=argument_reporter_string_number(None)
- add to list lM, item=argument_reporter_string_number(None)
- add to list lN, item=argument_reporter_string_number(None)
- add to list lO, item=argument_reporter_string_number(None)
- add to list lP, item="0"
- add to list lQ, item=argument_reporter_string_number(None)
- add to list lR, item="1"
- add to list lS, item="0"
- add to list lT, item=$vg^
- add to list l$, item="0"
- add to list l%, item="0"
- add to list l(, item="0"
- add to list l-, item="0"
- add to list l., item="0"
- add to list l/, item="0"
- add to list l), item=$vg[
- add to list l*, item=$vg]
- add to list l+, item=$vg[
- add to list l,, item=$vg]
- if / else condition=greater than(operand1=$vg^, operand2="0")
  substack:
    - insert into list lU, index=data_itemnumoflist(lU, item=$vg^), item=data_lengthoflist(lI)
  substack2:
    - add to list lU, item=data_lengthoflist(lI)

### define Y %s %s — `aMA`
- define Y %s %s
- set variable vd), value="0"
- set variable vd*, value="1"
- repeat times=subtract(num1=add(num1=argument_reporter_string_number(None), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbj, index=$vd*), operand2=argument_reporter_string_number(None))
      substack:
        - change variable by vd), value="1"
    - change variable by vd*, value="1"
- set variable vg1, value=$vd)
- stop None

### define Z %s %s — `aMG`
- define Z %s %s
- set variable vd+, value="0"
- set variable vd,, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbj), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbj, index=$vd,), operand2=argument_reporter_string_number(None))
      substack:
        - change variable by vd+, value="1"
        - if condition=equals(operand1=data_itemoflist(lbk, index=$vd,), operand2=argument_reporter_string_number(None))
          substack:
            - set variable vg2, value=$vd+
            - stop None
    - change variable by vd,, value="1"
- set variable vg2, value="0"
- stop None

### define 0 %s — `aMO`
- define 0 %s
- set variable vg@, value=argument_reporter_string_number(None)
- call X %s
- set variable vhS, value=$vg0
- set variable vd-, value=$vhS
- if condition=equals(operand1=$vd-, operand2="0")
  substack:
    - stop None
- call Z %s %s
- set variable vhS, value=$vg2
- set variable vd., value=$vhS
- if condition=equals(operand1=$vd., operand2="0")
  substack:
    - if / else condition=or(operand1=equals(operand1=$vg@, operand2="next costume"), operand2=equals(operand1=$vg@, operand2="next backdrop"))
      substack:
        - call Y %s %s
        - set variable vhS, value=$vg1
        - set variable vd., value=add(num1=$vhS, num2="1")
      substack2:
        - if / else condition=or(operand1=equals(operand1=$vg@, operand2="previous costume"), operand2=equals(operand1=$vg@, operand2="previous backdrop"))
          substack:
            - call Y %s %s
            - set variable vhS, value=$vg1
            - set variable vd., value=subtract(num1=$vhS, num2="1")
          substack2:
            - set variable vd., value=round(num=add(num1=$vg@, num2="0"))
    - set variable vd., value=add(num1=operator_mod(num1=subtract(num1=$vd., num2="1"), num2=$vd-), num2="1")
- call W %s %s
- set variable vhS, value=$vgZ
- replace list item lO, index=$vdX, item=$vhS

### define V %n %n %n %s — `aMf`
- define V %n %n %n %s
- call ] %s
- call S %s %n %n
- call ] %s
- go to x/y x=argument_reporter_string_number(None), y=argument_reporter_string_number(None)
- call ?

### define W %s %s — `aMk`
- define W %s %s
- set variable vd#, value="0"
- set variable vd$, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbj), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbj, index=$vd$), operand2=argument_reporter_string_number(None))
      substack:
        - change variable by vd#, value="1"
        - if condition=equals(operand1=$vd#, operand2=argument_reporter_string_number(None))
          substack:
            - set variable vgZ, value=$vd$
            - stop None
    - change variable by vd$, value="1"
- set variable vgZ, value="0"
- stop None

### define X %s — `aMt`
- define X %s
- set variable vd%, value="0"
- set variable vd(, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbj), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbj, index=$vd(), operand2=argument_reporter_string_number(None))
      substack:
        - change variable by vd%, value="1"
    - change variable by vd(, value="1"
- set variable vg0, value=$vd%
- stop None

### define 2 %s — `aNa`
- define 2 %s
- set variable vd/, value=data_itemnumoflist(lA, item=argument_reporter_string_number(None))
- if condition=equals(operand1=$vd/, operand2="0")
  substack:
    - set variable vg4, value="0"
    - stop None
- set variable vd:, value=data_itemoflist(lz, index=$vd/)
- set variable vd;, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lI), num2="1"), num2="1")
  substack:
    - if condition=and(operand1=equals(operand1=data_itemoflist(lI, index=$vd;), operand2=$vd:), operand2=equals(operand1=data_itemoflist(lT, index=$vd;), operand2="0"))
      substack:
        - set variable vg4, value=$vd;
        - stop None
    - change variable by vd;, value="1"
- set variable vg4, value="0"
- stop None

### define 9 %s %s — `aO.`
- define 9 %s %s
- set variable veh, value=subtract(num1=argument_reporter_string_number(None), num2=$vbC)
- set variable vei, value=subtract(num1=argument_reporter_string_number(None), num2=$vbD)
- set variable vej, value=multiply(num1=subtract(num1=multiply(num1=$veh, num2=$veB), num2=multiply(num1=$vei, num2=$veC)), num2=$veD)
- set variable vek, value=multiply(num1=add(num1=multiply(num1=$veh, num2=$veC), num2=multiply(num1=$vei, num2=$veB)), num2=$veD)

### define ! — `aO@`
- define !
- call 9 %s %s
- set variable ved, value=$vej
- set variable vee, value=$vek
- set variable veh, value=multiply(num1=subtract(num1=multiply(num1=$veb, num2=$veB), num2=multiply(num1=$vec, num2=$veC)), num2=$veD)
- set variable vec, value=multiply(num1=add(num1=multiply(num1=$veb, num2=$veC), num2=multiply(num1=$vec, num2=$veB)), num2=$veD)
- set variable veb, value=$veh
- set variable vef, value=multiply(num1=$vef, num2=$veD)

### define 6 %s — `aOB`
- define 6 %s
- set variable vd_, value=mouse x
- set variable vd`, value=mouse y
- call 7
- set variable vhV, value=$vg5
- call bP %s
- set variable vhW, value=$vg=
- if condition=and(operand1=equals(operand1=$vhV, operand2="1"), operand2=equals(operand1=$vhW, operand2="0"))
  substack:
    - set variable vhV, value="380"
    - if condition=less than(operand1=$vbE, operand2=$vhV)
      substack:
        - set variable vhV, value=$vbE
    - set variable vd{, value=divide(num1=multiply(num1=$vd_, num2=subtract(num1="400", num2=$vhV)), num2="400")
    - set variable vhV, value="380"
    - if condition=less than(operand1=$vbE, operand2=$vhV)
      substack:
        - set variable vhV, value=$vbE
    - set variable vd|, value=divide(num1=multiply(num1=$vd`, num2=subtract(num1="400", num2=$vhV)), num2="400")
    - set variable vd_, value=add(num1=add(num1=$vbC, num2=multiply(num1=$vd{, num2=math function(None, num=$vbF))), num2=multiply(num1=$vd|, num2=math function(None, num=$vbF)))
    - set variable vd`, value=subtract(num1=add(num1=$vbD, num2=multiply(num1=$vd|, num2=math function(None, num=$vbF))), num2=multiply(num1=$vd{, num2=math function(None, num=$vbF)))

### define 7 — `aOU`
- define 7
- if condition=or(operand1=equals(operand1=$vbH, operand2="2D"), operand2=equals(operand1=$vbH, operand2="both"))
  substack:
    - set variable vg5, value="1"
    - stop None
- set variable vg5, value="0"
- stop None

### define 8 %s — `aOX`
- define 8 %s
- set variable vg_, value=argument_reporter_string_number(None)
- set variable vd}, value=divide(num1=data_itemoflist(lM, index=$vg_), num2="100")
- set variable vd~, value=data_itemoflist(lQ, index=$vg_)
- set variable vea, value="1"
- if / else condition=equals(operand1=data_itemoflist(lbl, index=data_itemoflist(lO, index=$vg_)), operand2="3")
  substack:
    - set variable veg, value="0"
  substack2:
    - if / else condition=equals(operand1=$vd~, operand2="all around")
      substack:
        - set variable veg, value=subtract(num1="90", num2=data_itemoflist(lL, index=$vg_))
      substack2:
        - set variable veg, value="0"
        - if condition=and(operand1=equals(operand1=$vd~, operand2="left-right"), operand2=less than(operand1=data_itemoflist(lL, index=$vg_), operand2="0"))
          substack:
            - set variable vea, value="-1"
- set variable veb, value=multiply(num1=math function(None, num=$veg), num2=$vd})
- set variable vec, value=multiply(num1=math function(None, num=$veg), num2=$vd})
- set variable ved, value=data_itemoflist(lJ, index=$vg_)
- set variable vee, value=data_itemoflist(lK, index=$vg_)
- set variable vef, value=$vd}

### define 3 — `aOa`
- define 3
- repeat until condition=not(operand=equals(operand1=$vbl, operand2="1"))
  substack:
    - call 5
    - if condition=greater than(operand1=data_lengthoflist(l4), operand2="0")
      substack:
        - call 4
    - call )

### define 4 — `aOe`
- define 4
- repeat until condition=not(operand=greater than(operand1=data_lengthoflist(l4), operand2="0"))
  substack:
    - set variable vd[, value=data_itemoflist(l4, index="1")
    - delete item from list l4, index="1"
    - if condition=and(operand1=equals(operand1=data_itemoflist(lR, index=$vd[), operand2="1"), operand2=less than(operand1=$vbm, operand2="300"))
      substack:
        - call 1 %s %s %s %s %s %s %s %s %s
        - replace list item lP, index=data_lengthoflist(lP), item=data_itemoflist(lP, index=$vd[)
        - replace list item l$, index=data_lengthoflist(l$), item=data_itemoflist(l$, index=$vd[)
        - replace list item l%, index=data_lengthoflist(l%), item=data_itemoflist(l%, index=$vd[)
        - replace list item l(, index=data_lengthoflist(l(), item=data_itemoflist(l(, index=$vd[)
        - replace list item l-, index=data_lengthoflist(l-), item=data_itemoflist(l-, index=$vd[)
        - change variable by vbm, value="1"
        - set variable vd0, value=data_lengthoflist(lI)
        - set variable vdZ, value="1"
        - create clone of clone_option=control_create_clone_of_menu(None)
        - set variable vdZ, value="0"

### define 5 — `aOl`
- define 5
- if / else condition=mouse down?
  substack:
    - if condition=equals(operand1=$vd!, operand2="0")
      substack:
        - set variable vd!, value="1"
        - set variable vd], value=data_lengthoflist(lU)
        - repeat until condition=not(operand=greater than(operand1=$vd], operand2="0"))
          substack:
            - set variable vd^, value=data_itemoflist(lU, index=$vd])
            - if condition=and(operand1=and(operand1=equals(operand1=data_itemoflist(lR, index=$vd^), operand2="1"), operand2=equals(operand1=data_itemoflist(lN, index=$vd^), operand2="1")), operand2=greater than(operand1=data_itemoflist(lI, index=$vd^), operand2="0"))
              substack:
                - call 6 %s
                - call # %s %s %s
                - set variable vhU, value=$vg6
                - if condition=equals(operand1=$vhU, operand2="1")
                  substack:
                    - replace list item lS, index=$vd^, item=add(num1=data_itemoflist(lS, index=$vd^), num2="1")
                    - if condition=equals(operand1=data_itemoflist(l-, index=$vd^), operand2="1")
                      substack:
                        - set variable vbI, value=$vd^
                        - set variable vbJ, value=subtract(num1=data_itemoflist(lJ, index=$vd^), num2=$vd_)
                        - set variable vbK, value=subtract(num1=data_itemoflist(lK, index=$vd^), num2=$vd`)
                    - set variable vd], value="0"
            - change variable by vd], value="-1"
  substack2:
    - set variable vd!, value="0"
    - set variable vbI, value="0"

### define # %s %s %s — `aO}`
- define # %s %s %s
- set variable vg`, value=argument_reporter_string_number(None)
- set variable vg{, value=argument_reporter_string_number(None)
- set variable vg|, value=argument_reporter_string_number(None)
- set variable vel, value=data_itemoflist(lO, index=$vg`)
- if condition=less than(operand1=$vel, operand2="1")
  substack:
    - set variable vg6, value="0"
    - stop None
- call bP %s
- set variable vhX, value=$vg=
- if condition=equals(operand1=$vhX, operand2="1")
  substack:
    - if condition=or(operand1=or(operand1=or(operand1=less than(operand1=$vg{, operand2=data_itemoflist(l), index=$vg`)), operand2=greater than(operand1=$vg{, operand2=data_itemoflist(l+, index=$vg`))), operand2=less than(operand1=$vg|, operand2=data_itemoflist(l*, index=$vg`))), operand2=greater than(operand1=$vg|, operand2=data_itemoflist(l,, index=$vg`)))
      substack:
        - set variable vg6, value="0"
        - stop None
    - set variable ver, value=subtract(num1=multiply(num1=data_itemoflist(l., index=$vg`), num2="9"), num2="8")
    - repeat times=data_itemoflist(l/, index=$vg`)
      substack:
        - call bv %s %s %s %s %s %s %s %s
        - set variable vhX, value=$vg(
        - if condition=equals(operand1=$vhX, operand2="1")
          substack:
            - set variable vg6, value="1"
            - stop None
        - change variable by ver, value="9"
    - set variable vg6, value="0"
    - stop None
- call 8 %s
- set variable vem, value=subtract(num1=$vg{, num2=$ved)
- set variable ven, value=subtract(num1=$vg|, num2=$vee)
- set variable veo, value=add(num1=multiply(num1=$veb, num2=$veb), num2=multiply(num1=$vec, num2=$vec))
- if condition=equals(operand1=$veo, operand2="0")
  substack:
    - set variable vg6, value="0"
    - stop None
- set variable vep, value=multiply(num1=divide(num1=add(num1=multiply(num1=$veb, num2=$vem), num2=multiply(num1=$vec, num2=$ven)), num2=$veo), num2=$vea)
- set variable veq, value=divide(num1=subtract(num1=multiply(num1=$veb, num2=$ven), num2=multiply(num1=$vec, num2=$vem)), num2=$veo)
- call bx %s %s %s
- set variable vhX, value=$vg*
- set variable vg6, value=$vhX
- stop None

### define ) — `aP#`
- define )
- clear pen
- pen up
- call 7
- set variable vh0, value=$vg5
- set variable veA, value=$vh0
- set variable veB, value=math function(None, num=$vbF)
- set variable veC, value=math function(None, num=$vbF)
- set variable vh0, value="380"
- if condition=less than(operand1=$vbE, operand2=$vh0)
  substack:
    - set variable vh0, value=$vbE
- set variable veD, value=divide(num1="400", num2=subtract(num1="400", num2=$vh0))
- if condition=greater than(operand1=data_itemoflist(lO, index="1"), operand2="0")
  substack:
    - call , %s %s %s %s %s %s %s %s %s
- set variable veE, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(l5), num2="1"), num2="1")
  substack:
    - if / else condition=equals(operand1=data_itemoflist(l5, index=$veE), operand2="1")
      substack:
        - pen setPenColorToColor color=data_itemoflist(l!, index=$veE)
        - if / else condition=equals(operand1=$veA, operand2="1")
          substack:
            - pen setPenSizeTo size=multiply(num1=data_itemoflist(l#, index=$veE), num2=$veD)
            - call 9 %s %s
            - go to x/y x=$vej, y=$vek
            - pen down
            - call 9 %s %s
            - go to x/y x=$vej, y=$vek
          substack2:
            - pen setPenSizeTo size=data_itemoflist(l#, index=$veE)
            - go to x/y x=data_itemoflist(l6, index=$veE), y=data_itemoflist(l7, index=$veE)
            - pen down
            - go to x/y x=data_itemoflist(l8, index=$veE), y=data_itemoflist(l9, index=$veE)
        - pen up
      substack2:
        - if condition=not(operand=equals(operand1=data_itemoflist(lbb, index=data_itemoflist(l!, index=$veE)), operand2=""))
          substack:
            - call + %s %s %s %s %s %s %s
        - call * %s %s %s %s %s
        - call , %s %s %s %s %s %s %s %s %s
    - change variable by veE, value="1"
- set variable veF, value="0"
- set variable veG, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lU), num2="1"), num2="1")
  substack:
    - set variable veH, value=data_itemoflist(lU, index=$veG)
    - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=data_itemoflist(lI, index=$veH), operand2="0"), operand2=equals(operand1=data_itemoflist(lR, index=$veH), operand2="1")), operand2=equals(operand1=data_itemoflist(lN, index=$veH), operand2="1")), operand2=greater than(operand1=data_itemoflist(lO, index=$veH), operand2="0"))
      substack:
        - call bP %s
        - set variable vh0, value=$vg=
        - if / else condition=equals(operand1=$vh0, operand2="1")
          substack:
            - if condition=equals(operand1=$veF, operand2="0")
              substack:
                - set variable veF, value="1"
                - call bQ
          substack2:
            - call 8 %s
            - if condition=equals(operand1=$veA, operand2="1")
              substack:
                - call !
            - if condition=not(operand=equals(operand1=data_itemoflist(lbb, index=data_itemoflist(lO, index=$veH)), operand2=""))
              substack:
                - call + %s %s %s %s %s %s %s
            - call , %s %s %s %s %s %s %s %s %s
    - change variable by veG, value="1"
- if condition=greater than(operand1=data_lengthoflist(l:), operand2="0")
  substack:
    - call bG

### define ( %s %s — `aPO`
- define ( %s %s
- set variable vex, value=multiply(num1=argument_reporter_string_number(None), num2=$vea)
- set variable vey, value=subtract(num1=add(num1=$ved, num2=multiply(num1=$veb, num2=$vex)), num2=multiply(num1=$vec, num2=argument_reporter_string_number(None)))
- set variable vez, value=add(num1=add(num1=$vee, num2=multiply(num1=$vec, num2=$vex)), num2=multiply(num1=$veb, num2=argument_reporter_string_number(None)))
- set variable vhZ, value=$ves
- if condition=less than(operand1=$vey, operand2=$vhZ)
  substack:
    - set variable vhZ, value=$vey
- set variable ves, value=$vhZ
- set variable vhZ, value=$veu
- if condition=greater than(operand1=$vey, operand2=$vhZ)
  substack:
    - set variable vhZ, value=$vey
- set variable veu, value=$vhZ
- set variable vhZ, value=$vet
- if condition=less than(operand1=$vez, operand2=$vhZ)
  substack:
    - set variable vhZ, value=$vez
- set variable vet, value=$vhZ
- set variable vhZ, value=$vev
- if condition=greater than(operand1=$vez, operand2=$vhZ)
  substack:
    - set variable vhZ, value=$vez
- set variable vev, value=$vhZ

### define $ %s — `aPz`
- define $ %s
- set variable vg}, value=argument_reporter_string_number(None)
- call 8 %s
- set variable ves, value="99999"
- set variable vet, value="99999"
- set variable veu, value="-99999"
- set variable vev, value="-99999"
- set variable vew, value=data_itemoflist(lO, index=$vg})
- call bP %s
- set variable vhY, value=$vg=
- if / else condition=and(operand1=greater than(operand1=$vew, operand2="0"), operand2=equals(operand1=$vhY, operand2="1"))
  substack:
    - set variable vhY, value=data_itemoflist(l), index=$vg})
    - if condition=less than(operand1=$ved, operand2=$vhY)
      substack:
        - set variable vhY, value=$ved
    - set variable ves, value=$vhY
    - set variable vhY, value=data_itemoflist(l*, index=$vg})
    - if condition=less than(operand1=$vee, operand2=$vhY)
      substack:
        - set variable vhY, value=$vee
    - set variable vet, value=$vhY
    - set variable vhY, value=data_itemoflist(l+, index=$vg})
    - if condition=greater than(operand1=$ved, operand2=$vhY)
      substack:
        - set variable vhY, value=$ved
    - set variable veu, value=$vhY
    - set variable vhY, value=data_itemoflist(l,, index=$vg})
    - if condition=greater than(operand1=$vee, operand2=$vhY)
      substack:
        - set variable vhY, value=$vee
    - set variable vev, value=$vhY
  substack2:
    - if / else condition=greater than(operand1=$vew, operand2="0")
      substack:
        - call ( %s %s
        - call ( %s %s
        - call ( %s %s
        - call ( %s %s
      substack2:
        - set variable ves, value=$ved
        - set variable veu, value=$ved
        - set variable vet, value=$vee
        - set variable vev, value=$vee

### define + %s %s %s %s %s %s %s — `aQA`
- define + %s %s %s %s %s %s %s
- set variable vg~, value=argument_reporter_string_number(None)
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
- if condition=greater than(operand1=$vg~, operand2="0")
  substack:
    - set effect None, value=$vg~
- go to x/y x=argument_reporter_string_number(None), y=argument_reporter_string_number(None)
- stamp
- if condition=greater than(operand1=$vg~, operand2="0")
  substack:
    - set effect None, value="0"
- set size size="100"
- point in direction direction="90"

### define , %s %s %s %s %s %s %s %s %s — `aQF`
- define , %s %s %s %s %s %s %s %s %s
- set variable vha, value=argument_reporter_string_number(None)
- set variable vhb, value=argument_reporter_string_number(None)
- set variable vhc, value=argument_reporter_string_number(None)
- set variable vhd, value=argument_reporter_string_number(None)
- set variable vhe, value=argument_reporter_string_number(None)
- set variable vhf, value=argument_reporter_string_number(None)
- set variable veK, value="0"
- if condition=greater than(operand1=$vhc, operand2="0")
  substack:
    - set variable vh1, value="100"
    - if condition=less than(operand1=$vhc, operand2=$vh1)
      substack:
        - set variable vh1, value=$vhc
    - set variable veK, value=multiply(num1=round(num=subtract(num1="255", num2=multiply(num1=$vh1, num2="2.55"))), num2="16777216")
    - if condition=not(operand=less than(operand1=$vhc, operand2="100"))
      substack:
        - stop None
- set variable veL, value=math function(None, num=add(num1=multiply(num1=$vha, num2=$vha), num2=multiply(num1=$vhb, num2=$vhb)))
- set variable veM, value=$vha
- set variable veN, value=$vhb
- set variable veO, value=argument_reporter_string_number(None)
- set variable veP, value=data_itemoflist(lbo, index=$vhd)
- set variable veQ, value=data_itemoflist(lbp, index=$vhd)
- if condition=equals(operand1=data_itemoflist(lbl, index=$vhd), operand2="3")
  substack:
    - set variable veM, value=$veL
    - set variable veN, value="0"
    - set variable veO, value="1"
    - if condition=and(operand1=greater than(operand1=data_itemoflist(lbn, index=$vhd), operand2="3"), operand2=equals(operand1=data_itemoflist(lbu, index=data_itemoflist(lbm, index=$vhd)), operand2="3"))
      substack:
        - set variable veW, value=data_itemoflist(lbm, index=$vhd)
        - set variable veX, value=data_itemoflist(lbu, index=add(num1=$veW, num2="2"))
        - set variable veY, value="0"
        - if condition=not(operand=equals(operand1=argument_reporter_string_number(None), operand2="don't rotate"))
          substack:
            - set variable veY, value=operator_mod(num1=round(num=divide(num1=subtract(num1="90", num2=argument_reporter_string_number(None)), num2=divide(num1="360", num2=$veX))), num2=$veX)
        - set variable veP, value=add(num1=data_itemoflist(lbo, index=$vhd), num2=data_itemoflist(lbu, index=add(num1=add(num1=$veW, num2="3"), num2=$veY)))
        - set variable veQ, value=data_itemoflist(lbu, index=add(num1=add(num1=add(num1=$veW, num2="3"), num2=$veX), num2=$veY))
- set variable veR, value=$veP
- set variable veS, value=add(num1=$veP, num2=$veQ)
- repeat until condition=not(operand=less than(operand1=$veR, operand2=$veS))
  substack:
    - pen setPenColorToColor color=add(num1=data_itemoflist(lbw, index=$veR), num2=$veK)
    - set variable veT, value=multiply(num1=data_itemoflist(lbx, index=$veR), num2=$veO)
    - set variable veU, value=data_itemoflist(lby, index=$veR)
    - set variable veV, value=multiply(num1=data_itemoflist(lbB, index=$veR), num2=$veL)
    - if condition=equals(operand1=data_itemoflist(lbv, index=$veR), operand2="1")
      substack:
        - change variable by veV, value="0.6"
    - pen setPenSizeTo size=$veV
    - go to x/y x=subtract(num1=add(num1=$vhe, num2=multiply(num1=$veM, num2=$veT)), num2=multiply(num1=$veN, num2=$veU)), y=add(num1=add(num1=$vhf, num2=multiply(num1=$veN, num2=$veT)), num2=multiply(num1=$veM, num2=$veU))
    - pen down
    - set variable veT, value=multiply(num1=data_itemoflist(lbz, index=$veR), num2=$veO)
    - set variable veU, value=data_itemoflist(lbA, index=$veR)
    - go to x/y x=subtract(num1=add(num1=$vhe, num2=multiply(num1=$veM, num2=$veT)), num2=multiply(num1=$veN, num2=$veU)), y=add(num1=add(num1=$vhf, num2=multiply(num1=$veN, num2=$veT)), num2=multiply(num1=$veM, num2=$veU))
    - if condition=equals(operand1=data_itemoflist(lbv, index=$veR), operand2="3")
      substack:
        - change variable by veR, value="1"
        - set variable veT, value=multiply(num1=data_itemoflist(lbx, index=$veR), num2=$veO)
        - set variable veU, value=data_itemoflist(lby, index=$veR)
        - go to x/y x=subtract(num1=add(num1=$vhe, num2=multiply(num1=$veM, num2=$veT)), num2=multiply(num1=$veN, num2=$veU)), y=add(num1=add(num1=$vhf, num2=multiply(num1=$veN, num2=$veT)), num2=multiply(num1=$veM, num2=$veU))
        - set variable veT, value=multiply(num1=data_itemoflist(lbx, index=subtract(num1=$veR, num2="1")), num2=$veO)
        - set variable veU, value=data_itemoflist(lby, index=subtract(num1=$veR, num2="1"))
        - go to x/y x=subtract(num1=add(num1=$vhe, num2=multiply(num1=$veM, num2=$veT)), num2=multiply(num1=$veN, num2=$veU)), y=add(num1=add(num1=$vhf, num2=multiply(num1=$veN, num2=$veT)), num2=multiply(num1=$veM, num2=$veU))
    - pen up
    - change variable by veR, value="1"

### define * %s %s %s %s %s — `aQo`
- define * %s %s %s %s %s
- set variable veI, value=divide(num1=argument_reporter_string_number(None), num2="100")
- set variable vea, value="1"
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="all around")
  substack:
    - set variable veJ, value=subtract(num1="90", num2=argument_reporter_string_number(None))
  substack2:
    - set variable veJ, value="0"
    - if condition=and(operand1=equals(operand1=argument_reporter_string_number(None), operand2="left-right"), operand2=less than(operand1=argument_reporter_string_number(None), operand2="0"))
      substack:
        - set variable vea, value="-1"
- set variable veb, value=multiply(num1=math function(None, num=$veJ), num2=$veI)
- set variable vec, value=multiply(num1=math function(None, num=$veJ), num2=$veI)
- set variable ved, value=argument_reporter_string_number(None)
- set variable vee, value=argument_reporter_string_number(None)

### define / %s — `aR)`
- define / %s
- set variable vg7, value=data_itemoflist(lf, index=add(num1=data_itemoflist(lf, index=add(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6")), num2="9")), num2="5"))
- stop None

### define : — `aR;`
- define :
- repeat until condition=not(operand=less than(operand1=$vd1, operand2=data_lengthoflist(lZ)))
  substack:
    - change variable by vd1, value="1"
    - set variable ve2, value=data_itemoflist(lZ, index=$vd1)
    - set variable ve3, value=data_itemoflist(l0, index=$vd1)
    - set variable ve4, value="0"
    - set variable ve5, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lV), num2="1"), num2="1")
      substack:
        - if condition=equals(operand1=data_itemoflist(lW, index=$ve5), operand2=$vdY)
          substack:
            - set variable ve6, value=data_itemoflist(lV, index=$ve5)
            - if condition=equals(operand1=data_itemoflist(lf, index=add(num1=$ve6, num2="11")), operand2="156")
              substack:
                - call / %s
                - set variable vh2, value=$vg7
                - if condition=equals(operand1=$vh2, operand2=$ve2)
                  substack:
                    - call G %n %s
                    - change variable by ve4, value="1"
        - change variable by ve5, value="1"
    - if condition=not(operand=equals(operand1=$ve3, operand2="0"))
      substack:
        - replace list item l1, index=$vd1, item=add(num1=data_itemoflist(l1, index=$vd1), num2=$ve4)
        - replace list item l2, index=$vd1, item=add(num1=data_itemoflist(l2, index=$vd1), num2="1")
- if condition=greater than(operand1=data_itemoflist(lS, index=$vdX), operand2=$vd9)
  substack:
    - set variable vd9, value=data_itemoflist(lS, index=$vdX)
    - call . %s
- set variable ve1, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lV), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lW, index=$ve1), operand2=$vdY)
      substack:
        - if condition=equals(operand1=data_itemoflist(lf, index=add(num1=data_itemoflist(lV, index=$ve1), num2="11")), operand2="157")
          substack:
            - call / %s
            - set variable vh3, value=$vg7
            - if / else condition=key pressed?(key_option=sensing_keyoptions(None))
              substack:
                - if condition=equals(operand1=data_itemoflist(lbY, index=$ve1), operand2="0")
                  substack:
                    - call G %n %s
                - replace list item lbY, index=$ve1, item="1"
              substack2:
                - replace list item lbY, index=$ve1, item="0"
    - change variable by ve1, value="1"

### define - — `aRT`
- define -
- if condition=greater than(operand1=$vdY, operand2="0")
  substack:
    - replace list item lJ, index=$vdX, item=motion_xposition
    - replace list item lK, index=$vdX, item=motion_yposition
    - replace list item lL, index=$vdX, item=motion_direction
    - replace list item lM, index=$vdX, item=looks_size

### define . %s — `aRV`
- define . %s
- set variable ve0, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lV), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lW, index=$ve0), operand2=$vdY)
      substack:
        - if condition=equals(operand1=data_itemoflist(lf, index=add(num1=data_itemoflist(lV, index=$ve0), num2="11")), operand2=argument_reporter_string_number(None))
          substack:
            - call G %n %s
    - change variable by ve0, value="1"

### define _ %s — `aS)`
- define _ %s
- set variable vd5, value=argument_reporter_string_number(None)
- pen setPenColorToColor color=argument_reporter_string_number(None)

### define ` — `aS,`
- define `
- set variable ve!, value=multiply(num1=operator_mod(num1=$vd7, num2="200"), num2="1.8")
- set variable ve#, value=operator_mod(num1=$vd8, num2="200")
- if condition=greater than(operand1=$ve#, operand2="100")
  substack:
    - set variable ve#, value=subtract(num1="200", num2=$ve#)
- call be %s %s %s
- set variable vh8, value=$vg8
- set variable ve$, value=$vh8
- set variable ve%, value=math function(None, num=divide(num1=$ve$, num2="65536"))
- set variable ve(, value=operator_mod(num1=math function(None, num=divide(num1=$ve$, num2="256")), num2="256")
- set variable ve), value=operator_mod(num1=$ve$, num2="256")
- if / else condition=less than(operand1=$ve#, operand2="50")
  substack:
    - set variable ve*, value=divide(num1=add(num1="10", num2=$ve#), num2="60")
    - set variable ve%, value=multiply(num1=$ve%, num2=$ve*)
    - set variable ve(, value=multiply(num1=$ve(, num2=$ve*)
    - set variable ve), value=multiply(num1=$ve), num2=$ve*)
  substack2:
    - set variable ve*, value=divide(num1=subtract(num1=$ve#, num2="50"), num2="60")
    - set variable ve%, value=add(num1=$ve%, num2=multiply(num1=subtract(num1="255", num2=$ve%), num2=$ve*))
    - set variable ve(, value=add(num1=$ve(, num2=multiply(num1=subtract(num1="255", num2=$ve(), num2=$ve*))
    - set variable ve), value=add(num1=$ve), num2=multiply(num1=subtract(num1="255", num2=$ve)), num2=$ve*))
- call _ %s

### define = — `aSC`
- define =
- set variable vdy, value="wait"
- if / else condition=equals(operand1=$vdq, operand2="-103")
  substack:
    - set variable ve9, value=data_itemoflist(lbP, index=add(num1=$vdr, num2="2"))
    - if condition=and(operand1=not(operand=less than(operand1=data_itemoflist(l2, index=$ve9), operand2=data_itemoflist(l3, index=$ve9))), operand2=less than(operand1=data_itemoflist(l1, index=$ve9), operand2="1"))
      substack:
        - set variable vdq, value="-100"
        - set variable vdy, value=""
  substack2:
    - if condition=equals(operand1=$vdq, operand2="-104")
      substack:
        - call bm

### define ? — `aSI`
- define ?
- if condition=and(operand1=and(operand1=equals(operand1=$vd2, operand2="1"), operand2=equals(operand1=$vbl, operand2="1")), operand2=greater than(operand1=$vdX, operand2="0"))
  substack:
    - if condition=less than(operand1=data_lengthoflist(l5), operand2="150000")
      substack:
        - add to list l5, item="1"
        - add to list l6, item=$vd3
        - add to list l7, item=$vd4
        - add to list l8, item=motion_xposition
        - add to list l9, item=motion_yposition
        - add to list l!, item=$vd5
        - add to list l#, item=$vd6
- set variable vd3, value=motion_xposition
- set variable vd4, value=motion_yposition

### define @ — `aSP`
- define @
- set variable vd2, value="1"
- set variable vd3, value=motion_xposition
- set variable vd4, value=motion_yposition
- call ?

### define [ — `aSR`
- define [
- set variable vd2, value="0"

### define ] %s — `aSS`
- define ] %s
- set variable vh5, value=add(num1=argument_reporter_string_number(None), num2="0")
- set variable vh6, value="1200"
- if condition=less than(operand1=$vh5, operand2=$vh6)
  substack:
    - set variable vh6, value=$vh5
- set variable vh4, value=$vh6
- set variable vh7, value="1"
- if condition=greater than(operand1=$vh4, operand2=$vh7)
  substack:
    - set variable vh7, value=$vh4
- set variable vd6, value=$vh7
- pen setPenSizeTo size=$vd6

### define ^ %s — `aSZ`
- define ^ %s
- call ] %s

### define ; — `aSw`
- define ;
- set variable ve7, value=data_itemoflist(lbO, index=add(num1=$vdo, num2="1"))
- if condition=equals(operand1=letter of text(letter="1", string=$ve7), operand2="w")
  substack:
    - set variable ve8, value=add(num1=join text(string1=letter of text(letter="2", string=$ve7), string2=join text(string1=letter of text(letter="3", string=$ve7), string2=join text(string1=letter of text(letter="4", string=$ve7), string2=join text(string1=letter of text(letter="5", string=$ve7), string2=letter of text(letter="6", string=$ve7))))), num2="0")
    - replace list item l1, index=$ve8, item=subtract(num1=data_itemoflist(l1, index=$ve8), num2="1")

### define bf — `aT#`
- define bf
- set variable vdq, value=data_itemoflist(lf, index=add(num1=$vdq, num2="9"))

### define bg — `aT)`
- define bg
- set variable vdz, value="true"

### define bh %s %s — `aT*`
- define bh %s %s
- set variable vhh, value=argument_reporter_string_number(None)
- set variable vhi, value=argument_reporter_string_number(None)
- if / else condition=equals(operand1=$vhh, operand2="ghost")
  substack:
    - set effect None, value=$vhi
    - set variable vE, value=add(num1=$vhi, num2="0")
    - set variable vh!, value="100"
    - if condition=less than(operand1=$vE, operand2=$vh!)
      substack:
        - set variable vh!, value=$vE
    - set variable vh9, value=$vh!
    - set variable vh#, value="0"
    - if condition=greater than(operand1=$vh9, operand2=$vh#)
      substack:
        - set variable vh#, value=$vh9
    - replace list item lP, index=$vdX, item=$vh#
  substack2:
    - if / else condition=equals(operand1=$vhh, operand2="color")
      substack:
        - set effect None, value=$vhi
      substack2:
        - if / else condition=equals(operand1=$vhh, operand2="brightness")
          substack:
            - set effect None, value=$vhi
          substack2:
            - if / else condition=equals(operand1=$vhh, operand2="fisheye")
              substack:
                - set effect None, value=$vhi
              substack2:
                - if / else condition=equals(operand1=$vhh, operand2="whirl")
                  substack:
                    - set effect None, value=$vhi
                  substack2:
                    - if / else condition=equals(operand1=$vhh, operand2="pixelate")
                      substack:
                        - set effect None, value=$vhi
                      substack2:
                        - if condition=equals(operand1=$vhh, operand2="mosaic")
                          substack:
                            - set effect None, value=$vhi

### define bi — `aT/`
- define bi
- set variable ve=, value=$vds
- if / else condition=equals(operand1=$ve=, operand2="81")
  substack:
    - call k
    - call 0 %s
    - call bg
  substack2:
    - if / else condition=equals(operand1=$ve=, operand2="86")
      substack:
        - call 0 %s
        - call bf
        - call bg
      substack2:
        - if / else condition=equals(operand1=$ve=, operand2="130")
          substack:
            - call k
            - set variable ve?, value=$vdY
            - set variable ve@, value=$vdX
            - set variable vdY, value="0"
            - set variable vdX, value="1"
            - call 0 %s
            - set variable vdY, value=$ve?
            - set variable vdX, value=$ve@
            - call bg
          substack2:
            - if / else condition=equals(operand1=$ve=, operand2="87")
              substack:
                - set variable ve?, value=$vdY
                - set variable ve@, value=$vdX
                - set variable vdY, value="0"
                - set variable vdX, value="1"
                - call 0 %s
                - set variable vdY, value=$ve?
                - set variable vdX, value=$ve@
                - call bf
                - call bg
              substack2:
                - if / else condition=equals(operand1=$ve=, operand2="134")
                  substack:
                    - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
                    - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                    - call L %n
                    - set variable ve[, value=data_itemoflist(lbQ, index=data_lengthoflist(lbQ))
                    - delete item from list lbQ, index=data_lengthoflist(lbQ)
                    - if / else condition=equals(operand1=$ve[, operand2="all")
                      substack:
                        - delete all of list lbO
                        - set variable vdr, value="0"
                        - set variable vdq, value="0"
                        - broadcast broadcast_input=if / else(condition=equals(operand1=$vhp, operand2="170"))
                      substack2:
                        - if / else condition=equals(operand1=$ve[, operand2="other scripts in sprite")
                          substack:
                            - call bf
                          substack2:
                            - repeat until condition=not(operand=not(operand=less than(operand1=$vdr, operand2="1")))
                              substack:
                                - set variable vdv, value=data_itemoflist(lbP, index=add(num1=$vdr, num2="1"))
                                - call Q %n
                                - set variable vdr, value=$vdv
                            - set variable vdq, value="0"
                  substack2:
                    - if / else condition=equals(operand1=$ve=, operand2="104")
                      substack:
                        - say message=""
                        - call bf
                        - call bg
                      substack2:
                        - if / else condition=equals(operand1=$ve=, operand2="138")
                          substack:
                            - call k
                            - think message=$vdv
                            - call bg
                          substack2:
                            - if / else condition=equals(operand1=$ve=, operand2="139")
                              substack:
                                - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
                                - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                                - call L %n
                                - think message=data_itemoflist(lbQ, index=data_lengthoflist(lbQ))
                                - delete item from list lbQ, index=data_lengthoflist(lbQ)
                                - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                                - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                                - call L %n
                                - call d %n
                                - delete item from list lbQ, index=data_lengthoflist(lbQ)
                                - call bg
                              substack2:
                                - if / else condition=or(operand1=equals(operand1=$ve=, operand2="113"), operand2=equals(operand1=$ve=, operand2="17"))
                                  substack:
                                    - call p %b %n
                                    - if / else condition=equals(operand1=$ve=, operand2="113")
                                      substack:
                                        - call bh %s %s
                                      substack2:
                                        - if / else condition=equals(operand1=$vdC, operand2="ghost")
                                          substack:
                                            - call bh %s %s
                                          substack2:
                                            - call bh %s %s
                                    - call bf
                                    - call bg
                                  substack2:
                                    - if / else condition=equals(operand1=$ve=, operand2="55")
                                      substack:
                                        - clear graphic effects
                                        - replace list item lP, index=$vdX, item="0"
                                        - call bf
                                        - call bg
                                      substack2:
                                        - if / else condition=equals(operand1=$ve=, operand2="30")
                                          substack:
                                            - looks gotofrontback None
                                            - delete item from list lU, index=data_itemnumoflist(lU, item=$vdX)
                                            - add to list lU, item=$vdX
                                            - call bf
                                            - call bg
                                          substack2:
                                            - if / else condition=equals(operand1=$ve=, operand2="64")
                                              substack:
                                                - call k
                                                - set variable ve], value=data_itemnumoflist(lU, item=$vdX)
                                                - delete item from list lU, index=$ve]
                                                - set variable vh$, value=subtract(num1=$ve], num2=round(num=add(num1=$vdv, num2="0")))
                                                - set variable vh%, value="2"
                                                - if condition=greater than(operand1=$vh$, operand2=$vh%)
                                                  substack:
                                                    - set variable vh%, value=$vh$
                                                - insert into list lU, index=$vh%, item=$vdX
                                                - call bg
                                              substack2:
                                                - if / else condition=equals(operand1=$ve=, operand2="37")
                                                  substack:
                                                    - call k
                                                    - if / else condition=or(operand1=equals(operand1=$vdv, operand2="myself"), operand2=equals(operand1=$vdv, operand2="_myself_"))
                                                      substack:
                                                        - add to list l4, item=$vdX
                                                      substack2:
                                                        - call 2 %s
                                                        - set variable vh$, value=$vg4
                                                        - set variable ve^, value=$vh$
                                                        - if condition=greater than(operand1=$ve^, operand2="0")
                                                          substack:
                                                            - add to list l4, item=$ve^
                                                  substack2:
                                                    - if / else condition=equals(operand1=$ve=, operand2="38")
                                                      substack:
                                                        - if condition=greater than(operand1=data_itemoflist(lT, index=$vdX), operand2="0")
                                                          substack:
                                                            - call bj
                                                        - call bf
                                                      substack2:
                                                        - if / else condition=equals(operand1=$ve=, operand2="63")
                                                          substack:
                                                            - call bl
                                                          substack2:
                                                            - if / else condition=or(operand1=equals(operand1=$ve=, operand2="65"), operand2=equals(operand1=$ve=, operand2="95"))
                                                              substack:
                                                                - call k
                                                                - set variable ve[, value=$vdv
                                                                - set variable ve_, value=mouse x
                                                                - set variable ve`, value=mouse y
                                                                - if / else condition=equals(operand1=$ve[, operand2="random position")
                                                                  substack:
                                                                    - set variable ve_, value=pick random(from="-240", to="240")
                                                                    - set variable ve`, value=pick random(from="-180", to="180")
                                                                  substack2:
                                                                    - if condition=not(operand=or(operand1=equals(operand1=$ve[, operand2="mouse-pointer"), operand2=equals(operand1=$ve[, operand2="_mouse_")))
                                                                      substack:
                                                                        - call 2 %s
                                                                        - set variable vh$, value=$vg4
                                                                        - set variable ve^, value=$vh$
                                                                        - if condition=greater than(operand1=$ve^, operand2="0")
                                                                          substack:
                                                                            - set variable ve_, value=data_itemoflist(lJ, index=$ve^)
                                                                            - set variable ve`, value=data_itemoflist(lK, index=$ve^)
                                                                - if / else condition=equals(operand1=$ve=, operand2="65")
                                                                  substack:
                                                                    - go to x/y x=$ve_, y=$ve`
                                                                    - call ?
                                                                  substack2:
                                                                    - if condition=not(operand=and(operand1=equals(operand1=$ve_, operand2=motion_xposition), operand2=equals(operand1=$ve`, operand2=motion_yposition)))
                                                                      substack:
                                                                        - call bk %s %s
                                                                        - set variable vh$, value=$vg9
                                                                        - point in direction direction=subtract(num1="90", num2=$vh$)
                                                                - call bg
                                                              substack2:
                                                                - if / else condition=equals(operand1=$ve=, operand2="129")
                                                                  substack:
                                                                    - call bb
                                                                    - call bf
                                                                    - call bg
                                                                  substack2:
                                                                    - if / else condition=equals(operand1=$ve=, operand2="69")
                                                                      substack:
                                                                        - hide
                                                                        - call bd
                                                                        - call bf
                                                                        - call bg
                                                                      substack2:
                                                                        - if / else condition=equals(operand1=$ve=, operand2="195")
                                                                          substack:
                                                                            - call bJ
                                                                          substack2:
                                                                            - if / else condition=or(operand1=equals(operand1=$ve=, operand2="126"), operand2=equals(operand1=$ve=, operand2="72"))
                                                                              substack:
                                                                                - call k
                                                                                - call bF %s %s
                                                                                - call bg
                                                                              substack2:
                                                                                - if / else condition=equals(operand1=$ve=, operand2="193")
                                                                                  substack:
                                                                                    - call k
                                                                                    - replace list item l-, index=$vdX, item="0"
                                                                                    - if condition=equals(operand1=$vdv, operand2="draggable")
                                                                                      substack:
                                                                                        - replace list item l-, index=$vdX, item="1"
                                                                                  substack2:
                                                                                    - if / else condition=not(operand=less than(operand1=$ve=, operand2="170"))
                                                                                      substack:
                                                                                        - call bs %s
                                                                                      substack2:
                                                                                        - if condition=equals(operand1=$ve=, operand2="124")
                                                                                          substack:
                                                                                            - if condition=greater than(operand1=$vdY, operand2="0")
                                                                                              substack:
                                                                                                - show
                                                                                                - call bc
                                                                                            - call bf
                                                                                            - call bg

### define bc — `aTC`
- define bc
- if condition=greater than(operand1=$vdX, operand2="0")
  substack:
    - replace list item lN, index=$vdX, item="1"

### define bd — `aTD`
- define bd
- if condition=greater than(operand1=$vdX, operand2="0")
  substack:
    - replace list item lN, index=$vdX, item="0"

### define be %s %s %s — `aTE`
- define be %s %s %s
- set variable vhg, value=argument_reporter_string_number(None)
- set variable ve+, value=multiply(num1=operator_mod(num1=argument_reporter_string_number(None), num2="100"), num2="0.06")
- set variable ve,, value=math function(None, num=$ve+)
- set variable ve-, value=subtract(num1=$ve+, num2=$ve,)
- set variable ve., value=multiply(num1=argument_reporter_string_number(None), num2="2.55")
- set variable ve/, value=multiply(num1=$ve., num2=subtract(num1="1", num2=divide(num1=$vhg, num2="100")))
- set variable ve:, value=multiply(num1=$ve., num2=subtract(num1="1", num2=multiply(num1=divide(num1=$vhg, num2="100"), num2=$ve-)))
- set variable ve;, value=multiply(num1=$ve., num2=subtract(num1="1", num2=multiply(num1=divide(num1=$vhg, num2="100"), num2=subtract(num1="1", num2=$ve-))))
- if condition=equals(operand1=$ve,, operand2="0")
  substack:
    - set variable vg8, value=add(num1=add(num1=multiply(num1=round(num=$ve.), num2="65536"), num2=multiply(num1=round(num=$ve;), num2="256")), num2=round(num=$ve/))
    - stop None
- if condition=equals(operand1=$ve,, operand2="1")
  substack:
    - set variable vg8, value=add(num1=add(num1=multiply(num1=round(num=$ve:), num2="65536"), num2=multiply(num1=round(num=$ve.), num2="256")), num2=round(num=$ve/))
    - stop None
- if condition=equals(operand1=$ve,, operand2="2")
  substack:
    - set variable vg8, value=add(num1=add(num1=multiply(num1=round(num=$ve/), num2="65536"), num2=multiply(num1=round(num=$ve.), num2="256")), num2=round(num=$ve;))
    - stop None
- if condition=equals(operand1=$ve,, operand2="3")
  substack:
    - set variable vg8, value=add(num1=add(num1=multiply(num1=round(num=$ve/), num2="65536"), num2=multiply(num1=round(num=$ve:), num2="256")), num2=round(num=$ve.))
    - stop None
- if condition=equals(operand1=$ve,, operand2="4")
  substack:
    - set variable vg8, value=add(num1=add(num1=multiply(num1=round(num=$ve;), num2="65536"), num2=multiply(num1=round(num=$ve/), num2="256")), num2=round(num=$ve.))
    - stop None
- set variable vg8, value=add(num1=add(num1=multiply(num1=round(num=$ve.), num2="65536"), num2=multiply(num1=round(num=$ve/), num2="256")), num2=round(num=$ve:))
- stop None

### define { %s — `aTd`
- define { %s
- set variable vd7, value=add(num1=argument_reporter_string_number(None), num2="0")
- call `

### define | %s — `aTg`
- define | %s
- set variable vd7, value=add(num1=$vd7, num2=add(num1=argument_reporter_string_number(None), num2="0"))
- call `

### define } %s — `aTk`
- define } %s
- set variable vd8, value=add(num1=argument_reporter_string_number(None), num2="0")
- call `

### define ~ %s — `aTn`
- define ~ %s
- set variable vd8, value=add(num1=$vd8, num2=add(num1=argument_reporter_string_number(None), num2="0"))
- call `

### define ba — `aTr`
- define ba
- delete all of list l5
- delete all of list l6
- delete all of list l7
- delete all of list l8
- delete all of list l9
- delete all of list l!
- delete all of list l#

### define bb — `aTy`
- define bb
- if condition=and(operand1=greater than(operand1=$vdX, operand2="0"), operand2=greater than(operand1=data_itemoflist(lO, index=$vdX), operand2="0"))
  substack:
    - add to list l5, item="2"
    - add to list l6, item=motion_xposition
    - add to list l7, item=motion_yposition
    - add to list l8, item=motion_direction
    - add to list l9, item=looks_size
    - add to list l!, item=data_itemoflist(lO, index=$vdX)
    - add to list l#, item=data_itemoflist(lQ, index=$vdX)

### define bn %s — `aV=`
- define bn %s
- add to list lbQ, item=argument_reporter_string_number(None)

### define bl — `aVA`
- define bl
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable ve~, value=data_itemoflist(lbQ, index=data_lengthoflist(lbQ))
- delete item from list lbQ, index=data_lengthoflist(lbQ)
- set variable vfa, value=data_itemoflist(lbQ, index=data_lengthoflist(lbQ))
- delete item from list lbQ, index=data_lengthoflist(lbQ)
- set variable vfb, value=data_itemoflist(lbQ, index=data_lengthoflist(lbQ))
- delete item from list lbQ, index=data_lengthoflist(lbQ)
- call r %n
- set variable vdq, value="-104"
- replace list item lbP, index=$vdr, item="-104"
- add to list lbZ, item=$vdr
- add to list lb0, item=timer
- set variable vh(, value=add(num1=$vfb, num2="0")
- set variable vh), value="0.001"
- if condition=greater than(operand1=$vh(, operand2=$vh))
  substack:
    - set variable vh), value=$vh(
- add to list lb1, item=$vh)
- add to list lb2, item=motion_xposition
- add to list lb3, item=motion_yposition
- add to list lb4, item=$vfa
- add to list lb5, item=$ve~
- set variable vdy, value="wait"

### define bm — `aVV`
- define bm
- set variable vfc, value=data_itemnumoflist(lbZ, item=$vdr)
- if condition=equals(operand1=$vfc, operand2="0")
  substack:
    - set variable vdq, value="-100"
    - set variable vdy, value=""
    - stop None
- set variable vh*, value=divide(num1=subtract(num1=timer, num2=data_itemoflist(lb0, index=$vfc)), num2=data_itemoflist(lb1, index=$vfc))
- set variable vh+, value="1"
- if condition=less than(operand1=$vh*, operand2=$vh+)
  substack:
    - set variable vh+, value=$vh*
- set variable vfd, value=$vh+
- go to x/y x=add(num1=data_itemoflist(lb2, index=$vfc), num2=multiply(num1=subtract(num1=data_itemoflist(lb4, index=$vfc), num2=data_itemoflist(lb2, index=$vfc)), num2=$vfd)), y=add(num1=data_itemoflist(lb3, index=$vfc), num2=multiply(num1=subtract(num1=data_itemoflist(lb5, index=$vfc), num2=data_itemoflist(lb3, index=$vfc)), num2=$vfd))
- call ?
- call bg
- if condition=not(operand=less than(operand1=$vfd, operand2="1"))
  substack:
    - delete item from list lbZ, index=$vfc
    - delete item from list lb0, index=$vfc
    - delete item from list lb1, index=$vfc
    - delete item from list lb2, index=$vfc
    - delete item from list lb3, index=$vfc
    - delete item from list lb4, index=$vfc
    - delete item from list lb5, index=$vfc
    - set variable vdq, value="-100"
    - set variable vdy, value=""

### define bo %s — `aV[`
- define bo %s
- set variable vhl, value=argument_reporter_string_number(None)
- set variable vfe, value=data_itemoflist(lf, index=add(num1=$vhl, num2="11"))
- if / else condition=equals(operand1=$vfe, operand2="34")
  substack:
    - call Y %s %s
    - set variable vh,, value=$vg1
    - call bn %s
  substack2:
    - if / else condition=equals(operand1=$vfe, operand2="35")
      substack:
        - call bn %s
      substack2:
        - if / else condition=equals(operand1=$vfe, operand2="105")
          substack:
            - call bn %s
          substack2:
            - if / else condition=equals(operand1=$vfe, operand2="14")
              substack:
                - call Y %s %s
                - set variable vh,, value=$vg1
                - call bn %s
              substack2:
                - if / else condition=equals(operand1=$vfe, operand2="106")
                  substack:
                    - call bn %s
                  substack2:
                    - if / else condition=or(operand1=equals(operand1=$vfe, operand2="144"), operand2=equals(operand1=$vfe, operand2="40"))
                      substack:
                        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vhl, num2="6"))
                        - set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
                        - call L %n
                        - set variable vff, value=data_itemoflist(lbQ, index=data_lengthoflist(lbQ))
                        - delete item from list lbQ, index=data_lengthoflist(lbQ)
                        - set variable vfe, value=data_itemoflist(lf, index=add(num1=$vhl, num2="11"))
                        - if / else condition=equals(operand1=$vfe, operand2="40")
                          substack:
                            - set variable vfg, value=mouse x
                            - set variable vfh, value=mouse y
                            - if condition=not(operand=or(operand1=equals(operand1=$vff, operand2="mouse-pointer"), operand2=equals(operand1=$vff, operand2="_mouse_")))
                              substack:
                                - call 2 %s
                                - set variable vh,, value=$vg4
                                - set variable vfi, value=$vh,
                                - if condition=greater than(operand1=$vfi, operand2="0")
                                  substack:
                                    - set variable vfg, value=data_itemoflist(lJ, index=$vfi)
                                    - set variable vfh, value=data_itemoflist(lK, index=$vfi)
                            - call bn %s
                          substack2:
                            - call bp %s
                            - set variable vh,, value=$vg!
                            - call bn %s
                      substack2:
                        - if / else condition=equals(operand1=$vfe, operand2="196")
                          substack:
                            - call bK %s
                            - set variable vh,, value=$vg;
                            - call bn %s
                          substack2:
                            - if / else condition=equals(operand1=$vfe, operand2="145")
                              substack:
                                - set variable vdt, value=data_itemoflist(lf, index=add(num1=data_itemoflist(lf, index=add(num1=$vhl, num2="6")), num2="9"))
                                - call L %n
                                - set variable vff, value=data_itemoflist(lbQ, index=data_lengthoflist(lbQ))
                                - delete item from list lbQ, index=data_lengthoflist(lbQ)
                                - call bC %s
                                - set variable vh,, value=$vg-
                                - call bn %s
                              substack2:
                                - if / else condition=equals(operand1=$vfe, operand2="29")
                                  substack:
                                    - call p %b %n
                                    - call bD %s %s
                                    - set variable vh,, value=$vg.
                                    - call bn %s
                                  substack2:
                                    - if / else condition=not(operand=less than(operand1=$vfe, operand2="177"))
                                      substack:
                                        - call bu %s
                                        - set variable vh,, value=$vg%
                                        - call bn %s
                                      substack2:
                                        - if condition=equals(operand1=$vfe, operand2="58")
                                          substack:
                                            - call p %b %n
                                            - call bq %s %s
                                            - set variable vh,, value=$vg#
                                            - call bn %s
- set variable vdt, value=$vhl

### define bj — `aVa`
- define bj
- set variable ve{, value="1"
- repeat times=subtract(num1=add(num1=math function(None, num=divide(num1=data_lengthoflist(lbO), num2="3")), num2="1"), num2="1")
  substack:
    - set variable ve}, value=data_itemoflist(lbO, index=subtract(num1=multiply(num1=$ve{, num2="3"), num2="1"))
    - if condition=equals(operand1=letter of text(letter="1", string=$ve}), operand2="w")
      substack:
        - set variable ve|, value=add(num1=join text(string1=letter of text(letter="2", string=$ve}), string2=join text(string1=letter of text(letter="3", string=$ve}), string2=join text(string1=letter of text(letter="4", string=$ve}), string2=join text(string1=letter of text(letter="5", string=$ve}), string2=letter of text(letter="6", string=$ve}))))), num2="0")
        - replace list item l1, index=$ve|, item=subtract(num1=data_itemoflist(l1, index=$ve|), num2="1")
    - change variable by ve{, value="1"
- replace list item lR, index=$vdX, item="0"
- replace list item lN, index=$vdX, item="0"
- delete item from list lU, index=data_itemnumoflist(lU, item=$vdX)
- change variable by vbm, value="-1"
- set variable ve|, value=add(num1=$vd1, num2="1")
- repeat times=subtract(num1=add(num1=data_lengthoflist(lZ), num2="1"), num2=add(num1=$vd1, num2="1"))
  substack:
    - replace list item l3, index=$ve|, item=subtract(num1=data_itemoflist(l3, index=$ve|), num2="1")
    - change variable by ve|, value="1"
- delete this clone

### define bk %s %s — `aVr`
- define bk %s %s
- set variable vhj, value=argument_reporter_string_number(None)
- set variable vhk, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vhj, operand2="0")
  substack:
    - set variable vg9, value=math function(None, num=divide(num1=$vhk, num2=$vhj))
    - stop None
- if condition=less than(operand1=$vhj, operand2="0")
  substack:
    - if condition=less than(operand1=$vhk, operand2="0")
      substack:
        - set variable vg9, value=subtract(num1=math function(None, num=divide(num1=$vhk, num2=$vhj)), num2="180")
        - stop None
    - set variable vg9, value=add(num1=math function(None, num=divide(num1=$vhk, num2=$vhj)), num2="180")
    - stop None
- if condition=greater than(operand1=$vhk, operand2="0")
  substack:
    - set variable vg9, value="90"
    - stop None
- if condition=less than(operand1=$vhk, operand2="0")
  substack:
    - set variable vg9, value="-90"
    - stop None
- set variable vg9, value="0"
- stop None

### define bq %s %s — `aW@`
- define bq %s %s
- set variable vhn, value=argument_reporter_string_number(None)
- set variable vho, value=argument_reporter_string_number(None)
- if condition=or(operand1=equals(operand1=$vhn, operand2="Stage"), operand2=equals(operand1=$vhn, operand2="_stage_"))
  substack:
    - if condition=equals(operand1=$vho, operand2="backdrop #")
      substack:
        - call Y %s %s
        - set variable vh., value=$vg1
        - set variable vg#, value=$vh.
        - stop None
    - if condition=equals(operand1=$vho, operand2="backdrop name")
      substack:
        - set variable vg#, value=data_itemoflist(lbk, index=data_itemoflist(lO, index="1"))
        - stop None
    - set variable vg#, value="0"
    - stop None
- call 2 %s
- set variable vh., value=$vg4
- set variable vfq, value=$vh.
- if condition=equals(operand1=$vfq, operand2="0")
  substack:
    - set variable vg#, value="0"
    - stop None
- if condition=equals(operand1=$vho, operand2="x position")
  substack:
    - set variable vg#, value=data_itemoflist(lJ, index=$vfq)
    - stop None
- if condition=equals(operand1=$vho, operand2="y position")
  substack:
    - set variable vg#, value=data_itemoflist(lK, index=$vfq)
    - stop None
- if condition=equals(operand1=$vho, operand2="direction")
  substack:
    - set variable vg#, value=data_itemoflist(lL, index=$vfq)
    - stop None
- if condition=equals(operand1=$vho, operand2="costume #")
  substack:
    - call Y %s %s
    - set variable vh., value=$vg1
    - set variable vg#, value=$vh.
    - stop None
- if condition=equals(operand1=$vho, operand2="costume name")
  substack:
    - set variable vg#, value=data_itemoflist(lbk, index=data_itemoflist(lO, index=$vfq))
    - stop None
- if condition=equals(operand1=$vho, operand2="size")
  substack:
    - set variable vg#, value=data_itemoflist(lM, index=$vfq)
    - stop None
- set variable vg#, value="0"
- stop None

### define bp %s — `aWO`
- define bp %s
- set variable vhm, value=argument_reporter_string_number(None)
- if condition=equals(operand1=data_itemoflist(lN, index=$vdX), operand2="0")
  substack:
    - set variable vg!, value="false"
    - stop None
- if condition=equals(operand1=$vhm, operand2="mouse-pointer")
  substack:
    - call # %s %s %s
    - set variable vh-, value=$vg6
    - if condition=equals(operand1=$vh-, operand2="1")
      substack:
        - set variable vg!, value="true"
        - stop None
    - set variable vg!, value="false"
    - stop None
- call $ %s
- if condition=equals(operand1=$vhm, operand2="edge")
  substack:
    - if condition=or(operand1=or(operand1=or(operand1=less than(operand1=$ves, operand2="-240"), operand2=greater than(operand1=$veu, operand2="240")), operand2=less than(operand1=$vet, operand2="-180")), operand2=greater than(operand1=$vev, operand2="180"))
      substack:
        - set variable vg!, value="true"
        - stop None
    - set variable vg!, value="false"
    - stop None
- set variable vfj, value=$ves
- set variable vfk, value=$vet
- set variable vfl, value=$veu
- set variable vfm, value=$vev
- set variable vfn, value=data_itemnumoflist(lA, item=$vhm)
- if condition=equals(operand1=$vfn, operand2="0")
  substack:
    - set variable vg!, value="false"
    - stop None
- set variable vfo, value=data_itemoflist(lz, index=$vfn)
- set variable vfp, value="2"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lI), num2="1"), num2="2")
  substack:
    - if condition=and(operand1=and(operand1=and(operand1=equals(operand1=data_itemoflist(lI, index=$vfp), operand2=$vfo), operand2=equals(operand1=data_itemoflist(lR, index=$vfp), operand2="1")), operand2=equals(operand1=data_itemoflist(lN, index=$vfp), operand2="1")), operand2=not(operand=equals(operand1=$vfp, operand2=$vdX)))
      substack:
        - call $ %s
        - if condition=and(operand1=and(operand1=and(operand1=less than(operand1=$ves, operand2=$vfl), operand2=greater than(operand1=$veu, operand2=$vfj)), operand2=less than(operand1=$vet, operand2=$vfm)), operand2=greater than(operand1=$vev, operand2=$vfk))
          substack:
            - call bA %s %s
            - set variable vh-, value=$vg+
            - if condition=equals(operand1=$vh-, operand2="1")
              substack:
                - set variable vg!, value="true"
                - stop None
    - change variable by vfp, value="1"
- set variable vg!, value="false"
- stop None

### define bt %s — `aX!`
- define bt %s
- set variable vg$, value=subtract(num1=argument_reporter_string_number(None), num2=multiply(num1="360", num2=round(num=divide(num1=argument_reporter_string_number(None), num2="360"))))
- stop None

### define bu %s — `aX*`
- define bu %s
- set variable vhq, value=argument_reporter_string_number(None)
- if condition=equals(operand1=$vhq, operand2="177")
  substack:
    - set variable vg%, value=data_itemoflist(l$, index=$vdX)
    - stop None
- if condition=equals(operand1=$vhq, operand2="178")
  substack:
    - set variable vg%, value=motion_direction
    - stop None
- if condition=equals(operand1=$vhq, operand2="179")
  substack:
    - set variable vg%, value=data_itemoflist(l%, index=$vdX)
    - stop None
- if condition=equals(operand1=$vhq, operand2="180")
  substack:
    - set variable vg%, value=data_itemoflist(l(, index=$vdX)
    - stop None
- if condition=equals(operand1=$vhq, operand2="188")
  substack:
    - set variable vg%, value=$vbC
    - stop None
- if condition=equals(operand1=$vhq, operand2="189")
  substack:
    - set variable vg%, value=$vbD
    - stop None
- if condition=equals(operand1=$vhq, operand2="190")
  substack:
    - set variable vg%, value=$vbE
    - stop None
- if condition=equals(operand1=$vhq, operand2="191")
  substack:
    - set variable vg%, value=$vbF
    - stop None
- set variable vg%, value=$vbG
- stop None

### define bv %s %s %s %s %s %s %s %s — `aX;`
- define bv %s %s %s %s %s %s %s %s
- set variable vhr, value=argument_reporter_string_number(None)
- set variable vhs, value=argument_reporter_string_number(None)
- set variable vht, value=argument_reporter_string_number(None)
- set variable vhu, value=argument_reporter_string_number(None)
- set variable vhv, value=argument_reporter_string_number(None)
- set variable vhw, value=argument_reporter_string_number(None)
- set variable vhx, value=argument_reporter_string_number(None)
- set variable vhy, value=argument_reporter_string_number(None)
- set variable vfv, value=subtract(num1=multiply(num1=subtract(num1=$vhr, num2=$vhs), num2=subtract(num1=$vht, num2=$vhu)), num2=multiply(num1=subtract(num1=$vhv, num2=$vhu), num2=subtract(num1=$vhw, num2=$vhs)))
- set variable vfw, value=subtract(num1=multiply(num1=subtract(num1=$vhx, num2=$vhr), num2=subtract(num1=$vht, num2=$vhv)), num2=multiply(num1=subtract(num1=$vhy, num2=$vhv), num2=subtract(num1=$vhw, num2=$vhr)))
- set variable vfx, value=subtract(num1=multiply(num1=subtract(num1=$vhs, num2=$vhx), num2=subtract(num1=$vht, num2=$vhy)), num2=multiply(num1=subtract(num1=$vhu, num2=$vhy), num2=subtract(num1=$vhw, num2=$vhx)))
- if condition=or(operand1=and(operand1=and(operand1=not(operand=less than(operand1=$vfv, operand2="0")), operand2=not(operand=less than(operand1=$vfw, operand2="0"))), operand2=not(operand=less than(operand1=$vfx, operand2="0"))), operand2=and(operand1=and(operand1=not(operand=greater than(operand1=$vfv, operand2="0")), operand2=not(operand=greater than(operand1=$vfw, operand2="0"))), operand2=not(operand=greater than(operand1=$vfx, operand2="0"))))
  substack:
    - set variable vg(, value="1"
    - stop None
- set variable vg(, value="0"
- stop None

### define br — `aXd`
- define br
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdq, num2="6"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- set variable vdt, value=data_itemoflist(lf, index=add(num1=$vdt, num2="9"))
- call L %n
- set variable vfr, value=add(num1=data_itemoflist(lbQ, index=data_lengthoflist(lbQ)), num2="0")
- delete item from list lbQ, index=data_lengthoflist(lbQ)
- set variable vfs, value=add(num1=data_itemoflist(lbQ, index=data_lengthoflist(lbQ)), num2="0")
- delete item from list lbQ, index=data_lengthoflist(lbQ)
- set variable vft, value=add(num1=data_itemoflist(lbQ, index=data_lengthoflist(lbQ)), num2="0")
- delete item from list lbQ, index=data_lengthoflist(lbQ)
- call bf

### define bs %s — `aXt`
- define bs %s
- set variable vhp, value=argument_reporter_string_number(None)
- if / else condition=or(operand1=or(operand1=or(operand1=equals(operand1=$vhp, operand2="172"), operand2=equals(operand1=$vhp, operand2="176")), operand2=equals(operand1=$vhp, operand2="181")), operand2=equals(operand1=$vhp, operand2="182"))
  substack:
    - call br
    - if / else condition=equals(operand1=$vhp, operand2="172")
      substack:
        - go to x/y x=$vft, y=$vfs
        - call ?
        - replace list item l$, index=$vdX, item=$vfr
      substack2:
        - if / else condition=equals(operand1=$vhp, operand2="176")
          substack:
            - point in direction direction=$vft
            - call bt %s
            - set variable vh/, value=$vg$
            - replace list item l%, index=$vdX, item=$vh/
            - call bt %s
            - set variable vh/, value=$vg$
            - replace list item l(, index=$vdX, item=$vh/
          substack2:
            - if / else condition=equals(operand1=$vhp, operand2="181")
              substack:
                - set variable vbC, value=$vft
                - set variable vbD, value=$vfs
                - set variable vbE, value=$vfr
              substack2:
                - change variable by vbC, value=$vft
                - change variable by vbD, value=$vfs
                - change variable by vbE, value=$vfr
  substack2:
    - call k
    - set variable vfu, value=add(num1=$vdv, num2="0")
    - if / else condition=equals(operand1=$vhp, operand2="170")
      substack:
        - replace list item l$, index=$vdX, item=$vfu
      substack2:
        - if / else condition=equals(operand1=$vhp, operand2="171")
          substack:
            - replace list item l$, index=$vdX, item=add(num1=data_itemoflist(l$, index=$vdX), num2=$vfu)
          substack2:
            - if / else condition=equals(operand1=$vhp, operand2="173")
              substack:
                - point in direction direction=add(num1=motion_direction, num2=$vfu)
              substack2:
                - if / else condition=equals(operand1=$vhp, operand2="174")
                  substack:
                    - call bt %s
                    - set variable vh/, value=$vg$
                    - replace list item l%, index=$vdX, item=$vh/
                  substack2:
                    - if / else condition=equals(operand1=$vhp, operand2="175")
                      substack:
                        - call bt %s
                        - set variable vh/, value=$vg$
                        - replace list item l(, index=$vdX, item=$vh/
                      substack2:
                        - if / else condition=equals(operand1=$vhp, operand2="183")
                          substack:
                            - call bt %s
                            - set variable vh/, value=$vg$
                            - set variable vbF, value=$vh/
                          substack2:
                            - if / else condition=equals(operand1=$vhp, operand2="184")
                              substack:
                                - call bt %s
                                - set variable vh/, value=$vg$
                                - set variable vbF, value=$vh/
                              substack2:
                                - if / else condition=equals(operand1=$vhp, operand2="185")
                                  substack:
                                    - set variable vh:, value=add(num1=$vbG, num2=$vfu)
                                    - set variable vh;, value="90"
                                    - if condition=less than(operand1=$vh:, operand2=$vh;)
                                      substack:
                                        - set variable vh;, value=$vh:
                                    - set variable vh/, value=$vh;
                                    - set variable vh=, value="-90"
                                    - if condition=greater than(operand1=$vh/, operand2=$vh=)
                                      substack:
                                        - set variable vh=, value=$vh/
                                    - set variable vbG, value=$vh=
                                  substack2:
                                    - if / else condition=equals(operand1=$vhp, operand2="186")
                                      substack:
                                        - set variable vh:, value="90"
                                        - if condition=less than(operand1=$vfu, operand2=$vh:)
                                          substack:
                                            - set variable vh:, value=$vfu
                                        - set variable vh/, value=$vh:
                                        - set variable vh;, value="-90"
                                        - if condition=greater than(operand1=$vh/, operand2=$vh;)
                                          substack:
                                            - set variable vh;, value=$vh/
                                        - set variable vbG, value=$vh;
                                      substack2:
                                        - set variable vbH, value=$vdv
- call bg

### define bw %s %s %s %s %s %s — `aX{`
- define bw %s %s %s %s %s %s
- set variable vhz, value=argument_reporter_string_number(None)
- set variable vhA, value=argument_reporter_string_number(None)
- set variable vfy, value=subtract(num1=argument_reporter_string_number(None), num2=$vhz)
- set variable vfz, value=subtract(num1=argument_reporter_string_number(None), num2=$vhA)
- set variable vfA, value=add(num1=multiply(num1=$vfy, num2=$vfy), num2=multiply(num1=$vfz, num2=$vfz))
- set variable vfB, value="0"
- if condition=greater than(operand1=$vfA, operand2="0")
  substack:
    - set variable vh@, value=divide(num1=add(num1=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vhz), num2=$vfy), num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vhA), num2=$vfz)), num2=$vfA)
    - set variable vh[, value="1"
    - if condition=less than(operand1=$vh@, operand2=$vh[)
      substack:
        - set variable vh[, value=$vh@
    - set variable vh?, value=$vh[
    - set variable vh], value="0"
    - if condition=greater than(operand1=$vh?, operand2=$vh])
      substack:
        - set variable vh], value=$vh?
    - set variable vfB, value=$vh]
- set variable vfy, value=subtract(num1=add(num1=$vhz, num2=multiply(num1=$vfB, num2=$vfy)), num2=argument_reporter_string_number(None))
- set variable vfz, value=subtract(num1=add(num1=$vhA, num2=multiply(num1=$vfB, num2=$vfz)), num2=argument_reporter_string_number(None))
- set variable vg), value=add(num1=multiply(num1=$vfy, num2=$vfy), num2=multiply(num1=$vfz, num2=$vfz))
- stop None

### define by %s — `aY!`
- define by %s
- set variable vhE, value=argument_reporter_string_number(None)
- delete all of list lbU
- delete all of list lbV
- set variable vfG, value=data_itemoflist(lO, index=$vhE)
- call bP %s
- set variable vh_, value=$vg=
- if condition=equals(operand1=$vh_, operand2="1")
  substack:
    - set variable vfH, value=subtract(num1=multiply(num1=data_itemoflist(l., index=$vhE), num2="9"), num2="8")
    - set variable vh_, value=math function(None, num=divide(num1=data_itemoflist(l/, index=$vhE), num2="40"))
    - set variable vh`, value="1"
    - if condition=greater than(operand1=$vh_, operand2=$vh`)
      substack:
        - set variable vh`, value=$vh_
    - set variable vfI, value=multiply(num1=$vh`, num2="9")
    - repeat until condition=not(operand=less than(operand1=$vfH, operand2=subtract(num1=multiply(num1=add(num1=data_itemoflist(l., index=$vhE), num2=data_itemoflist(l/, index=$vhE)), num2="9"), num2="8")))
      substack:
        - set variable vfK, value="0"
        - repeat times="3"
          substack:
            - add to list lbU, item=data_itemoflist(lb8, index=add(num1=$vfH, num2=multiply(num1=$vfK, num2="3")))
            - add to list lbV, item=data_itemoflist(lb8, index=add(num1=add(num1=$vfH, num2=multiply(num1=$vfK, num2="3")), num2="1"))
            - change variable by vfK, value="1"
        - change variable by vfH, value=$vfI
    - stop None
- call 8 %s
- if condition=not(operand=equals(operand1=data_itemoflist(lbb, index=$vfG), operand2=""))
  substack:
    - set variable vfJ, value=data_itemnumoflist(l?, item=data_itemoflist(lbb, index=$vfG))
    - if condition=greater than(operand1=$vfJ, operand2="0")
      substack:
        - set variable vfH, value=data_itemoflist(l~, index=$vfJ)
        - set variable vh_, value=math function(None, num=divide(num1=data_itemoflist(lba, index=$vfJ), num2="50"))
        - set variable vh`, value="1"
        - if condition=greater than(operand1=$vh_, operand2=$vh`)
          substack:
            - set variable vh`, value=$vh_
        - set variable vfI, value=multiply(num1=$vh`, num2="3")
        - repeat until condition=not(operand=less than(operand1=$vfH, operand2=add(num1=data_itemoflist(l~, index=$vfJ), num2=multiply(num1=data_itemoflist(lba, index=$vfJ), num2="3"))))
          substack:
            - call bz %s %s
            - call bz %s %s
            - change variable by vfH, value=$vfI
- set variable vfH, value=data_itemoflist(lbo, index=$vfG)
- set variable vh_, value=math function(None, num=divide(num1=data_itemoflist(lbp, index=$vfG), num2="50"))
- set variable vh`, value="1"
- if condition=greater than(operand1=$vh_, operand2=$vh`)
  substack:
    - set variable vh`, value=$vh_
- set variable vfI, value=$vh`
- repeat until condition=not(operand=less than(operand1=$vfH, operand2=add(num1=data_itemoflist(lbo, index=$vfG), num2=data_itemoflist(lbp, index=$vfG))))
  substack:
    - call bz %s %s
    - if condition=not(operand=equals(operand1=data_itemoflist(lbv, index=$vfH), operand2="4"))
      substack:
        - call bz %s %s
    - change variable by vfH, value=$vfI

### define bx %s %s %s — `aYk`
- define bx %s %s %s
- set variable vhB, value=argument_reporter_string_number(None)
- set variable vhC, value=argument_reporter_string_number(None)
- set variable vhD, value=argument_reporter_string_number(None)
- if condition=or(operand1=or(operand1=or(operand1=less than(operand1=$vhC, operand2=subtract(num1=data_itemoflist(lbq, index=$vhB), num2="2")), operand2=greater than(operand1=$vhC, operand2=add(num1=data_itemoflist(lbs, index=$vhB), num2="2"))), operand2=less than(operand1=$vhD, operand2=subtract(num1=data_itemoflist(lbr, index=$vhB), num2="2"))), operand2=greater than(operand1=$vhD, operand2=add(num1=data_itemoflist(lbt, index=$vhB), num2="2")))
  substack:
    - set variable vg*, value="0"
    - stop None
- if condition=not(operand=equals(operand1=data_itemoflist(lbb, index=$vhB), operand2=""))
  substack:
    - set variable vfE, value=data_itemnumoflist(l?, item=data_itemoflist(lbb, index=$vhB))
    - if condition=greater than(operand1=$vfE, operand2="0")
      substack:
        - set variable vfC, value=data_itemoflist(l~, index=$vfE)
        - repeat times=data_itemoflist(lba, index=$vfE)
          substack:
            - if condition=not(operand=greater than(operand1=math function(None, num=subtract(num1=data_itemoflist(l}, index=$vfC), num2=$vhD)), operand2="1.1"))
              substack:
                - if condition=and(operand1=not(operand=less than(operand1=$vhC, operand2=subtract(num1=data_itemoflist(l}, index=add(num1=$vfC, num2="1")), num2="1"))), operand2=not(operand=greater than(operand1=$vhC, operand2=add(num1=data_itemoflist(l}, index=add(num1=$vfC, num2="2")), num2="1"))))
                  substack:
                    - set variable vg*, value="1"
                    - stop None
            - change variable by vfC, value="3"
- set variable vfC, value=data_itemoflist(lbo, index=$vhB)
- set variable vfD, value=add(num1=$vfC, num2=data_itemoflist(lbp, index=$vhB))
- repeat until condition=not(operand=less than(operand1=$vfC, operand2=$vfD))
  substack:
    - set variable vfF, value=add(num1=divide(num1=data_itemoflist(lbB, index=$vfC), num2="2"), num2="0.6")
    - if / else condition=equals(operand1=data_itemoflist(lbv, index=$vfC), operand2="3")
      substack:
        - call bv %s %s %s %s %s %s %s %s
        - set variable vh^, value=$vg(
        - if condition=equals(operand1=$vh^, operand2="1")
          substack:
            - set variable vg*, value="1"
            - stop None
        - call bw %s %s %s %s %s %s
        - set variable vh^, value=$vg)
        - if condition=less than(operand1=$vh^, operand2=multiply(num1=$vfF, num2=$vfF))
          substack:
            - set variable vg*, value="1"
            - stop None
        - change variable by vfC, value="1"
      substack2:
        - call bw %s %s %s %s %s %s
        - set variable vh^, value=$vg)
        - if condition=less than(operand1=$vh^, operand2=multiply(num1=$vfF, num2=$vfF))
          substack:
            - set variable vg*, value="1"
            - stop None
    - change variable by vfC, value="1"
- set variable vg*, value="0"
- stop None

### define bE %s %s — `aZ,`
- define bE %s %s
- call by %s
- call bP %s
- set variable vic, value=$vg=
- if condition=and(operand1=and(operand1=greater than(operand1=argument_reporter_string_number(None), operand2="-1"), operand2=equals(operand1=$vic, operand2="0")), operand2=equals(operand1=data_itemoflist(lbb, index=data_itemoflist(lO, index=$vdX)), operand2=""))
  substack:
    - delete all of list lbU
    - delete all of list lbV
    - set variable vfT, value=data_itemoflist(lO, index=$vdX)
    - set variable vfS, value=data_itemoflist(lbo, index=$vfT)
    - repeat times=subtract(num1=add(num1=data_itemoflist(lbo, index=$vfT), num2=data_itemoflist(lbp, index=$vfT)), num2=data_itemoflist(lbo, index=$vfT))
      substack:
        - if condition=equals(operand1=data_itemoflist(lbw, index=$vfS), operand2=argument_reporter_string_number(None))
          substack:
            - call bz %s %s
            - call bz %s %s
        - change variable by vfS, value="1"
- call $ %s
- set variable vfM, value=divide(num1=add(num1=$ves, num2=$veu), num2="2")
- set variable vfN, value=divide(num1=add(num1=$vet, num2=$vev), num2="2")
- set variable vfO, value=motion_xposition
- set variable vfP, value=motion_yposition
- set variable vfQ, value=looks_size
- set variable vfR, value="false"
- pen up
- switch costume costume=looks_costume(None)
- set size size="100"
- show
- set variable vfS, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbU), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=$vfR, operand2="false")
      substack:
        - set variable vfU, value=add(num1=math function(None, num=add(num1=multiply(num1=subtract(num1=data_itemoflist(lbU, index=$vfS), num2=$vfM), num2=subtract(num1=data_itemoflist(lbU, index=$vfS), num2=$vfM)), num2=multiply(num1=subtract(num1=data_itemoflist(lbV, index=$vfS), num2=$vfN), num2=subtract(num1=data_itemoflist(lbV, index=$vfS), num2=$vfN)))), num2="0.001")
        - set variable vfV, value=add(num1=data_itemoflist(lbU, index=$vfS), num2=multiply(num1=divide(num1=subtract(num1=data_itemoflist(lbU, index=$vfS), num2=$vfM), num2=$vfU), num2="2.5"))
        - set variable vfW, value=add(num1=data_itemoflist(lbV, index=$vfS), num2=multiply(num1=divide(num1=subtract(num1=data_itemoflist(lbV, index=$vfS), num2=$vfN), num2=$vfU), num2="2.5"))
        - call # %s %s %s
        - set variable vic, value=$vg6
        - if condition=equals(operand1=$vic, operand2="0")
          substack:
            - go to x/y x=$vfV, y=$vfW
            - if condition=touching color(color=argument_reporter_string_number(None))
              substack:
                - set variable vfR, value="true"
    - change variable by vfS, value="1"
- hide
- switch costume costume=looks_costume(None)
- set size size=$vfQ
- go to x/y x=$vfO, y=$vfP
- set variable vg/, value=$vfR
- stop None

### define bA %s %s — `aZA`
- define bA %s %s
- call by %s
- set variable vfL, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbU), num2="1"), num2="1")
  substack:
    - call # %s %s %s
    - set variable vh{, value=$vg6
    - if condition=equals(operand1=$vh{, operand2="1")
      substack:
        - set variable vg+, value="1"
        - stop None
    - change variable by vfL, value="1"
- call by %s
- set variable vfL, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbU), num2="1"), num2="1")
  substack:
    - call # %s %s %s
    - set variable vh{, value=$vg6
    - if condition=equals(operand1=$vh{, operand2="1")
      substack:
        - set variable vg+, value="1"
        - stop None
    - change variable by vfL, value="1"
- set variable vg+, value="0"
- stop None

### define bB %s — `aZM`
- define bB %s
- set variable vhF, value=argument_reporter_string_number(None)
- set variable vd,, value=data_itemnumoflist(lbW, item=$vhF)
- if condition=greater than(operand1=$vd,, operand2="0")
  substack:
    - set variable vg,, value=data_itemoflist(lbX, index=$vd,)
    - stop None
- if condition=equals(operand1=letter of text(letter="1", string=$vhF), operand2="#")
  substack:
    - set variable vg,, value=add(num1=join text(string1="0x", string2=join text(string1=letter of text(letter="2", string=$vhF), string2=join text(string1=letter of text(letter="3", string=$vhF), string2=join text(string1=letter of text(letter="4", string=$vhF), string2=join text(string1=letter of text(letter="5", string=$vhF), string2=join text(string1=letter of text(letter="6", string=$vhF), string2=letter of text(letter="7", string=$vhF))))))), num2="0")
    - stop None
- set variable vg,, value=add(num1=$vhF, num2="0")
- stop None

### define bC %s — `aZR`
- define bC %s
- if condition=equals(operand1=data_itemoflist(lN, index=$vdX), operand2="0")
  substack:
    - set variable vg-, value="false"
    - stop None
- call bB %s
- set variable vh|, value=$vg,
- call bE %s %s
- set variable vh}, value=$vg/
- set variable vg-, value=$vh}
- stop None

### define bD %s %s — `aZZ`
- define bD %s %s
- if condition=equals(operand1=data_itemoflist(lN, index=$vdX), operand2="0")
  substack:
    - set variable vg., value="false"
    - stop None
- call bB %s
- set variable vh~, value=$vg,
- call bB %s
- set variable via, value=$vg,
- call bE %s %s
- set variable vib, value=$vg/
- set variable vg., value=$vib
- stop None

### define bz %s %s — `aZq`
- define bz %s %s
- add to list lbU, item=subtract(num1=add(num1=$ved, num2=multiply(num1=multiply(num1=$veb, num2=argument_reporter_string_number(None)), num2=$vea)), num2=multiply(num1=$vec, num2=argument_reporter_string_number(None)))
- add to list lbV, item=add(num1=add(num1=$vee, num2=multiply(num1=multiply(num1=$vec, num2=argument_reporter_string_number(None)), num2=$vea)), num2=multiply(num1=$veb, num2=argument_reporter_string_number(None)))

### when I receive mp — `cdx`
- when I receive mp
- call i

### when I receive mu — `cfN`
- when I receive mu
- call A %s
- broadcast and wait broadcast_input=if(condition=less than(operand1=$vhj, operand2="0"))
- broadcast and wait broadcast_input=if(condition=greater than(operand1=$vhk, operand2="0"))

### when I receive mn — `cfQ`
- when I receive mn
- call z %s
- if condition=less than(operand1=$vdp, operand2="1")
  substack:
    - if / else condition=greater than(operand1=data_lengthoflist(ln), operand2="0")
      substack:
        - set variable vdH, value=data_itemoflist(ln, index=subtract(num1=data_lengthoflist(ln), num2="1"))
      substack2:
        - set variable vdH, value="var"
- call D %s %b
- if condition=less than(operand1=$vdA, operand2="1")
  substack:
    - if / else condition=greater than(operand1=data_itemoflist(lm, index="1"), operand2="2")
      substack:
        - set variable vdG, value=data_itemoflist(lm, index=subtract(num1=data_itemoflist(lm, index="1"), num2="4"))
      substack2:
        - set variable vdG, value="list"

### when I receive mq — `cfm`
- when I receive mq
- ask and wait question="New Variable Name:"
- if condition=greater than(operand1=sensing_answer, operand2="")
  substack:
    - set variable vdH, value=sensing_answer
    - call z %s
    - if condition=less than(operand1=$vdp, operand2="1")
      substack:
        - call P %s %s
    - broadcast and wait broadcast_input=if(condition=greater than(operand1=$vhk, operand2="0"))

### when I receive mt — `cft`
- when I receive mt
- ask and wait question="New List Name:"
- if condition=greater than(operand1=sensing_answer, operand2="")
  substack:
    - set variable vdG, value=sensing_answer
    - call y %n %s
    - broadcast and wait broadcast_input=if(condition=greater than(operand1=$vhk, operand2="0"))

### when I receive mx — `cgF`
- when I receive mx
- if condition=greater than(operand1=$vdx, operand2="0")
  substack:
    - ask and wait question=data_itemoflist(lbP, index=add(num1=$vdx, num2="2"))
    - set variable vdI, value=sensing_answer
    - set variable vdx, value="0"

### when I receive mS — `ck?`
- when I receive mS
- hide

### when I receive mX — `cl/`
- when I receive mX
- stop None
- hide

### when I receive m$ — `cm^`
- when I receive m$
- hide
- set variable vbl, value="1"
- clear pen
- delete all of list lV
- delete all of list lW
- set variable vd=, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lg), num2="1"), num2="1")
  substack:
    - add to list lV, item=data_itemoflist(lg, index=$vd=)
    - add to list lW, item=$vbn
    - change variable by vd=, value="1"
- set variable vd=, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lX), num2="1"), num2="1")
  substack:
    - add to list lV, item=data_itemoflist(lX, index=$vd=)
    - add to list lW, item=data_itemoflist(lY, index=$vd=)
    - change variable by vd=, value="1"
- delete all of list lZ
- delete all of list l0
- delete all of list l1
- delete all of list l2
- delete all of list l3
- delete all of list l4
- delete all of list l5
- delete all of list l6
- delete all of list l7
- delete all of list l8
- delete all of list l9
- delete all of list l!
- delete all of list l#
- delete all of list lI
- delete all of list lJ
- delete all of list lK
- delete all of list lL
- delete all of list lM
- delete all of list lN
- delete all of list lO
- delete all of list lP
- delete all of list lQ
- delete all of list lR
- delete all of list lS
- delete all of list lT
- delete all of list l$
- delete all of list l%
- delete all of list l(
- delete all of list l-
- delete all of list l.
- delete all of list l/
- set variable vbH, value="3D"
- set variable vbI, value="0"
- delete all of list l)
- delete all of list l*
- delete all of list l+
- delete all of list l,
- delete all of list lU
- set variable vbC, value="0"
- set variable vbD, value="0"
- set variable vbE, value="0"
- set variable vbF, value="0"
- set variable vbG, value="20"
- set variable vd?, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lz), num2="1"), num2="1")
  substack:
    - call W %s %s
    - set variable vhT, value=$vgZ
    - call 1 %s %s %s %s %s %s %s %s %s
    - change variable by vd?, value="1"
- set variable vbm, value=data_lengthoflist(lI)
- reset timer
- set variable vd@, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lI), num2="1"), num2="1")
  substack:
    - set variable vd0, value=$vd@
    - set variable vdZ, value="0"
    - create clone of clone_option=control_create_clone_of_menu(None)
    - change variable by vd@, value="1"
- set variable vd!, value="1"
- call 3

### when I receive m% — `cr;`
- when I receive m%
- set variable vbl, value="0"
- if condition=not(operand=equals(operand1=$vdX, operand2="0"))
  substack:
    - delete this clone

### control start as clone — `cr@`
- control start as clone
- if condition=equals(operand1=$vbl, operand2="0")
  substack:
    - delete this clone
- set variable vdX, value=$vd0
- set variable vdY, value=data_itemoflist(lI, index=$vdX)
- delete all of list lbO
- delete all of list lbT
- delete all of list lbP
- delete all of list lbQ
- delete all of list lbR
- delete all of list lbS
- delete all of list lbZ
- delete all of list lb0
- delete all of list lb1
- delete all of list lb2
- delete all of list lb3
- delete all of list lb4
- delete all of list lb5
- set variable vdI, value=""
- set variable vdw, value="0"
- set variable vdo, value="1"
- set variable vdx, value="0"
- set variable vdz, value=""
- set variable vdL, value=timer
- set variable vdE, value=timer
- set variable vd2, value="0"
- pen up
- call ] %s
- call _ %s
- switch costume costume=looks_costume(None)
- clear graphic effects
- if / else condition=equals(operand1=data_itemoflist(lQ, index=$vdX), operand2="left-right")
  substack:
    - motion setrotationstyle None
  substack2:
    - if / else condition=equals(operand1=data_itemoflist(lQ, index=$vdX), operand2="don't rotate")
      substack:
        - motion setrotationstyle None
      substack2:
        - motion setrotationstyle None
- go to x/y x=data_itemoflist(lJ, index=$vdX), y=data_itemoflist(lK, index=$vdX)
- point in direction direction=data_itemoflist(lL, index=$vdX)
- set size size=data_itemoflist(lM, index=$vdX)
- if / else condition=and(operand1=equals(operand1=data_itemoflist(lN, index=$vdX), operand2="1"), operand2=greater than(operand1=$vdY, operand2="0"))
  substack:
    - show
  substack2:
    - hide
- set variable vd1, value=data_lengthoflist(lZ)
- delete all of list lbY
- set variable veZ, value="0"
- repeat times=data_lengthoflist(lV)
  substack:
    - add to list lbY, item="0"
    - change variable by veZ, value="1"
- set variable vd9, value=data_itemoflist(lS, index=$vdX)
- if / else condition=equals(operand1=$vdZ, operand2="1")
  substack:
    - call . %s
  substack2:
    - call . %s
- repeat until condition=not(operand=equals(operand1=$vbl, operand2="1"))
  substack:
    - if condition=and(operand1=equals(operand1=$vbI, operand2=$vdX), operand2=greater than(operand1=$vdX, operand2="0"))
      substack:
        - if condition=mouse down?
          substack:
            - call 6 %s
            - go to x/y x=add(num1=$vd_, num2=$vbJ), y=add(num1=$vd`, num2=$vbK)
    - call :
    - if condition=greater than(operand1=data_lengthoflist(lbO), operand2="0")
      substack:
        - call U
    - call -
