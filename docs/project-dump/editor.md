# Editor

- Stage: False
- Blocks: 4072
- Variables: 130
- Lists: 10
- Costumes: 93
- Sounds: 0

Block names and values are kept as exported. This is a readable structural
dump, not executable JavaScript or a translated implementation.

## Scripts and custom blocks

### define , — `aAL`
- define ,
- set variable vcM, value=$vb[
- if condition=or(operand1=less than(operand1=mouse x, operand2="-100"), operand2=less than(operand1=$vcM, operand2="1"))
  substack:
    - stop None
- if / else condition=and(operand1=less than(operand1=subtract(num1=timer, num2=$vcq), operand2="0.5"), operand2=equals(operand1=$vcr, operand2=$vcM))
  substack:
    - set variable vcq, value="0"
    - set variable vcs, value="0"
    - set variable vct, value="0"
    - if condition=greater than(operand1=data_lengthoflist(lbF), operand2="2")
      substack:
        - set variable vct, value=data_itemoflist(lbF, index="2")
        - set variable vcs, value=data_itemoflist(lbF, index="3")
    - delete all of list lbF
    - add to list lbF, item="duplicate"
    - add to list lbF, item="delete block"
    - set variable vcd, value=mouse x
    - set variable vce, value=mouse y
    - call 0 %n
    - if / else condition=equals(operand1=$vb;, operand2="1")
      substack:
        - call z %n %b
        - add to list lg, item=$vl
        - replace list item lf, index=add(num1=$vl, num2="1"), item=add(num1=mouse x, num2="12")
        - replace list item lf, index=add(num1=$vl, num2="2"), item=subtract(num1=mouse y, num2="12")
      substack2:
        - if condition=equals(operand1=$vb;, operand2="2")
          substack:
            - set variable vcN, value=data_itemoflist(lf, index=add(num1=$vcM, num2="9"))
            - set variable vcO, value=data_itemoflist(lf, index=add(num1=$vcM, num2="1"))
            - set variable vcP, value=data_itemoflist(lf, index=add(num1=$vcM, num2="2"))
            - call r %n %n %n
            - if condition=and(operand1=data_listcontainsitem(lh, item=data_itemoflist(lf, index=$vcM)), operand2=greater than(operand1=$vcN, operand2="0"))
              substack:
                - replace list item lf, index=add(num1=$vcM, num2="9"), item="0"
                - if / else condition=greater than(operand1=$vcs, operand2="0")
                  substack:
                    - replace list item lf, index=add(num1=$vcs, num2=$vct), item=$vcN
                  substack2:
                    - add to list lg, item=$vcN
                    - replace list item lf, index=add(num1=$vcN, num2="1"), item=$vcO
                    - replace list item lf, index=add(num1=$vcN, num2="2"), item=$vcP
            - call V %n
    - set variable vb[, value="0"
    - set variable vl, value="0"
    - set variable vp, value="2"
    - broadcast and wait broadcast_input=broadcast("palette changed")
    - wait until condition=not(operand=mouse down?)
  substack2:
    - set variable vcq, value=timer
    - set variable vcr, value=$vcM

### define - %s — `aA[`
- define - %s
- set variable vcY, value=join text(string1="", string2=argument_reporter_string_number(None))
- if condition=or(operand1=contains(string1=$vcY, string2="|"), operand2=contains(string1=$vcY, string2="\\"))
  substack:
    - set variable vcZ, value=""
    - set variable vc0, value="1"
    - repeat times=subtract(num1=add(num1=text length(string=$vcY), num2="1"), num2="1")
      substack:
        - set variable vc1, value=letter of text(letter=$vc0, string=$vcY)
        - if / else condition=equals(operand1=$vc1, operand2="|")
          substack:
            - set variable vcZ, value=join text(string1=$vcZ, string2="\\!")
          substack2:
            - if / else condition=equals(operand1=$vc1, operand2="\\")
              substack:
                - set variable vcZ, value=join text(string1=$vcZ, string2="\\\\")
              substack2:
                - set variable vcZ, value=join text(string1=$vcZ, string2=$vc1)
        - change variable by vc0, value="1"
    - set variable vcY, value=$vcZ
- set variable vcT, value=join text(string1=$vcT, string2=join text(string1=$vcY, string2="|"))

### define + — `aAl`
- define +
- if condition=or(operand1=or(operand1=not(operand=equals(operand1=$vo, operand2="5")), operand2=greater than(operand1=mouse x, operand2="-221")), operand2=greater than(operand1=mouse y, operand2="120"))
  substack:
    - set variable vcQ, value="0"
    - stop None
- set variable vcI, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ll), num2="1"), num2="1")
  substack:
    - set variable vcJ, value=data_itemoflist(ll, index=$vcI)
    - if condition=and(operand1=equals(operand1=data_itemoflist(lf, index=add(num1=$vcJ, num2="11")), operand2="99"), operand2=not(operand=equals(operand1=data_itemoflist(lf, index=data_itemoflist(lf, index=add(num1=$vcJ, num2="6"))), operand2="bt")))
      substack:
        - if condition=and(operand1=not(operand=greater than(operand1=mouse y, operand2=data_itemoflist(lf, index=add(num1=$vcJ, num2="2")))), operand2=not(operand=less than(operand1=mouse y, operand2=subtract(num1=data_itemoflist(lf, index=add(num1=$vcJ, num2="2")), num2=data_itemoflist(lf, index=add(num1=$vcJ, num2="4"))))))
          substack:
            - set variable vcK, value=data_itemoflist(lf, index=add(num1=data_itemoflist(lf, index=add(num1=$vcJ, num2="6")), num2="5"))
            - set variable vcL, value=data_itemnumoflist(l:, item=$vcK)
            - if / else condition=greater than(operand1=$vcL, operand2="0")
              substack:
                - delete item from list l:, index=$vcL
              substack2:
                - add to list l:, item=$vcK
            - set variable vp, value="2"
            - wait until condition=not(operand=mouse down?)
            - set variable vcQ, value="1"
            - stop None
    - change variable by vcI, value="1"
- set variable vcQ, value="0"
- stop None

### define . — `aBd`
- define .
- set variable vcW, value=""
- if condition=greater than(operand1=$vcV, operand2=text length(string=$vcU))
  substack:
    - set variable vcX, value="0"
    - stop None
- set variable vc2, value=letter of text(letter=$vcV, string=$vcU)
- repeat until condition=not(operand=not(operand=equals(operand1=$vc2, operand2="|")))
  substack:
    - if / else condition=equals(operand1=$vc2, operand2="\\")
      substack:
        - change variable by vcV, value="1"
        - if / else condition=equals(operand1=letter of text(letter=$vcV, string=$vcU), operand2="!")
          substack:
            - set variable vcW, value=join text(string1=$vcW, string2="|")
          substack2:
            - set variable vcW, value=join text(string1=$vcW, string2="\\")
      substack2:
        - set variable vcW, value=join text(string1=$vcW, string2=$vc2)
    - change variable by vcV, value="1"
    - if condition=greater than(operand1=$vcV, operand2=text length(string=$vcU))
      substack:
        - set variable vcX, value="0"
        - stop None
    - set variable vc2, value=letter of text(letter=$vcV, string=$vcU)
- change variable by vcV, value="1"

### define : — `aDB`
- define :
- set variable vc8, value=data_itemoflist(lbM, index=$vc5)
- set variable vc9, value=data_itemoflist(lbM, index=add(num1=$vc5, num2="1"))
- change variable by vc5, value="2"
- repeat times=$vc9
  substack:
    - change variable by vc8, value=multiply(num1=data_itemoflist(lbN, index=data_itemoflist(lbM, index=$vc5)), num2=data_itemoflist(lbM, index=add(num1=$vc5, num2="1")))
    - change variable by vc5, value="2"

### define / %s %s %s %s %s %s %s %s — `aDu`
- define / %s %s %s %s %s %s %s %s
- delete all of list lbN
- add to list lbN, item=argument_reporter_string_number(None)
- add to list lbN, item=argument_reporter_string_number(None)
- add to list lbN, item=argument_reporter_string_number(None)
- add to list lbN, item=argument_reporter_string_number(None)
- add to list lbN, item=argument_reporter_string_number(None)
- add to list lbN, item=argument_reporter_string_number(None)
- set variable vc5, value=argument_reporter_string_number(None)
- repeat times=argument_reporter_string_number(None)
  substack:
    - set variable vc6, value=data_itemoflist(lbM, index=$vc5)
    - change variable by vc5, value="1"
    - if / else condition=equals(operand1=$vc6, operand2="1")
      substack:
        - pen up
      substack2:
        - if / else condition=equals(operand1=$vc6, operand2="2")
          substack:
            - pen down
          substack2:
            - if / else condition=equals(operand1=$vc6, operand2="4")
              substack:
                - pen setPenColorToColor color=data_itemoflist(lbM, index=$vc5)
                - change variable by vc5, value="1"
              substack2:
                - call :
                - set variable vc7, value=$vc8
                - if / else condition=equals(operand1=$vc6, operand2="3")
                  substack:
                    - pen setPenSizeTo size=$vc7
                  substack2:
                    - if / else condition=equals(operand1=$vc6, operand2="5")
                      substack:
                        - pen setPenColorToColor color=data_itemoflist(lbE, index=$vc7)
                      substack2:
                        - if / else condition=equals(operand1=$vc6, operand2="6")
                          substack:
                            - call :
                            - go to x/y x=$vc7, y=$vc8
                          substack2:
                            - if / else condition=equals(operand1=$vc6, operand2="7")
                              substack:
                                - change x by dx=$vc7
                              substack2:
                                - if / else condition=equals(operand1=$vc6, operand2="8")
                                  substack:
                                    - change y by dy=$vc7
                                  substack2:
                                    - if / else condition=equals(operand1=$vc6, operand2="9")
                                      substack:
                                        - set x x=$vc7
                                      substack2:
                                        - set y y=$vc7

### define p %n %n — `aj.`
- define p %n %n
- set variable vc{, value=argument_reporter_string_number(None)
- set variable vc|, value=argument_reporter_string_number(None)
- set variable vb;, value="0"
- if condition=equals(operand1=data_itemoflist(lf, index=$vl), operand2="hat")
  substack:
    - stop None
- set variable vb8, value="0"
- set variable vb), value="1"
- delete item from list lbF, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
- repeat times=data_lengthoflist(lg)
  substack:
    - add to list lbF, item=data_itemoflist(lg, index=$vb))
    - change variable by vb), value="1"
- repeat until condition=equals(operand1=data_lengthoflist(lbF), operand2="0")
  substack:
    - set variable vb,, value=data_itemoflist(lbF, index="last")
    - set variable vb|, value=data_itemoflist(lf, index=$vb,)
    - delete item from list lbF, index="last"
    - if condition=data_listcontainsitem(lh, item=$vb|)
      substack:
        - set variable vb%, value=subtract(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="2")), num2=$vc{)
        - if condition=and(operand1=greater than(operand1=$vb%, operand2="-8"), operand2=less than(operand1=$vb%, operand2=add(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="4")), num2="8")))
          substack:
            - set variable vb$, value=subtract(num1=$vc|, num2=data_itemoflist(lf, index=add(num1=$vb,, num2="1")))
            - if condition=and(operand1=greater than(operand1=$vb$, operand2="-28"), operand2=less than(operand1=$vb$, operand2="38"))
              substack:
                - if / else condition=less than(operand1=$vb%, operand2="6")
                  substack2:
                    - if / else condition=greater than(operand1=$vb%, operand2=subtract(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="4")), num2="6"))
                      substack:
                        - set variable vb;, value=$vb,
                        - set variable vb=, value="9"
                        - delete item from list lbF, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
                        - pen setPenColorToColor color="#ffffff"
                        - pen setPenSizeTo size="5"
                        - set variable vb!, value=subtract(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="2")), num2=data_itemoflist(lf, index=add(num1=$vb,, num2="4")))
                        - go to x/y x=data_itemoflist(lf, index=add(num1=$vb,, num2="1")), y=$vb!
                        - pen down
                        - change x by dx=data_itemoflist(lf, index=add(num1=$vl, num2="3"))
                        - pen up
                        - stop None
                      substack2:
                        - if condition=or(operand1=equals(operand1=$vb|, operand2="nst1"), operand2=equals(operand1=$vb|, operand2="nst2"))
                          substack:
                            - set variable vb!, value=data_itemoflist(lf, index=add(num1=$vb,, num2="7"))
                            - set variable vb}, value=data_itemoflist(lf, index=add(num1=$vb,, num2="8"))
                            - if / else condition=greater than(operand1=$vb!, operand2="0")
                              substack:
                                - set variable vb%, value=data_itemoflist(lf, index=add(num1=$vb!, num2="2"))
                                - if / else condition=greater than(operand1=$vb}, operand2="0")
                                  substack:
                                    - set variable vb}, value=data_itemoflist(lf, index=add(num1=$vb}, num2="2"))
                                  substack2:
                                    - set variable vb}, value=data_itemoflist(lf, index=add(num1=$vb,, num2="2"))
                                    - change variable by vb}, value=subtract(num1="18", num2=data_itemoflist(lf, index=add(num1=$vb,, num2="4")))
                              substack2:
                                - if / else condition=equals(operand1=$vb|, operand2="nst1")
                                  substack:
                                    - set variable vb%, value=data_itemoflist(lf, index=add(num1=$vb,, num2="2"))
                                    - change variable by vb%, value=subtract(num1="18", num2=data_itemoflist(lf, index=add(num1=$vb,, num2="4")))
                                  substack2:
                                    - if / else condition=greater than(operand1=$vb}, operand2="0")
                                      substack:
                                        - set variable vb}, value=data_itemoflist(lf, index=add(num1=$vb}, num2="2"))
                                      substack2:
                                        - set variable vb}, value=data_itemoflist(lf, index=add(num1=$vb,, num2="2"))
                                        - change variable by vb}, value=subtract(num1="18", num2=data_itemoflist(lf, index=add(num1=$vb,, num2="4")))
                                    - set variable vb%, value=add(num1=$vb}, num2="18")
                            - if condition=less than(operand1=math function(None, num=subtract(num1=$vb%, num2=$vc{)), operand2="6")
                              substack:
                                - call w %n %n %n
                                - stop None
                            - if condition=and(operand1=equals(operand1=$vb|, operand2="nst2"), operand2=less than(operand1=math function(None, num=subtract(num1=$vb}, num2=$vc{)), operand2="6"))
                              substack:
                                - call w %n %n %n
                                - stop None
            - if condition=greater than(operand1=data_itemoflist(lf, index=add(num1=$vb,, num2="6")), operand2="0")
              substack:
                - add to list lbF, item=data_itemoflist(lf, index=add(num1=$vb,, num2="6"))
            - if condition=greater than(operand1=data_itemoflist(lf, index=add(num1=$vb,, num2="7")), operand2="0")
              substack:
                - add to list lbF, item=data_itemoflist(lf, index=add(num1=$vb,, num2="7"))
            - if condition=greater than(operand1=data_itemoflist(lf, index=add(num1=$vb,, num2="8")), operand2="0")
              substack:
                - add to list lbF, item=data_itemoflist(lf, index=add(num1=$vb,, num2="8"))
        - if condition=greater than(operand1=data_itemoflist(lf, index=add(num1=$vb,, num2="9")), operand2="0")
          substack:
            - add to list lbF, item=data_itemoflist(lf, index=add(num1=$vb,, num2="9"))

### define W %s — `aj:`
- define W %s
- set variable vc}, value=argument_reporter_string_number(None)
- delete item from list lbF, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
- if / else condition=equals(operand1=$vc}, operand2="op")
  substack:
    - add to list lbF, item="abs"
    - add to list lbF, item="floor"
    - add to list lbF, item="ceiling"
    - add to list lbF, item="sqrt"
    - add to list lbF, item="sin"
    - add to list lbF, item="cos"
    - add to list lbF, item="tan"
    - add to list lbF, item="asin"
    - add to list lbF, item="acos"
    - add to list lbF, item="atan"
    - add to list lbF, item="ln"
    - add to list lbF, item="log"
    - add to list lbF, item="e ^"
    - add to list lbF, item="10 ^"
  substack2:
    - if / else condition=equals(operand1=$vc}, operand2="dt")
      substack:
        - add to list lbF, item="year"
        - add to list lbF, item="month"
        - add to list lbF, item="date"
        - add to list lbF, item="day of week"
        - add to list lbF, item="hour"
        - add to list lbF, item="minute"
        - add to list lbF, item="second"
      substack2:
        - if / else condition=equals(operand1=$vc}, operand2="va")
          substack:
            - set variable vb!, value="1"
            - repeat times=divide(num1=data_lengthoflist(ln), num2="2")
              substack:
                - add to list lbF, item=data_itemoflist(ln, index=$vb!)
                - change variable by vb!, value="2"
          substack2:
            - if / else condition=equals(operand1=$vc}, operand2=if / else(condition=or(operand1=argument_reporter_boolean(None), operand2=equals(operand1=$vb*, operand2="<"))))
              substack:
                - set variable vb!, value="1"
                - repeat times=data_lengthoflist(lg)
                  substack:
                    - call K %n
                    - change variable by vb!, value="1"
                - if condition=not(operand=data_listcontainsitem(lbF, item=$vcj))
                  substack:
                    - add to list lbF, item=$vcj
                - add to list lbF, item="new message..."
              substack2:
                - if / else condition=equals(operand1=$vc}, operand2="ls")
                  substack:
                    - set variable vb!, value="2"
                    - repeat times=divide(num1=subtract(num1=data_itemoflist(lm, index="1"), num2="2"), num2="4")
                      substack:
                        - add to list lbF, item=data_itemoflist(lm, index=$vb!)
                        - change variable by vb!, value="4"
                  substack2:
                    - if / else condition=equals(operand1=$vc}, operand2="co")
                      substack:
                        - add to list lbF, item=$vc}
                      substack2:
                        - if / else condition=equals(operand1=$vc}, operand2="sp")
                          substack:
                            - add to list lbF, item=$vc}
                          substack2:
                            - if / else condition=equals(operand1=$vc}, operand2="pt")
                              substack:
                                - add to list lbF, item="mouse-pointer"
                              substack2:
                                - if / else condition=equals(operand1=$vc}, operand2="key")
                                  substack:
                                    - set variable vb!, value="1"
                                    - repeat times=data_lengthoflist(lbG)
                                      substack:
                                        - add to list lbF, item=data_itemoflist(lbG, index=$vb!)
                                        - change variable by vb!, value="1"
                                  substack2:
                                    - if / else condition=equals(operand1=$vc}, operand2="rs")
                                      substack:
                                        - add to list lbF, item="left-right"
                                        - add to list lbF, item="don't rotate"
                                        - add to list lbF, item="all around"
                                      substack2:
                                        - if / else condition=equals(operand1=$vc}, operand2="st")
                                          substack:
                                            - add to list lbF, item=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
                                            - add to list lbF, item="this script"
                                            - add to list lbF, item="other scripts in sprite"
                                          substack2:
                                            - if / else condition=equals(operand1=$vc}, operand2="?li")
                                              substack:
                                                - add to list lbF, item="1"
                                                - add to list lbF, item="last"
                                              substack2:
                                                - if / else condition=equals(operand1=$vc}, operand2="?lia")
                                                  substack:
                                                    - add to list lbF, item="1"
                                                    - add to list lbF, item="last"
                                                    - add to list lbF, item=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
                                                  substack2:
                                                    - add to list lbF, item=$vc}

### define 5 %n %n — `aj=`
- define 5 %n %n
- set variable vc~, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vp, operand2="0")
  substack:
    - stop None
- if condition=equals(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - call N
    - if / else condition=greater than(operand1=$vc~, operand2="0")
      substack:
        - if condition=greater than(operand1=add(num1=$vb~, num2=$vc~), operand2="150")
          substack:
            - stop None
      substack2:
        - if condition=less than(operand1=add(num1=$vca, num2=$vc~), operand2="-150")
          substack:
            - stop None
    - set variable vb8, value="1"
    - repeat times=data_lengthoflist(lg)
      substack:
        - set variable vb!, value=data_itemoflist(lg, index=$vb8)
        - set variable vb%, value=add(num1=data_itemoflist(lf, index=add(num1=$vb!, num2="2")), num2=$vc~)
        - replace list item lf, index=add(num1=$vb!, num2="2"), item=$vb%
        - change variable by vb8, value="1"
    - call L %n
    - stop None
- if / else condition=less than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - if condition=greater than(operand1=$vck, operand2="0")
      substack:
        - set variable vck, value="0"
        - set variable vb8, value="1"
        - repeat times=data_lengthoflist(lg)
          substack:
            - set variable vb!, value=data_itemoflist(lg, index=$vb8)
            - set variable vb$, value=subtract(num1=data_itemoflist(lf, index=add(num1=$vb!, num2="1")), num2="140")
            - replace list item lf, index=add(num1=$vb!, num2="1"), item=$vb$
            - change variable by vb8, value="1"
        - call L %n
        - stop None
  substack2:
    - if condition=equals(operand1=$vck, operand2="0")
      substack:
        - set variable vck, value="140"
        - set variable vb8, value="1"
        - repeat times=data_lengthoflist(lg)
          substack:
            - set variable vb!, value=data_itemoflist(lg, index=$vb8)
            - set variable vb$, value=add(num1=data_itemoflist(lf, index=add(num1=$vb!, num2="1")), num2="140")
            - replace list item lf, index=add(num1=$vb!, num2="1"), item=$vb$
            - change variable by vb8, value="1"
        - call L %n
        - stop None

### define O %n — `aj?`
- define O %n
- set variable vda, value=argument_reporter_string_number(None)
- if condition=equals(operand1=$vp, operand2="0")
  substack:
    - set variable vb8, value="1"
    - if / else condition=greater than(operand1=$vda, operand2="0")
      substack:
        - if condition=greater than(operand1=add(num1=$vci, num2=$vda), operand2="-160")
          substack:
            - stop None
      substack2:
        - if condition=less than(operand1=add(num1=$vch, num2=$vda), operand2="120")
          substack:
            - stop None
    - repeat times=data_lengthoflist(ll)
      substack:
        - call P %n %n %n
        - change variable by vb8, value="1"
    - change variable by vch, value=$vda
    - change variable by vci, value=$vda
    - call L %n

### define 6 %s %n %n — `aj]`
- define 6 %s %n %n
- set variable vb#, value=add(num1=math function(None, num=argument_reporter_string_number(None)), num2="6")
- set variable vb8, value="1"
- set x x=subtract(num1=argument_reporter_string_number(None), num2="1")
- repeat times=text length(string=argument_reporter_string_number(None))
  substack:
    - switch costume costume=letter of text(letter=$vb8, string=argument_reporter_string_number(None))
    - set variable vb9, value=data_itemoflist(lo, index=looks_costumenumbername(None))
    - switch costume costume=looks_costume(None)
    - if / else condition=equals(operand1=$vb9, operand2="0")
      substack:
        - change x by dx="4"
      substack2:
        - set variable vb!, value="1"
        - repeat times=letter of text(letter="1", string=$vb9)
          substack:
            - change variable by vb!, value="1"
            - if / else condition=equals(operand1=letter of text(letter=$vb!, string=$vb9), operand2="0")
              substack:
                - change variable by vb!, value="1"
                - set y y=add(num1=$vb#, num2="1")
              substack2:
                - set y y=$vb#
                - pen down
                - change y by dy=subtract(num1="1", num2=letter of text(letter=$vb!, string=$vb9))
                - pen up
                - change variable by vb!, value="1"
            - repeat until condition=equals(operand1=letter of text(letter=$vb!, string=$vb9), operand2="0")
              substack:
                - change y by dy=subtract(num1="-1", num2=letter of text(letter=$vb!, string=$vb9))
                - change variable by vb!, value="1"
                - pen down
                - change y by dy=subtract(num1="1", num2=letter of text(letter=$vb!, string=$vb9))
                - pen up
                - change variable by vb!, value="1"
            - change x by dx="1"
        - change x by dx="1"
    - change variable by vb8, value="1"

### define h %n %b %n %n — `ak)`
- define h %n %b %n %n
- if / else condition=greater than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - if / else condition=greater than(operand1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6")), operand2="0")
      substack:
        - set variable vb*, value=data_itemoflist(lf, index=argument_reporter_string_number(None))
        - if / else condition=equals(operand1=$vb*, operand2="<")
          substack:
            - call h %n %b %n %n
            - set variable vb-, value=add(num1=subtract(num1=$vb-, num2=argument_reporter_string_number(None)), num2="4")
          substack2:
            - if / else condition=argument_reporter_boolean(None)
              substack:
                - call h %n %b %n %n
                - set variable vb-, value=add(num1=subtract(num1=$vb-, num2=argument_reporter_string_number(None)), num2="4")
              substack2:
                - call h %n %b %n %n
                - set variable vb-, value=add(num1=subtract(num1=$vb-, num2=argument_reporter_string_number(None)), num2="5")
        - call c %n
        - set variable vb*, value=data_itemoflist(lf, index=argument_reporter_string_number(None))
        - if / else condition=equals(operand1=$vb*, operand2="hat")
          substack:
            - call d %n %n
            - set variable vb., value=subtract(num1=$vb., num2="3")
          substack2:
            - call d %n %n
            - if / else condition=or(operand1=argument_reporter_boolean(None), operand2=equals(operand1=$vb*, operand2="<"))
              substack:
                - set variable vb., value=add(num1=$vb., num2="2")
              substack2:
                - set variable vb., value=add(num1=$vb., num2="4")
        - if / else condition=equals(operand1=$vb*, operand2="nst1")
          substack:
            - add to list lbF, item=$vb-
            - add to list lbF, item=$vb.
            - call h %n %b %n %n
            - if / else condition=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
              substack:
                - set variable vb., value=add(num1=data_itemoflist(lbF, index="last"), num2="18")
              substack2:
                - set variable vb., value=add(num1=subtract(num1=argument_reporter_string_number(None), num2=$vb.), num2="12")
            - delete item from list lbF, index="last"
            - set variable vb-, value=data_itemoflist(lbF, index="last")
            - delete item from list lbF, index="last"
          substack2:
            - if / else condition=equals(operand1=$vb*, operand2="nst2")
              substack:
                - add to list lbF, item=$vb-
                - add to list lbF, item=$vb.
                - call h %n %b %n %n
                - if / else condition=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
                  substack:
                    - set variable vb., value=add(num1=data_itemoflist(lbF, index="last"), num2="18")
                  substack2:
                    - set variable vb., value=add(num1=subtract(num1=argument_reporter_string_number(None), num2=$vb.), num2="12")
                - delete item from list lbF, index="last"
                - set variable vb-, value=data_itemoflist(lbF, index="last")
                - delete item from list lbF, index="last"
                - add to list lbF, item=$vb-
                - add to list lbF, item=$vb.
                - call h %n %b %n %n
                - if / else condition=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
                  substack:
                    - set variable vb., value=add(num1=data_itemoflist(lbF, index="last"), num2="18")
                  substack2:
                    - set variable vb., value=add(num1=subtract(num1=argument_reporter_string_number(None), num2=$vb.), num2="12")
                - delete item from list lbF, index="last"
                - set variable vb-, value=data_itemoflist(lbF, index="last")
                - delete item from list lbF, index="last"
              substack2:
                - if condition=equals(operand1=$vb*, operand2="---")
                  substack:
                    - set variable vb., value="4"
      substack2:
        - if / else condition=equals(operand1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="5")), operand2="")
          substack:
            - call 7 %s
          substack2:
            - call 7 %s
        - set variable vb-, value=add(num1="2", num2=$vb+)
        - set variable vb., value="11"
        - set variable vb*, value=data_itemoflist(lf, index=argument_reporter_string_number(None))
        - if / else condition=or(operand1=equals(operand1=$vb*, operand2="t"), operand2=equals(operand1=$vb*, operand2="?"))
          substack:
            - change variable by vb., value="4"
            - if / else condition=greater than(operand1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="10")), operand2="0")
              substack:
                - change variable by vb-, value="12"
              substack2:
                - change variable by vb-, value="5"
          substack2:
            - if / else condition=or(operand1=equals(operand1=$vb*, operand2="n"), operand2=equals(operand1=$vb*, operand2="o"))
              substack:
                - change variable by vb., value="4"
                - if / else condition=greater than(operand1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="10")), operand2="0")
                  substack:
                    - change variable by vb-, value="14"
                  substack2:
                    - change variable by vb-, value="6"
              substack2:
                - if / else condition=equals(operand1=$vb*, operand2="cb")
                  substack:
                    - change variable by vb., value="4"
                    - change variable by vb-, value="11"
    - replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="1"), item=argument_reporter_string_number(None)
    - replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="2"), item=argument_reporter_string_number(None)
    - replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="3"), item=$vb-
    - replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="4"), item=$vb.
    - set variable vb,, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="9"))
    - if / else condition=greater than(operand1=$vb,, operand2="0")
      substack:
        - if / else condition=argument_reporter_boolean(None)
          substack:
            - call h %n %b %n %n
          substack2:
            - call h %n %b %n %n
      substack2:
        - change variable by vb-, value=argument_reporter_string_number(None)
        - set variable vb., value=subtract(num1=argument_reporter_string_number(None), num2=$vb.)
  substack2:
    - set variable vb-, value=argument_reporter_string_number(None)
    - set variable vb., value=argument_reporter_string_number(None)
- set variable vb,, value=argument_reporter_string_number(None)

### define b %n — `akC`
- define b %n
- set variable vb,, value=data_itemoflist(lg, index=argument_reporter_string_number(None))
- if / else condition=greater than(operand1=$vb,, operand2="0")
  substack:
    - call h %n %b %n %n
    - call n %n %b %b
    - call b %n

### define c %n — `akJ`
- define c %n
- set variable vb., value="0"
- if / else condition=greater than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - set variable vb,, value=argument_reporter_string_number(None)
    - repeat until condition=less than(operand1=$vb,, operand2="1")
      substack:
        - if condition=greater than(operand1=data_itemoflist(lf, index=add(num1=$vb,, num2="4")), operand2=$vb.)
          substack:
            - set variable vb., value=data_itemoflist(lf, index=add(num1=$vb,, num2="4"))
        - set variable vb,, value=data_itemoflist(lf, index=add(num1=$vb,, num2="9"))

### define d %n %n — `akS`
- define d %n %n
- if / else condition=greater than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - set variable vb,, value=argument_reporter_string_number(None)
    - repeat until condition=less than(operand1=$vb,, operand2="1")
      substack:
        - set variable vb., value=divide(num1=subtract(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="4")), num2=argument_reporter_string_number(None)), num2="2")
        - if condition=less than(operand1=$vb., operand2="0")
          substack:
            - call l %n %n %b
        - set variable vb,, value=data_itemoflist(lf, index=add(num1=$vb,, num2="9"))
- set variable vb., value=argument_reporter_string_number(None)

### define e %n %n %n %n %n %b — `akW`
- define e %n %n %n %n %n %b
- set variable vdd, value=argument_reporter_string_number(None)
- set variable vde, value=argument_reporter_string_number(None)
- call / %s %s %s %s %s %s %s %s
- call 6 %s %n %n
- if condition=argument_reporter_boolean(None)
  substack:
    - call / %s %s %s %s %s %s %s %s

### define f %n %n %n %n %s — `akX`
- define f %n %n %n %n %s
- call / %s %s %s %s %s %s %s %s
- call 6 %s %n %n

### define g %n %n %n %n %n %n %s — `akY`
- define g %n %n %n %n %n %n %s
- set variable vc=, value=argument_reporter_string_number(None)
- set variable vc?, value=argument_reporter_string_number(None)
- set variable vc@, value=argument_reporter_string_number(None)
- set variable vc[, value=argument_reporter_string_number(None)
- set variable vc], value=argument_reporter_string_number(None)
- set variable vc^, value=argument_reporter_string_number(None)
- call i %n %n %n %n %n %n %n
- call i %n %n %n %n %n %n %n
- if / else condition=equals(operand1=$vc^, operand2="")
  substack2:
    - call i %n %n %n %n %n %n %n
- call / %s %s %s %s %s %s %s %s
- if / else condition=equals(operand1=$vc^, operand2="")
  substack:
    - set y y=add(num1=subtract(num1=$vc?, num2=$vc]), num2="12")
    - pen up
  substack2:
    - call / %s %s %s %s %s %s %s %s
    - call 6 %s %n %n

### define a %n %n %n %n %n %s — `akv`
- define a %n %n %n %n %n %s
- call / %s %s %s %s %s %s %s %s
- if condition=not(operand=equals(operand1=argument_reporter_string_number(None), operand2=""))
  substack:
    - pen setPenSizeTo size="1"
    - pen setPenColorToColor color="#ffffff"
    - call 6 %s %n %n

### define i %n %n %n %n %n %n %n — `al{`
- define i %n %n %n %n %n %n %n
- set variable vc#, value=argument_reporter_string_number(None)
- set variable vc$, value=argument_reporter_string_number(None)
- set variable vc%, value=argument_reporter_string_number(None)
- set variable vc(, value=argument_reporter_string_number(None)
- set variable vc), value=argument_reporter_string_number(None)
- set variable vc*, value=argument_reporter_string_number(None)
- set variable vc+, value=argument_reporter_string_number(None)
- set variable vco, value=$vc#
- pen up
- pen setPenColorToColor color=data_itemoflist(lbE, index=subtract(num1=multiply(num1=$vc#, num2="3"), num2="1"))
- if / else condition=greater than(operand1=$vc(, operand2="0")
  substack:
    - call / %s %s %s %s %s %s %s %s
    - set variable vcm, value=subtract(num1=$vc), num2="10")
    - repeat until condition=less than(operand1=$vcm, operand2=add(num1=subtract(num1=$vc), num2=$vc$), num2="4"))
      substack:
        - call / %s %s %s %s %s %s %s %s
        - change variable by vcm, value="-4"
    - call / %s %s %s %s %s %s %s %s
  substack2:
    - call / %s %s %s %s %s %s %s %s
    - set variable vcm, value=subtract(num1=$vc), num2="10")
    - repeat until condition=less than(operand1=$vcm, operand2=add(num1=subtract(num1=$vc), num2=$vc$), num2="4"))
      substack:
        - call / %s %s %s %s %s %s %s %s
        - change variable by vcm, value="-4"
    - call / %s %s %s %s %s %s %s %s
    - go to x/y x=add(num1=add(num1=$vc*, num2=$vc(), num2="6"), y=$vc)
    - go to x/y x=add(num1=add(num1=$vc*, num2=$vc(), num2="9"), y=subtract(num1=$vc), num2="3")
    - go to x/y x=add(num1=add(num1=$vc*, num2=$vc(), num2="17"), y=subtract(num1=$vc), num2="3")
    - go to x/y x=add(num1=add(num1=$vc*, num2=$vc(), num2="20"), y=$vc)
    - go to x/y x=subtract(num1=add(num1=$vc*, num2=$vc%), num2="4"), y=$vc)
    - go to x/y x=subtract(num1=add(num1=$vc*, num2=$vc%), num2="1.2"), y=subtract(num1=$vc), num2="1.2")
    - go to x/y x=add(num1=$vc*, num2=$vc%), y=subtract(num1=$vc), num2="4")
    - go to x/y x=add(num1=$vc*, num2=$vc%), y=add(num1=subtract(num1=$vc), num2=$vc$), num2="4")
    - go to x/y x=subtract(num1=add(num1=$vc*, num2=$vc%), num2="1.2"), y=add(num1=subtract(num1=$vc), num2=$vc$), num2="1.2")
    - go to x/y x=subtract(num1=add(num1=$vc*, num2=$vc%), num2="4"), y=subtract(num1=$vc), num2=$vc$)
    - go to x/y x=add(num1=add(num1=$vc*, num2=$vc+), num2="20"), y=subtract(num1=$vc), num2=$vc$)
    - go to x/y x=add(num1=add(num1=$vc*, num2=$vc+), num2="17"), y=subtract(num1=subtract(num1=$vc), num2=$vc$), num2="3")
    - go to x/y x=add(num1=add(num1=$vc*, num2=$vc+), num2="9"), y=subtract(num1=subtract(num1=$vc), num2=$vc$), num2="3")
    - go to x/y x=add(num1=add(num1=$vc*, num2=$vc+), num2="6"), y=subtract(num1=$vc), num2=$vc$)
    - go to x/y x=add(num1=$vc*, num2="4"), y=subtract(num1=$vc), num2=$vc$)
    - go to x/y x=add(num1=$vc*, num2="1.2"), y=add(num1=subtract(num1=$vc), num2=$vc$), num2="1.2")
    - go to x/y x=$vc*, y=add(num1=subtract(num1=$vc), num2=$vc$), num2="4")
    - pen up

### define j %n %n %n %n %n — `al|`
- define j %n %n %n %n %n
- set variable vc-, value=argument_reporter_string_number(None)
- set variable vc., value=argument_reporter_string_number(None)
- set variable vc/, value=argument_reporter_string_number(None)
- set variable vc:, value=argument_reporter_string_number(None)
- set variable vc;, value=argument_reporter_string_number(None)
- set variable vco, value=$vc-
- call / %s %s %s %s %s %s %s %s
- set variable vcm, value=subtract(num1=subtract(num1=$vc:, num2="9"), num2="10")
- repeat until condition=less than(operand1=$vcm, operand2=add(num1=subtract(num1=$vc:, num2=$vc.), num2="4"))
  substack:
    - call / %s %s %s %s %s %s %s %s
    - change variable by vcm, value="-4"
- call / %s %s %s %s %s %s %s %s

### define k %n %n %n %n %s %b — `al}`
- define k %n %n %n %n %s %b
- set variable vdf, value=argument_reporter_string_number(None)
- set variable vdg, value=argument_reporter_string_number(None)
- call / %s %s %s %s %s %s %s %s
- call 6 %s %n %n
- if condition=argument_reporter_boolean(None)
  substack:
    - call / %s %s %s %s %s %s %s %s

### define l %n %n %b — `al~`
- define l %n %n %b
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="0")
      substack:
        - replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="2"), item=add(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="2")), num2=argument_reporter_string_number(None))
      substack2:
        - replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="1"), item=add(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="1")), num2=argument_reporter_string_number(None))
    - call l %n %n %b
    - call l %n %n %b
    - call l %n %n %b
    - if / else condition=argument_reporter_boolean(None)
      substack2:
        - call l %n %n %b

### define m %n %n %n %n %n %s — `amq`
- define m %n %n %n %n %n %s
- call / %s %s %s %s %s %s %s %s
- if condition=not(operand=equals(operand1=argument_reporter_string_number(None), operand2=""))
  substack:
    - pen setPenSizeTo size="1"
    - pen setPenColorToColor color="#ffffff"
    - call 6 %s %n %n

### define n %n %b %b — `amx`
- define n %n %b %b
- set variable vb*, value=data_itemoflist(lf, index=argument_reporter_string_number(None))
- set variable vce, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="2"))
- if condition=and(operand1=not(operand=argument_reporter_boolean(None)), operand2=less than(operand1=$vce, operand2=$vs))
  substack:
    - stop None
- set variable vb., value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="4"))
- if condition=or(operand1=argument_reporter_boolean(None), operand2=less than(operand1=subtract(num1=$vce, num2=$vb.), operand2=$vr))
  substack:
    - set variable vb-, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="3"))
    - set variable vb(, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="5"))
    - if / else condition=equals(operand1=$vb*, operand2="b")
      substack:
        - call i %n %n %n %n %n %n %n
      substack2:
        - if / else condition=equals(operand1=$vb*, operand2="hat")
          substack:
            - call j %n %n %n %n %n
          substack2:
            - if / else condition=equals(operand1=$vb*, operand2="nst1")
              substack:
                - set variable vb,, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="7"))
                - if / else condition=greater than(operand1=$vb,, operand2="0")
                  substack:
                    - set variable vb,, value=data_itemoflist(lf, index=add(num1=$vb,, num2="2"))
                  substack2:
                    - set variable vb,, value=add(num1=subtract(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="2")), num2=$vb.), num2="18")
                - call g %n %n %n %n %n %n %s
              substack2:
                - if / else condition=equals(operand1=$vb*, operand2="nst2")
                  substack:
                    - set variable vb,, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="7"))
                    - set variable vb|, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="8"))
                    - if / else condition=greater than(operand1=$vb,, operand2="0")
                      substack:
                        - set variable vb,, value=data_itemoflist(lf, index=add(num1=$vb,, num2="2"))
                        - if / else condition=greater than(operand1=$vb|, operand2="0")
                          substack:
                            - set variable vb|, value=data_itemoflist(lf, index=add(num1=$vb|, num2="2"))
                          substack2:
                            - set variable vb|, value=add(num1=subtract(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="2")), num2=$vb.), num2="18")
                      substack2:
                        - if / else condition=greater than(operand1=$vb|, operand2="0")
                          substack:
                            - set variable vb|, value=data_itemoflist(lf, index=add(num1=$vb|, num2="2"))
                            - set variable vb,, value=add(num1=$vb|, num2="18")
                          substack2:
                            - set variable vb|, value=add(num1=subtract(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="2")), num2=$vb.), num2="18")
                            - set variable vb,, value=add(num1=$vb|, num2="18")
                    - call g %n %n %n %n %n %n %s
                  substack2:
                    - if / else condition=equals(operand1=$vb*, operand2=call custom block(aa=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6")), ab=not, ac=add(num1=argument_reporter_string_number(None), num2="4"), ad=subtract(num1=argument_reporter_string_number(None), num2="1")))
                      substack:
                        - call a %n %n %n %n %n %s
                      substack2:
                        - if / else condition=equals(operand1=$vb*, operand2="<")
                          substack:
                            - call m %n %n %n %n %n %s
                          substack2:
                            - if / else condition=equals(operand1=$vb*, operand2="")
                              substack:
                                - pen setPenSizeTo size="1"
                                - pen setPenColorToColor color="#ffffff"
                                - if / else condition=equals(operand1=$vb(, operand2="")
                                  substack2:
                                    - call 6 %s %n %n
                              substack2:
                                - if / else condition=equals(operand1=$vb*, operand2="t")
                                  substack:
                                    - set variable vb*, value=letter of text(letter="1", string=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="10")))
                                    - if / else condition=equals(operand1=$vb*, operand2="")
                                      substack:
                                        - call k %n %n %n %n %s %b
                                      substack2:
                                        - if / else condition=equals(operand1=$vb*, operand2="?")
                                          substack:
                                            - call k %n %n %n %n %s %b
                                          substack2:
                                            - call f %n %n %n %n %s
                                  substack2:
                                    - if / else condition=equals(operand1=$vb*, operand2="n")
                                      substack:
                                        - set variable vb*, value=letter of text(letter="1", string=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="10")))
                                        - call e %n %n %n %n %n %b
                                      substack2:
                                        - if / else condition=equals(operand1=$vb*, operand2="o")
                                          substack:
                                            - call a %n %n %n %n %n %s
                                          substack2:
                                            - if / else condition=equals(operand1=$vb*, operand2="?")
                                              substack:
                                                - call o %n %n %n %n
                                              substack2:
                                                - if / else condition=equals(operand1=$vb*, operand2="bt")
                                                  substack:
                                                    - pen setPenSizeTo size="1"
                                                    - pen setPenColorToColor color="#575e75"
                                                    - call 6 %s %n %n
    - set variable vb,, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
    - if condition=greater than(operand1=$vb,, operand2="0")
      substack:
        - call n %n %b %b
    - set variable vb,, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="7"))
    - if condition=greater than(operand1=$vb,, operand2="0")
      substack:
        - call n %n %b %b
    - set variable vb,, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="8"))
    - if condition=greater than(operand1=$vb,, operand2="0")
      substack:
        - call n %n %b %b
- set variable vb,, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="9"))
- if condition=and(operand1=greater than(operand1=$vb,, operand2="0"), operand2=not(operand=argument_reporter_boolean(None)))
  substack:
    - call n %n %b %b

### define o %n %n %n %n — `aog`
- define o %n %n %n %n
- call / %s %s %s %s %s %s %s %s
- set variable vcn, value="0"
- repeat times=argument_reporter_string_number(None)
  substack:
    - set variable vcm, value=math function(None, num=subtract(num1=divide(num1=argument_reporter_string_number(None), num2="2"), num2=add(num1=$vcn, num2="0.5")))
    - call / %s %s %s %s %s %s %s %s
    - change variable by vcn, value="1"

### define v — `ap.`
- define v
- if / else condition=less than(operand1=add(num1=$vb?, num2=$vb/), operand2=subtract(num1=$vck, num2="240"))
  substack:
    - call V %n
  substack2:
    - if / else condition=equals(operand1=$vb;, operand2="0")
      substack:
        - add to list lg, item=$vl
      substack2:
        - if / else condition=data_listcontainsitem(lh, item=data_itemoflist(lf, index=$vl))
          substack:
            - set variable vb(, value=$vl
            - repeat until condition=less than(operand1=data_itemoflist(lf, index=add(num1=$vb(, num2="9")), operand2="1")
              substack:
                - set variable vb(, value=data_itemoflist(lf, index=add(num1=$vb(, num2="9"))
            - replace list item lf, index=add(num1=$vb(, num2="9"), item=data_itemoflist(lf, index=add(num1=$vb;, num2=$vb=))
            - replace list item lf, index=add(num1=$vb;, num2=$vb=), item=$vl
          substack2:
            - set variable vb(, value=data_itemoflist(lf, index=add(num1=$vb;, num2=$vb=))
            - replace list item lf, index=add(num1=$vl, num2="9"), item=data_itemoflist(lf, index=add(num1=$vb(, num2="9"))
            - replace list item lf, index=add(num1=$vb;, num2=$vb=), item=$vl
            - replace list item lf, index=add(num1=$vb(, num2="9"), item="0"
            - if / else condition=data_listcontainsitem(li, item=data_itemoflist(lf, index=$vb())
              substack:
                - add to list lg, item=$vb(
                - call y %n
              substack2:
                - call V %n
- set variable vl, value="0"
- set variable vp, value="2"

### define r %n %n %n — `apD`
- define r %n %n %n
- set variable vdb, value=argument_reporter_string_number(None)
- set variable vdc, value=argument_reporter_string_number(None)
- set variable vl, value=$vdb
- if / else condition=greater than(operand1=$vdc, operand2="0")
  substack:
    - if / else condition=data_listcontainsitem(lh, item=data_itemoflist(lf, index=$vdb))
      substack:
        - replace list item lf, index=add(num1=$vdc, num2=argument_reporter_string_number(None)), item="0"
      substack2:
        - if / else condition=data_listcontainsitem(li, item=data_itemoflist(lf, index=$vdb))
          substack:
            - call x
            - replace list item lf, index=add(num1=$vdc, num2=argument_reporter_string_number(None)), item=$vb,
            - replace list item lf, index=add(num1=$vb,, num2="9"), item=data_itemoflist(lf, index=add(num1=$vdb, num2="9"))
            - replace list item lf, index=add(num1=$vdb, num2="9"), item="0"
  substack2:
    - set variable vb!, value="1"
    - repeat times=data_lengthoflist(lg)
      substack:
        - if / else condition=equals(operand1=data_itemoflist(lg, index=$vb!), operand2=$vdb)
          substack:
            - delete item from list lg, index=$vb!
          substack2:
            - change variable by vb!, value="1"

### define s %n %n %b — `apP`
- define s %n %n %b
- delete item from list lbF, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
- set variable vb8, value="0"
- set variable vb), value=data_lengthoflist(lg)
- repeat until condition=or(operand1=greater than(operand1=$vb8, operand2="0"), operand2=less than(operand1=$vb), operand2="1"))
  substack:
    - call M %n %n %n
    - change variable by vb), value="-1"
- if condition=and(operand1=argument_reporter_boolean(None), operand2=less than(operand1=$vb8, operand2="1"))
  substack:
    - set variable vb), value=data_lengthoflist(ll)
    - repeat until condition=or(operand1=greater than(operand1=$vb8, operand2="0"), operand2=less than(operand1=$vb), operand2="1"))
      substack:
        - call M %n %n %n
        - change variable by vb), value="-1"

### define t — `apS`
- define t
- set variable vb#, value="0"
- repeat until condition=less than(operand1=data_lengthoflist(lbF), operand2="2")
  substack:
    - set variable vb*, value=data_itemoflist(lf, index=data_itemoflist(lbF, index="1"))
    - if condition=not(operand=equals(operand1=$vb#, operand2="9"))
      substack:
        - if condition=or(operand1=data_listcontainsitem(lh, item=$vb*), operand2=data_listcontainsitem(li, item=$vb*))
          substack:
            - stop None
    - delete item from list lbF, index="1"
    - set variable vb#, value=data_itemoflist(lbF, index="1")
    - delete item from list lbF, index="1"

### define u %n %n — `apY`
- define u %n %n
- set variable vb,, value=data_itemoflist(ll, index=argument_reporter_string_number(None))
- if condition=greater than(operand1=$vb,, operand2="0")
  substack:
    - call h %n %b %n %n
    - call u %n %n
- call L %n

### define q %n %n %b — `apa`
- define q %n %n %b
- set variable vb;, value="0"
- call s %n %n %b
- repeat until condition=less than(operand1=data_lengthoflist(lbF), operand2="2")
  substack:
    - set variable vb*, value=data_itemoflist(lf, index=data_itemoflist(lbF, index="1"))
    - if condition=data_listcontainsitem(lj, item=$vb*)
      substack:
        - if condition=or(operand1=argument_reporter_boolean(None), operand2=not(operand=or(operand1=equals(operand1=$vb*, operand2="?"), operand2=equals(operand1=$vb*, operand2="<"))))
          substack:
            - if / else condition=or(operand1=equals(operand1=$vb*, operand2="t"), operand2=equals(operand1=$vb*, operand2="n"))
              substack:
                - set variable vb*, value=data_itemoflist(lf, index=add(num1=data_itemoflist(lbF, index="1"), num2="10"))
              substack2:
                - set variable vb*, value=""
            - if condition=or(operand1=equals(operand1=$vb*, operand2=""), operand2=equals(operand1=letter of text(letter="1", string=$vb*), operand2="?"))
              substack:
                - set variable vb;, value=data_itemoflist(lbF, index="3")
                - set variable vb=, value=data_itemoflist(lbF, index="2")
                - set variable vb,, value=data_itemoflist(lbF, index="1")
                - pen setPenColorToColor color=join text(string1="0x50", string2="ffffff")
                - pen setPenSizeTo size=add(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="4")), num2="5")
                - set variable vb%, value=divide(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="4")), num2="2")
                - go to x/y x=subtract(num1=add(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="1")), num2=$vb%), num2="1"), y=subtract(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="2")), num2=$vb%)
                - pen down
                - set variable vb$, value=subtract(num1=subtract(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="3")), num2=multiply(num1="2", num2=$vb%)), num2="1")
                - change x by dx=$vb$
                - pen setPenColorToColor color="#ffffff"
                - pen changePenSizeBy size="-2"
                - change x by dx=subtract(num1="0", num2=$vb$)
                - pen up
                - call n %n %b %b
                - stop None
    - delete item from list lbF, index="1"
    - repeat until condition=or(operand1=less than(operand1=data_lengthoflist(lbF), operand2="2"), operand2=equals(operand1=data_itemoflist(lbF, index="1"), operand2="6"))
      substack:
        - delete item from list lbF, index="1"
        - delete item from list lbF, index="1"
    - delete item from list lbF, index="1"

### define w %n %n %n — `ap}`
- define w %n %n %n
- set variable vb;, value=$vb,
- set variable vb=, value=argument_reporter_string_number(None)
- delete item from list lbF, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
- call / %s %s %s %s %s %s %s %s
- change x by dx=data_itemoflist(lf, index=add(num1=$vl, num2="3"))
- pen up

### define A — `aqH`
- define A
- set variable vq, value=add(num1=sensing_current(None), num2=add(num1="60", num2=sensing_current(None)))

### define B %n %s %s — `aqK`
- define B %n %s %s
- set variable vc,, value=argument_reporter_string_number(None)
- set variable vcD, value=subtract(num1=multiply(num1=$vc,, num2="11.6"), num2="239")
- set variable vcE, value=$vc,
- if condition=equals(operand1=$vc,, operand2="11")
  substack:
    - set variable vcE, value="14"
- call / %s %s %s %s %s %s %s %s
- if / else condition=equals(operand1=$vo, operand2=$vc,)
  substack:
    - call / %s %s %s %s %s %s %s %s
    - call 6 %s %n %n
  substack2:
    - call / %s %s %s %s %s %s %s %s
    - call 6 %s %n %n

### define C %n — `aqL`
- define C %n
- set variable vb,, value=data_itemoflist(ll, index=argument_reporter_string_number(None))
- if condition=greater than(operand1=$vb,, operand2="0")
  substack:
    - call n %n %b %b
    - call C %n

### define D %n — `aqQ`
- define D %n
- if condition=and(operand1=greater than(operand1=$vck, operand2="0"), operand2=or(operand1=greater than(operand1=argument_reporter_string_number(None), operand2="1"), operand2=greater than(operand1=$vp, operand2="1")))
  substack:
    - pen setPenColorToColor color=join text(string1="0x", string2="ffffff")
    - if / else condition=and(operand1=greater than(operand1=$vr, operand2="179"), operand2=less than(operand1=$vs, operand2="-179"))
      substack:
        - call / %s %s %s %s %s %s %s %s
      substack2:
        - if condition=greater than(operand1=subtract(num1=$vr, num2=$vs), operand2="0")
          substack:
            - call X %n %n %n %n
    - call C %n
    - call *
    - call / %s %s %s %s %s %s %s %s
    - set variable vb), value=divide(num1="300", num2=subtract(num1=$vch, num2=$vci))
    - pen setPenColorToColor color="#cecdce"
    - pen setPenSizeTo size="5"
    - go to x/y x="-101.5", y=subtract(num1="120", num2=multiply(num1=subtract(num1=$vch, num2="120"), num2=$vb)))
    - call / %s %s %s %s %s %s %s %s
    - if condition=greater than(operand1=$vr, operand2="125")
      substack:
        - call R
        - set variable vr, value="182"
        - if condition=greater than(operand1=$vs, operand2="125")
          substack:
            - set variable vs, value="125"
    - call I %n %n %n
- if condition=or(operand1=greater than(operand1=argument_reporter_string_number(None), operand2="0"), operand2=greater than(operand1=$vp, operand2="0"))
  substack:
    - pen setPenColorToColor color="#f9f9f9"
    - if / else condition=and(operand1=greater than(operand1=$vr, operand2="181"), operand2=less than(operand1=$vs, operand2="-181"))
      substack:
        - call / %s %s %s %s %s %s %s %s
        - if condition=equals(operand1=$vck, operand2="0")
          substack:
            - call / %s %s %s %s %s %s %s %s
      substack2:
        - if / else condition=equals(operand1=$vck, operand2="0")
          substack:
            - if condition=greater than(operand1=subtract(num1=$vr, num2=$vs), operand2="0")
              substack:
                - call X %n %n %n %n
          substack2:
            - if condition=greater than(operand1=subtract(num1=$vr, num2=$vs), operand2="0")
              substack:
                - call X %n %n %n %n
    - pen setPenSizeTo size="1"
    - call b %n
    - if condition=and(operand1=equals(operand1=$vck, operand2="0"), operand2=and(operand1=greater than(operand1=$vr, operand2="166"), operand2=less than(operand1=$vs, operand2="180")))
      substack:
        - call / %s %s %s %s %s %s %s %s
        - call 6 %s %n %n
- set variable vp, value="0"
- set variable vr, value="-182"
- set variable vs, value="182"

### define E %n — `aq]`
- define E %n
- call 2
- call W %s
- call 9
- set variable vcd, value=subtract(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="1")), num2="1")
- set variable vce, value=subtract(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="2")), num2="14")
- call 0 %n

### define x — `aqc`
- define x
- set variable vb8, value="2"
- set variable vb(, value=data_itemoflist(lf, index="10")
- repeat until condition=equals(operand1=data_itemoflist(lbF, index=$vb8), operand2="6")
  substack:
    - change variable by vb8, value="2"
- set variable vb(, value=divide(num1=$vb8, num2="2")
- set variable vb#, value=data_itemoflist(lf, index=add(num1=data_itemoflist(lbF, index=add(num1=$vb8, num2="1")), num2="11"))
- call T %n %s %n

### define y %n — `aqk`
- define y %n
- set variable vb#, value="0"
- repeat until condition=less than(operand1=data_lengthoflist(lbF), operand2="2")
  substack:
    - set variable vb), value=data_itemoflist(lbF, index="1")
    - set variable vb*, value=data_itemoflist(lf, index=$vb))
    - if condition=data_listcontainsitem(lh, item=$vb*)
      substack:
        - call b %n
        - replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="1"), item=add(num1=add(num1=data_itemoflist(lf, index=add(num1=$vb), num2="1")), num2=data_itemoflist(lf, index=add(num1=$vb), num2="3"))), num2="20")
        - stop None
    - delete item from list lbF, index="1"
    - set variable vb#, value=data_itemoflist(lbF, index="1")
    - delete item from list lbF, index="1"
- call b %n
- set variable vb), value=data_itemoflist(lbF, index="1")
- replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="1"), item=add(num1=add(num1=data_itemoflist(lf, index=add(num1=$vb), num2="1")), num2=data_itemoflist(lf, index=add(num1=$vb), num2="3"))), num2="20")

### define z %n %b — `aqy`
- define z %n %b
- call S %s %s
- set variable vb8, value="0"
- repeat times="12"
  substack:
    - replace list item lf, index=add(num1=$vb,, num2=$vb8), item=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2=$vb8))
    - change variable by vb8, value="1"
- change variable by vb,, value="6"
- if / else condition=argument_reporter_boolean(None)
  substack:
    - set variable vb8, value="3"
  substack2:
    - set variable vb8, value="4"
- repeat times=$vb8
  substack:
    - if condition=greater than(operand1=data_itemoflist(lf, index=$vb,), operand2="0")
      substack:
        - add to list lbF, item=$vb,
        - call z %n %b
        - replace list item lf, index=data_itemoflist(lbF, index="last"), item=$vb,
        - set variable vb,, value=data_itemoflist(lbF, index="last")
        - delete item from list lbF, index="last"
    - change variable by vb,, value="1"
- if / else condition=argument_reporter_boolean(None)
  substack:
    - replace list item lf, index=$vb,, item="0"
    - change variable by vb,, value="-9"
  substack2:
    - change variable by vb,, value="-10"
- set variable vl, value=$vb,

### define K %n — `ar-`
- define K %n
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - set variable vb*, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="11"))
    - if / else condition=or(operand1=equals(operand1=$vb*, operand2="16"), operand2=or(operand1=equals(operand1=$vb*, operand2="42"), operand2=equals(operand1=$vb*, operand2="156")))
      substack:
        - set variable vb*, value=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6"))
        - set variable vb*, value=data_itemoflist(lf, index=add(num1=$vb*, num2="9"))
        - set variable vb*, value=data_itemoflist(lf, index=add(num1=$vb*, num2="5"))
        - if condition=not(operand=data_listcontainsitem(lbF, item=$vb*))
          substack:
            - add to list lbF, item=$vb*
    - call K %n

### define H %n — `arD`
- define H %n
- set variable vr, value="182"
- set variable vs, value="-182"
- set variable vb!, value=argument_reporter_string_number(None)
- set variable vb%, value=data_itemoflist(lf, index=add(num1=$vb!, num2="2"))
- set variable vr, value=add(num1=$vb%, num2="12")
- repeat until condition=less than(operand1=data_itemoflist(lf, index=add(num1=$vb!, num2="9")), operand2="1")
  substack:
    - set variable vb!, value=data_itemoflist(lf, index=add(num1=$vb!, num2="9"))
- set variable vb%, value=subtract(num1=data_itemoflist(lf, index=add(num1=$vb!, num2="2")), num2=data_itemoflist(lf, index=add(num1=$vb!, num2="4")))
- set variable vs, value=subtract(num1=$vb%, num2="8")
- if condition=greater than(operand1=$vr, operand2="182")
  substack:
    - set variable vr, value="182"
- if condition=less than(operand1=$vs, operand2="-182")
  substack:
    - set variable vs, value="-182"

### define I %n %n %n — `arN`
- define I %n %n %n
- set variable vb,, value=data_itemoflist(ll, index=argument_reporter_string_number(None))
- if condition=greater than(operand1=$vb,, operand2="0")
  substack:
    - if condition=greater than(operand1=data_itemoflist(lf, index=add(num1=$vb,, num2="2")), operand2=argument_reporter_string_number(None))
      substack:
        - if condition=less than(operand1=subtract(num1=data_itemoflist(lf, index=add(num1=$vb,, num2="2")), num2=data_itemoflist(lf, index=add(num1=$vb,, num2="4"))), operand2=argument_reporter_string_number(None))
          substack:
            - call G %n %n
            - call G %n %n
    - call I %n %n %n

### define J — `arX`
- define J
- set variable vb[, value=data_itemoflist(lf, index=add(num1=$vb[, num2="6"))
- if / else condition=equals(operand1=data_itemoflist(lf, index=$vb[), operand2="bt")
  substack:
    - broadcast and wait broadcast_input=broadcast("new variable")
  substack2:
    - if condition=less than(operand1=data_itemoflist(lf, index=add(num1=$vb[, num2="1")), operand2="-199")
      substack:
        - ask and wait question="Delete this variable? (Y|N)"
        - if condition=equals(operand1=sensing_answer, operand2="Y")
          substack:
            - call F %s
            - if condition=greater than(operand1=$vcc, operand2="0")
              substack:
                - delete item from list ln, index=$vcc
                - delete item from list ln, index=$vcc
                - broadcast and wait broadcast_input=broadcast("reset last var list")
                - broadcast and wait broadcast_input=broadcast("change palette")

### define L %n — `ar``
- define L %n
- set variable vr, value="182"
- set variable vs, value="-182"
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2=$vp)
  substack:
    - set variable vp, value=argument_reporter_string_number(None)

### define F %s — `art`
- define F %s
- set variable vcc, value=subtract(num1=data_lengthoflist(ln), num2="1")
- repeat times=divide(num1=data_lengthoflist(ln), num2="2")
  substack:
    - if condition=equals(operand1=data_itemoflist(ln, index=$vcc), operand2=argument_reporter_string_number(None))
      substack:
        - stop None
    - change variable by vcc, value="-2"

### define G %n %n — `arw`
- define G %n %n
- set variable vdl, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=add(num1=$vdl, num2="8"), operand2=$vr)
  substack:
    - set variable vr, value=add(num1=$vdl, num2="8")
- if condition=less than(operand1=subtract(num1=$vdl, num2="8"), operand2=$vs)
  substack:
    - set variable vs, value=subtract(num1=$vdl, num2="8")
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2=$vp)
  substack:
    - set variable vp, value=argument_reporter_string_number(None)

### define P %n %n %n — `as%`
- define P %n %n %n
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - set variable vb%, value=add(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="2")), num2=argument_reporter_string_number(None))
    - replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="2"), item=$vb%
    - call P %n %n %n
    - call P %n %n %n
    - call P %n %n %n
    - call P %n %n %n

### define N — `asM`
- define N
- set variable vb~, value="150"
- set variable vca, value="-150"
- set variable vb8, value="1"
- repeat times=data_lengthoflist(lg)
  substack:
    - set variable vb!, value=data_itemoflist(lg, index=$vb8)
    - set variable vb%, value=data_itemoflist(lf, index=add(num1=$vb!, num2="2"))
    - if condition=greater than(operand1=$vb%, operand2=$vca)
      substack:
        - set variable vca, value=$vb%
    - repeat until condition=less than(operand1=data_itemoflist(lf, index=add(num1=$vb!, num2="9")), operand2="1")
      substack:
        - set variable vb!, value=data_itemoflist(lf, index=add(num1=$vb!, num2="9"))
    - set variable vb%, value=subtract(num1=data_itemoflist(lf, index=add(num1=$vb!, num2="2")), num2=data_itemoflist(lf, index=add(num1=$vb!, num2="4")))
    - if condition=less than(operand1=$vb%, operand2=$vb~)
      substack:
        - set variable vb~, value=$vb%
    - change variable by vb8, value="1"

### define Q %n %n %n %n %b — `as]`
- define Q %n %n %n %n %b
- set variable vdh, value=argument_reporter_string_number(None)
- set variable vdi, value=argument_reporter_string_number(None)
- set variable vdj, value=argument_reporter_string_number(None)
- set variable vdk, value=argument_reporter_string_number(None)
- if condition=argument_reporter_boolean(None)
  substack:
    - pen setPenColorToColor color=join text(string1="0x80", string2="000000")
    - call / %s %s %s %s %s %s %s %s
- pen setPenColorToColor color=data_itemoflist(lbE, index=subtract(num1=multiply(num1=$vb|, num2="3"), num2="1"))
- if / else condition=greater than(operand1=$vdj, operand2=$vdh)
  substack:
    - set variable vb_, value=$vdh
  substack2:
    - set variable vb_, value=$vdj
- repeat until condition=less than(operand1=$vb_, operand2="2")
  substack:
    - set variable vb_, value=divide(num1=$vb_, num2="2")
    - call / %s %s %s %s %s %s %s %s
- call / %s %s %s %s %s %s %s %s

### define R — `as``
- define R
- pen setPenColorToColor color="#FFFFFF"
- call X %n %n %n %n
- pen setPenColorToColor color="#855CD6"
- call X %n %n %n %n
- call / %s %s %s %s %s %s %s %s
- call B %n %s %s
- call B %n %s %s
- call B %n %s %s
- call B %n %s %s
- call B %n %s %s
- call B %n %s %s
- call B %n %s %s
- call B %n %s %s
- call B %n %s %s
- call B %n %s %s
- call B %n %s %s
- pen setPenSizeTo size="1"
- pen setPenColorToColor color="#FFFFFF"
- call 6 %s %n %n
- call 6 %s %n %n
- call 6 %s %n %n

### define M %n %n %n — `asa`
- define M %n %n %n
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - set variable vb$, value=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="1")))
    - set variable vb%, value=subtract(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="2")), num2=argument_reporter_string_number(None))
    - if / else condition=and(operand1=and(operand1=greater than(operand1=$vb$, operand2="0"), operand2=greater than(operand1=$vb%, operand2="0")), operand2=and(operand1=less than(operand1=$vb$, operand2=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="3"))), operand2=less than(operand1=$vb%, operand2=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="4")))))
      substack:
        - call M %n %n %n
        - if / else condition=greater than(operand1=$vb8, operand2="0")
          substack:
            - add to list lbF, item="6"
            - add to list lbF, item=argument_reporter_string_number(None)
          substack2:
            - call M %n %n %n
            - if / else condition=greater than(operand1=$vb8, operand2="0")
              substack:
                - add to list lbF, item="7"
                - add to list lbF, item=argument_reporter_string_number(None)
              substack2:
                - call M %n %n %n
                - if / else condition=greater than(operand1=$vb8, operand2="0")
                  substack:
                    - add to list lbF, item="8"
                    - add to list lbF, item=argument_reporter_string_number(None)
                  substack2:
                    - set variable vb8, value=argument_reporter_string_number(None)
                    - add to list lbF, item=argument_reporter_string_number(None)
      substack2:
        - if condition=and(operand1=greater than(operand1=$vb%, operand2="0"), operand2=less than(operand1=$vb%, operand2=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="4"))))
          substack:
            - call M %n %n %n
            - if / else condition=greater than(operand1=$vb8, operand2="0")
              substack:
                - add to list lbF, item="7"
                - add to list lbF, item=argument_reporter_string_number(None)
                - stop None
              substack2:
                - call M %n %n %n
                - if / else condition=greater than(operand1=$vb8, operand2="0")
                  substack:
                    - add to list lbF, item="8"
                    - add to list lbF, item=argument_reporter_string_number(None)
                    - stop None
        - call M %n %n %n
        - if / else condition=greater than(operand1=$vb8, operand2="0")
          substack:
            - add to list lbF, item="9"
            - add to list lbF, item=argument_reporter_string_number(None)

### define S %s %s — `as|`
- define S %s %s
- set variable vc!, value=argument_reporter_string_number(None)
- if / else condition=greater than(operand1=$vm, operand2="0")
  substack:
    - set variable vb,, value=$vm
    - set variable vm, value=data_itemoflist(lf, index=add(num1=$vm, num2="9"))
    - replace list item lf, index=add(num1=$vb,, num2="1"), item=""
    - replace list item lf, index=add(num1=$vb,, num2="2"), item=""
    - replace list item lf, index=add(num1=$vb,, num2="3"), item=""
    - replace list item lf, index=add(num1=$vb,, num2="4"), item=""
    - replace list item lf, index=add(num1=$vb,, num2="5"), item=argument_reporter_string_number(None)
    - replace list item lf, index=add(num1=$vb,, num2="6"), item="0"
    - replace list item lf, index=add(num1=$vb,, num2="7"), item="0"
    - replace list item lf, index=add(num1=$vb,, num2="8"), item="0"
    - replace list item lf, index=add(num1=$vb,, num2="9"), item="0"
    - replace list item lf, index=add(num1=$vb,, num2="11"), item=""
  substack2:
    - add to list lf, item=""
    - set variable vb,, value=data_lengthoflist(lf)
    - add to list lf, item=""
    - add to list lf, item=""
    - add to list lf, item=""
    - add to list lf, item=""
    - add to list lf, item=argument_reporter_string_number(None)
    - add to list lf, item="0"
    - add to list lf, item="0"
    - add to list lf, item="0"
    - add to list lf, item="0"
    - add to list lf, item=""
    - add to list lf, item=""
- if / else condition=equals(operand1=round(num=$vc!), operand2=$vc!)
  substack:
    - replace list item lf, index=$vb,, item=data_itemoflist(lk, index=add(num1=$vc!, num2=multiply(num1=$vn, num2="2")))
    - replace list item lf, index=add(num1=$vb,, num2="10"), item=data_itemoflist(lk, index=add(num1=$vc!, num2=multiply(num1=$vn, num2="3")))
    - replace list item lf, index=add(num1=$vb,, num2="11"), item=$vc!
  substack2:
    - replace list item lf, index=$vb,, item=$vc!
    - replace list item lf, index=add(num1=$vb,, num2="10"), item=""
    - replace list item lf, index=add(num1=$vb,, num2="11"), item=""

### define U — `atO`
- define U
- set variable vb,, value=data_itemoflist(lbI, index="last")
- delete item from list lbI, index="last"

### define V %n — `atP`
- define V %n
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - call V %n
    - call V %n
    - call V %n
    - call V %n
    - replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="9"), item=$vm
    - set variable vm, value=argument_reporter_string_number(None)

### define T %n %s %n — `att`
- define T %n %s %n
- set variable vc_, value=argument_reporter_string_number(None)
- set variable vc`, value=argument_reporter_string_number(None)
- if condition=less than(operand1=$vc_, operand2="1")
  substack:
    - add to list lbI, item=$vb,
- set variable vb], value="1"
- set variable vb^, value=""
- set variable vb_, value="0"
- set variable vb`, value="0"
- set variable vb{, value=add(num1=argument_reporter_string_number(None), num2="6")
- set variable vb9, value="1"
- repeat times=text length(string=$vc`)
  substack:
    - set variable vb|, value=letter of text(letter=$vb], string=$vc`)
    - if / else condition=or(operand1=or(operand1=equals(operand1=$vb|, operand2=call custom block(aa=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6")), ab=not, ac=add(num1=argument_reporter_string_number(None), num2="4"), ad=subtract(num1=argument_reporter_string_number(None), num2="1"))), operand2=equals(operand1=$vb|, operand2="[")), operand2=and(operand1=equals(operand1=$vb|, operand2="<"), operand2=not(operand=equals(operand1=letter of text(letter=add(num1=$vb], num2="1"), string=$vc`), operand2=" "))))
      substack:
        - set variable vb_, value=$vb|
        - if condition=greater than(operand1=$vb^, operand2="")
          substack:
            - if condition=less than(operand1=$vc_, operand2="1")
              substack:
                - call S %s %s
                - replace list item lf, index=$vb{, item=$vb,
                - set variable vb{, value=add(num1=$vb,, num2="9")
            - set variable vb^, value=""
            - set variable vb`, value="0"
            - change variable by vb9, value="1"
      substack2:
        - if / else condition=or(operand1=or(operand1=equals(operand1=$vb|, operand2=call custom block(aa=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6")), ab=not, ac=add(num1=argument_reporter_string_number(None), num2="4"), ad=subtract(num1=argument_reporter_string_number(None), num2="1"))), operand2=equals(operand1=$vb|, operand2="]")), operand2=or(operand1=and(operand1=greater than(operand1=$vb_, operand2=""), operand2=equals(operand1=$vb|, operand2=">")), operand2=equals(operand1=$vb|, operand2=".")))
          substack:
            - if / else condition=or(operand1=less than(operand1=$vc_, operand2="1"), operand2=equals(operand1=$vc_, operand2=$vb9))
              substack:
                - if / else condition=equals(operand1=$vb_, operand2=".")
                  substack:
                    - replace list item lf, index=add(num1=$vb{, num2="1"), item=$vb^
                    - set variable vb_, value=""
                  substack2:
                    - if / else condition=equals(operand1=$vb_, operand2=call custom block(aa=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6")), ab=not, ac=add(num1=argument_reporter_string_number(None), num2="4"), ad=subtract(num1=argument_reporter_string_number(None), num2="1")))
                      substack:
                        - call S %s %s
                      substack2:
                        - if / else condition=equals(operand1=$vb_, operand2="[")
                          substack:
                            - call S %s %s
                          substack2:
                            - call S %s %s
                    - if condition=less than(operand1=$vc_, operand2="1")
                      substack:
                        - replace list item lf, index=$vb{, item=$vb,
                    - set variable vb{, value=add(num1=$vb,, num2="9")
                    - if / else condition=equals(operand1=$vb|, operand2=".")
                      substack:
                        - set variable vb_, value="."
                      substack2:
                        - set variable vb_, value=""
              substack2:
                - set variable vb_, value=""
            - set variable vb^, value=""
            - set variable vb`, value="0"
            - if / else condition=equals(operand1=$vb|, operand2=".")
              substack2:
                - change variable by vb9, value="1"
          substack2:
            - if / else condition=equals(operand1=$vb|, operand2=" ")
              substack:
                - if condition=greater than(operand1=$vb^, operand2="")
                  substack:
                    - set variable vb`, value="1"
              substack2:
                - if / else condition=greater than(operand1=$vb`, operand2="0")
                  substack:
                    - set variable vb^, value=join text(string1=$vb^, string2=join text(string1=" ", string2=$vb|))
                    - set variable vb`, value="0"
                  substack2:
                    - set variable vb^, value=join text(string1=$vb^, string2=$vb|)
    - change variable by vb], value="1"
- if condition=and(operand1=greater than(operand1=$vb^, operand2=""), operand2=less than(operand1=$vc_, operand2="1"))
  substack:
    - call S %s %s
    - replace list item lf, index=$vb{, item=$vb,
- if condition=less than(operand1=$vc_, operand2="1")
  substack:
    - call U

### define 1 — `au#`
- define 1
- delete item from list lbF, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
- add to list lbF, item=">> Click here to paste in save code <<"
- add to list lbF, item=""
- set variable vb|, value="1"
- repeat until condition=greater than(operand1=$vb|, operand2=data_lengthoflist(lbH))
  substack:
    - add to list lbF, item=data_itemoflist(lbH, index=$vb|)
    - change variable by vb|, value="2"
- set variable vcd, value="-146"
- set variable vce, value="160"
- set variable vb|, value="13"
- call 0 %n
- if condition=equals(operand1=$vb;, operand2="1")
  substack:
    - broadcast and wait broadcast_input=broadcast("load json")
    - stop None
- set variable vb;, value=subtract(num1=multiply(num1=$vb;, num2="2"), num2="5")
- if condition=greater than(operand1=$vb;, operand2="0")
  substack:
    - if condition=less than(operand1=$vb;, operand2=data_lengthoflist(lbH))
      substack:
        - set variable vb;, value=data_itemoflist(lbH, index=add(num1=$vb;, num2="1"))
        - broadcast and wait broadcast_input=broadcast("load example json")

### define 2 — `au@`
- define 2
- set variable vb!, value="1"
- set variable vb#, value="0"
- repeat until condition=greater than(operand1=$vb!, operand2=data_lengthoflist(lbF))
  substack:
    - set variable vb*, value=data_itemoflist(lf, index=data_itemoflist(lbF, index=$vb!))
    - if condition=not(operand=equals(operand1=$vb#, operand2="9"))
      substack:
        - if condition=or(operand1=data_listcontainsitem(lh, item=$vb*), operand2=data_listcontainsitem(li, item=$vb*))
          substack:
            - set variable vb|, value=data_itemoflist(lf, index=add(num1=data_itemoflist(lbF, index=$vb!), num2="10"))
            - stop None
    - change variable by vb!, value="1"
    - set variable vb#, value=data_itemoflist(lbF, index=$vb!)
    - change variable by vb!, value="1"

### define Z — `auB`
- define Z
- set variable vb[, value=data_itemoflist(lf, index=add(num1=$vb[, num2="6"))
- if / else condition=equals(operand1=data_itemoflist(lf, index=$vb[), operand2="bt")
  substack:
    - broadcast and wait broadcast_input=broadcast("new list")
  substack2:
    - if condition=less than(operand1=data_itemoflist(lf, index=add(num1=$vb[, num2="1")), operand2="-199")
      substack:
        - ask and wait question="Delete this list? (Y|N)"
        - if condition=equals(operand1=sensing_answer, operand2="Y")
          substack:
            - set variable vb^, value=data_itemoflist(lf, index=add(num1=$vb[, num2="5"))
            - broadcast and wait broadcast_input=broadcast("delete list")

### define 0 %n — `auJ`
- define 0 %n
- set variable vcp, value="1"
- set variable vb!, value="1"
- set variable vb}, value="0"
- repeat times=data_lengthoflist(lbF)
  substack:
    - call 7 %s
    - if condition=greater than(operand1=$vb+, operand2=$vb})
      substack:
        - set variable vb}, value=$vb+
    - change variable by vb!, value="1"
- set variable vb}, value=multiply(num1=math function(None, num=divide(num1=add(num1=$vb}, num2="12"), num2="2")), num2="2")
- set variable vb%, value=add(num1=multiply(num1=data_lengthoflist(lbF), num2="11"), num2="8")
- set variable vcg, value="0"
- if condition=greater than(operand1=$vb%, operand2="358")
  substack:
    - set variable vcg, value=math function(None, num=divide(num1=subtract(num1=$vb%, num2="350"), num2="11"))
    - set variable vb%, value="358"
- set variable vcf, value="0"
- if condition=less than(operand1=subtract(num1=$vce, num2=$vb%), operand2="-179")
  substack:
    - change variable by vcd, value=argument_reporter_string_number(None)
    - set variable vce, value=subtract(num1=$vb%, num2="179")
- call 3 %n %b
- repeat until condition=not(operand=mouse down?)
  substack:
    - call 3 %n %b
- repeat until condition=mouse down?
  substack:
    - call 3 %n %b
- set variable vcp, value="0"

### define X %n %n %n %n — `auk`
- define X %n %n %n %n
- set variable vdm, value=argument_reporter_string_number(None)
- set variable vdn, value=argument_reporter_string_number(None)
- if / else condition=greater than(operand1=$vdm, operand2=$vdn)
  substack:
    - set variable vb_, value=$vdn
  substack2:
    - set variable vb_, value=$vdm
- repeat until condition=less than(operand1=$vb_, operand2="2")
  substack:
    - set variable vb_, value=divide(num1=$vb_, num2="2")
    - call / %s %s %s %s %s %s %s %s

### define Y — `aul`
- define Y
- if / else condition=less than(operand1=mouse x, operand2="-203")
  substack:
    - ask and wait question="Start a New Project? (Y/N)"
    - if condition=equals(operand1=letter of text(letter="1", string=sensing_answer), operand2="Y")
      substack:
        - set variable vm, value="0"
        - delete item from list lf, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
        - delete item from list lg, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
        - call #
        - delete item from list ll, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
        - delete item from list ln, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
        - delete item from list lm, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
        - add to list lm, item="2"
        - set variable vcj, value=""
        - broadcast and wait broadcast_input=broadcast("reset last var list")
        - broadcast and wait broadcast_input=broadcast("change palette")
  substack2:
    - if / else condition=less than(operand1=mouse x, operand2="-155")
      substack:
        - broadcast and wait broadcast_input=broadcast("save json")
      substack2:
        - call 1

### define 3 %n %b — `au~`
- define 3 %n %b
- set variable vb%, value=add(num1=multiply(num1=data_lengthoflist(lbF), num2="11"), num2="8")
- if condition=greater than(operand1=$vb%, operand2="358")
  substack:
    - set variable vb%, value="358"
- set variable vb!, value=subtract(num1=mouse x, num2=$vcd)
- if / else condition=or(operand1=less than(operand1=$vb!, operand2="0"), operand2=greater than(operand1=$vb!, operand2=$vb}))
  substack:
    - set variable vb;, value="0"
  substack2:
    - set variable vb!, value=subtract(num1=subtract(num1=$vce, num2="4"), num2=mouse y)
    - if / else condition=or(operand1=less than(operand1=$vb!, operand2="0"), operand2=greater than(operand1=$vb!, operand2=subtract(num1=$vb%, num2="8")))
      substack:
        - set variable vb;, value="0"
      substack2:
        - if / else condition=less than(operand1=$vb!, operand2="15")
          substack:
            - if condition=greater than(operand1=$vcf, operand2="0")
              substack:
                - change variable by vcf, value="-1"
          substack2:
            - if / else condition=greater than(operand1=$vb!, operand2=subtract(num1=$vb%, num2="23"))
              substack:
                - if condition=less than(operand1=$vcf, operand2=$vcg)
                  substack:
                    - change variable by vcf, value="1"
        - set variable vb;, value=add(num1=add(num1=math function(None, num=divide(num1=$vb!, num2="11")), num2="1"), num2=$vcf)
- call Q %n %n %n %n %b
- set variable vb), value=add(num1=$vcf, num2="1")
- set variable vb%, value=subtract(num1=$vce, num2="13")
- set variable vb`, value=""
- repeat times=data_lengthoflist(lbF)
  substack:
    - if / else condition=equals(operand1=$vb;, operand2=$vb))
      substack:
        - call / %s %s %s %s %s %s %s %s
        - set variable vb`, value=data_itemoflist(lbF, index=$vb))
      substack2:
        - pen setPenColorToColor color="#ffffff"
        - pen setPenSizeTo size="1"
    - if condition=greater than(operand1=$vb%, operand2="-180")
      substack:
        - call 6 %s %n %n
    - change variable by vb%, value="-11"
    - change variable by vb), value="1"

### define 7 %s — `avW`
- define 7 %s
- set variable vb8, value="1"
- set variable vb+, value="0"
- repeat times=text length(string=argument_reporter_string_number(None))
  substack:
    - switch costume costume=letter of text(letter=$vb8, string=argument_reporter_string_number(None))
    - set variable vb9, value=data_itemoflist(lo, index=looks_costumenumbername(None))
    - switch costume costume=looks_costume(None)
    - if / else condition=equals(operand1=$vb9, operand2="0")
      substack:
        - change variable by vb+, value="4"
      substack2:
        - change variable by vb+, value=add(num1=letter of text(letter="1", string=$vb9), num2="1")
    - change variable by vb8, value="1"

### define 4 — `avo`
- define 4
- delete item from list lbF, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
- set variable vb!, value="1"
- repeat times=data_lengthoflist(lg)
  substack:
    - call K %n
    - change variable by vb!, value="1"
- if / else condition=greater than(operand1=data_lengthoflist(lbF), operand2="0")
  substack:
    - set variable vcj, value=data_itemoflist(lbF, index="last")
  substack2:
    - set variable vcj, value="message1"

### define 8 — `ax?`
- define 8
- if condition=equals(operand1=$vbn, operand2=$vbo)
  substack:
    - stop None
- set variable vcu, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lg), num2="1"), num2="1")
  substack:
    - add to list lX, item=data_itemoflist(lg, index=$vcu)
    - add to list lY, item=$vbn
    - change variable by vcu, value="1"
- delete all of list lg
- set variable vcu, value="1"
- repeat until condition=not(operand=not(operand=greater than(operand1=$vcu, operand2=data_lengthoflist(lY))))
  substack:
    - if / else condition=equals(operand1=data_itemoflist(lY, index=$vcu), operand2=$vbo)
      substack:
        - add to list lg, item=data_itemoflist(lX, index=$vcu)
        - delete item from list lX, index=$vcu
        - delete item from list lY, index=$vcu
      substack2:
        - change variable by vcu, value="1"
- set variable vbn, value=$vbo

### define ! — `ay,`
- define !
- set variable vcx, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lA), num2="1"), num2="1")
  substack:
    - if condition=and(operand1=greater than(operand1=data_itemoflist(lz, index=$vcx), operand2="0"), operand2=not(operand=equals(operand1=data_itemoflist(lz, index=$vcx), operand2=$vbo)))
      substack:
        - add to list lbF, item=data_itemoflist(lA, index=$vcx)
    - change variable by vcx, value="1"

### define # — `ay@`
- define #
- delete all of list lX
- delete all of list lY

### define 9 — `ayg`
- define 9
- if condition=greater than(operand1=data_lengthoflist(lbF), operand2="0")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbF, index=data_lengthoflist(lbF)), operand2="new message...")
      substack:
        - call (
        - stop None
- set variable vcv, value=data_itemoflist(lbF, index="1")
- if condition=not(operand=equals(operand1=data_lengthoflist(lbF), operand2="1"))
  substack:
    - stop None
- if condition=equals(operand1=$vcv, operand2="co")
  substack:
    - delete all of list lbF
    - set variable vcw, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lbK), num2="1"), num2="1")
      substack:
        - add to list lbF, item=data_itemoflist(lbK, index=$vcw)
        - change variable by vcw, value="1"
    - stop None
- if condition=equals(operand1=$vcv, operand2="ca")
  substack:
    - delete all of list lbF
    - add to list lbF, item="3D"
    - add to list lbF, item="2D"
    - add to list lbF, item="both"
    - stop None
- if condition=equals(operand1=$vcv, operand2="dm")
  substack:
    - delete all of list lbF
    - add to list lbF, item="draggable"
    - add to list lbF, item="not draggable"
    - stop None
- if / else condition=equals(operand1=$vcv, operand2="cs")
  substack:
    - delete all of list lbF
    - set variable vcw, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lbj), num2="1"), num2="1")
      substack:
        - if condition=equals(operand1=data_itemoflist(lbj, index=$vcw), operand2=$vbo)
          substack:
            - add to list lbF, item=data_itemoflist(lbk, index=$vcw)
        - change variable by vcw, value="1"
  substack2:
    - if / else condition=equals(operand1=$vcv, operand2=if / else(condition=equals(operand1=$vb;, operand2="1")))
      substack:
        - delete all of list lbF
        - set variable vcw, value="1"
        - repeat times=subtract(num1=add(num1=data_lengthoflist(lbj), num2="1"), num2="1")
          substack:
            - if condition=equals(operand1=data_itemoflist(lbj, index=$vcw), operand2="0")
              substack:
                - add to list lbF, item=data_itemoflist(lbk, index=$vcw)
            - change variable by vcw, value="1"
        - add to list lbF, item="next backdrop"
      substack2:
        - if / else condition=equals(operand1=$vcv, operand2="sp")
          substack:
            - delete all of list lbF
            - add to list lbF, item="mouse-pointer"
            - add to list lbF, item="edge"
            - call !
          substack2:
            - if / else condition=equals(operand1=$vcv, operand2="sa")
              substack:
                - delete all of list lbF
                - add to list lbF, item="Stage"
                - call !
              substack2:
                - if / else condition=equals(operand1=$vcv, operand2="si")
                  substack:
                    - delete all of list lbF
                    - add to list lbF, item="x position"
                    - add to list lbF, item="y position"
                    - add to list lbF, item="direction"
                    - add to list lbF, item="costume #"
                    - add to list lbF, item="costume name"
                    - add to list lbF, item="size"
                    - add to list lbF, item="backdrop #"
                    - add to list lbF, item="backdrop name"
                  substack2:
                    - if / else condition=equals(operand1=$vcv, operand2="ef")
                      substack:
                        - delete all of list lbF
                        - add to list lbF, item="color"
                        - add to list lbF, item="fisheye"
                        - add to list lbF, item="whirl"
                        - add to list lbF, item="pixelate"
                        - add to list lbF, item="mosaic"
                        - add to list lbF, item="brightness"
                        - add to list lbF, item="ghost"
                      substack2:
                        - if / else condition=equals(operand1=$vcv, operand2="mouse-pointer")
                          substack:
                            - add to list lbF, item="random position"
                            - call !
                          substack2:
                            - if condition=or(operand1=equals(operand1=$vcv, operand2="myself"), operand2=equals(operand1=$vcv, operand2="cl"))
                              substack:
                                - delete all of list lbF
                                - add to list lbF, item="myself"
                                - call !

### define ( — `azB`
- define (
- delete item from list lbF, index=data_lengthoflist(lbF)
- set variable vcB, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lg), num2="1"), num2="1")
  substack:
    - call ) %s
    - change variable by vcB, value="1"
- set variable vcB, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lX), num2="1"), num2="1")
  substack:
    - call ) %s
    - change variable by vcB, value="1"
- add to list lbF, item="new message..."

### define ) %s — `azI`
- define ) %s
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - if condition=or(operand1=or(operand1=equals(operand1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="11")), operand2="16"), operand2=equals(operand1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="11")), operand2="42")), operand2=equals(operand1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="11")), operand2="156"))
      substack:
        - set variable vcC, value=data_itemoflist(lf, index=add(num1=data_itemoflist(lf, index=add(num1=data_itemoflist(lf, index=add(num1=argument_reporter_string_number(None), num2="6")), num2="9")), num2="5"))
        - if condition=and(operand1=not(operand=data_listcontainsitem(lbF, item=$vcC)), operand2=not(operand=equals(operand1=$vcC, operand2="")))
          substack:
            - add to list lbF, item=$vcC
    - call ) %s
    - call ) %s
    - call ) %s
    - call ) %s

### define * — `az]`
- define *
- if condition=not(operand=equals(operand1=$vo, operand2="5"))
  substack:
    - stop None
- set variable vcF, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ll), num2="1"), num2="1")
  substack:
    - set variable vcG, value=data_itemoflist(ll, index=$vcF)
    - if condition=and(operand1=equals(operand1=data_itemoflist(lf, index=add(num1=$vcG, num2="11")), operand2="99"), operand2=not(operand=equals(operand1=data_itemoflist(lf, index=data_itemoflist(lf, index=add(num1=$vcG, num2="6"))), operand2="bt")))
      substack:
        - set variable vcH, value=subtract(num1=data_itemoflist(lf, index=add(num1=$vcG, num2="2")), num2=divide(num1=data_itemoflist(lf, index=add(num1=$vcG, num2="4")), num2="2"))
        - if condition=and(operand1=less than(operand1=$vcH, operand2="118"), operand2=greater than(operand1=$vcH, operand2="-178"))
          substack:
            - call / %s %s %s %s %s %s %s %s
            - if / else condition=data_listcontainsitem(l:, item=data_itemoflist(lf, index=add(num1=data_itemoflist(lf, index=add(num1=$vcG, num2="6")), num2="5")))
              substack:
                - call / %s %s %s %s %s %s %s %s
              substack2:
                - call / %s %s %s %s %s %s %s %s
    - change variable by vcF, value="1"

### define $ %s — `azb`
- define $ %s
- delete all of list lbJ
- if condition=equals(operand1=argument_reporter_string_number(None), operand2=$vbn)
  substack:
    - set variable vcy, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lg), num2="1"), num2="1")
      substack:
        - add to list lbJ, item=data_itemoflist(lg, index=$vcy)
        - change variable by vcy, value="1"
- set variable vcy, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lX), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lY, index=$vcy), operand2=argument_reporter_string_number(None))
      substack:
        - add to list lbJ, item=data_itemoflist(lX, index=$vcy)
    - change variable by vcy, value="1"

### when I receive ml — `b/z`
- when I receive ml
- set variable vcb, value="3"
- call u %n %n
- set variable vb!, value=data_itemoflist(ll, index="last")
- set variable vci, value=subtract(num1=subtract(num1=data_itemoflist(lf, index=add(num1=$vb!, num2="2")), num2=data_itemoflist(lf, index=add(num1=$vb!, num2="4"))), num2="32")
- call L %n

### when I receive mm — `b:;`
- when I receive mm
- hide list lbF
- delete item from list lbF, index=equals(operand1=$vb., operand2=subtract(num1=argument_reporter_string_number(None), num2=data_itemoflist(lbF, index="last")))
- set variable vb[, value="0"
- set variable vl, value="0"
- hide
- set variable vr, value="182"
- set variable vs, value="-182"
- set variable vch, value="120"
- repeat until condition=greater than(operand1=$vck, operand2="0")
  substack:
    - set variable vp, value="0"
    - call 5 %n %n
- set variable vp, value="2"
- forever
  substack:
    - call A
    - call D %n
    - if / else condition=greater than(operand1=$vb[, operand2="0")
      substack:
        - repeat until condition=or(operand1=not(operand=mouse down?), operand2=greater than(operand1=$vl, operand2="0"))
          substack:
            - call A
            - if condition=or(operand1=greater than(operand1=math function(None, num=subtract(num1=mouse x, num2=$vb?)), operand2="2"), operand2=greater than(operand1=math function(None, num=subtract(num1=mouse y, num2=$vb@)), operand2="2"))
              substack:
                - call t
                - set variable vb[, value=data_itemoflist(lbF, index="1")
                - if / else condition=less than(operand1=data_itemoflist(lf, index=add(num1=$vb[, num2="10")), operand2="12")
                  substack:
                    - set variable vb/, value=subtract(num1=data_itemoflist(lf, index=add(num1=$vb[, num2="1")), num2=$vb?)
                    - set variable vb:, value=subtract(num1=data_itemoflist(lf, index=add(num1=$vb[, num2="2")), num2=$vb@)
                    - if / else condition=or(operand1=less than(operand1=data_itemoflist(lf, index=add(num1=$vb[, num2="1")), operand2=subtract(num1=$vck, num2="300")), operand2=key pressed?(key_option=sensing_keyoptions(None)))
                      substack:
                        - set variable vb|, value=data_itemoflist(lf, index=$vb[)
                        - call z %n %b
                      substack2:
                        - call r %n %n %n
                  substack2:
                    - set variable vl, value="0"
                - set variable vb[, value="0"
            - wait duration="0"
      substack2:
        - if condition=greater than(operand1=$vcl, operand2="")
          substack:
            - repeat until condition=not(operand=mouse down?)
              substack:
                - call A
                - if / else condition=equals(operand1=$vcl, operand2="code")
                  substack:
                    - call 5 %n %n
                    - if condition=greater than(operand1=math function(None, num=subtract(num1=mouse x, num2=$vb?)), operand2="1")
                      substack:
                        - set variable vp, value="0"
                        - call 5 %n %n
                        - set variable vb?, value=mouse x
                    - call D %n
                  substack2:
                    - if condition=equals(operand1=$vcl, operand2="palette")
                      substack:
                        - set variable vp, value="0"
                        - call O %n
                        - call D %n
                        - set variable vp, value="2"
                - set variable vb@, value=mouse y
    - if / else condition=greater than(operand1=$vb[, operand2="0")
      substack:
        - set variable vb|, value=data_itemoflist(lf, index=$vb[)
        - set variable vb_, value=data_itemoflist(lf, index=add(num1=data_itemoflist(lbF, index="3"), num2="11"))
        - if / else condition=or(operand1=equals(operand1=$vb|, operand2="t"), operand2=equals(operand1=$vb|, operand2="n"))
          substack:
            - set variable vb(, value=data_itemoflist(lf, index=add(num1=$vb[, num2="10"))
            - if condition=equals(operand1=letter of text(letter="1", string=$vb(), operand2="?")
              substack:
                - if condition=less than(operand1=mouse x, operand2=subtract(num1=add(num1=data_itemoflist(lf, index=add(num1=$vb[, num2="1")), num2=data_itemoflist(lf, index=add(num1=$vb[, num2="3"))), num2="11"))
                  substack:
                    - set variable vb(, value=""
            - if / else condition=equals(operand1=$vb(, operand2="")
              substack:
                - ask and wait question=join text(string1="Replace '", string2=join text(string1=data_itemoflist(lf, index=add(num1=$vb[, num2="5")), string2="' with?"))
                - set variable vb`, value=sensing_answer
                - if condition=not(operand=equals(operand1=data_itemoflist(lf, index=add(num1=$vb[, num2="5")), operand2=$vb`))
                  substack:
                    - if / else condition=greater than(operand1=$vb`, operand2="")
                      substack:
                        - replace list item lf, index=add(num1=$vb[, num2="5"), item=$vb`
                        - broadcast and wait broadcast_input=broadcast("palette changed")
                        - set variable vp, value="2"
                      substack2:
                        - ask and wait question="Did you want to set this to an empty string? (Y)"
                        - if condition=equals(operand1=sensing_answer, operand2="Y")
                          substack:
                            - replace list item lf, index=add(num1=$vb[, num2="5"), item=""
                            - broadcast and wait broadcast_input=broadcast("palette changed")
                            - set variable vp, value="2"
              substack2:
                - call E %n
                - if condition=equals(operand1=$vb`, operand2="new message...")
                  substack:
                    - ask and wait question="New broadcast message:"
                    - set variable vb`, value=sensing_answer
                - if / else condition=greater than(operand1=$vb`, operand2="")
                  substack:
                    - replace list item lf, index=add(num1=$vb[, num2="5"), item=$vb`
                    - set variable vcj, value=$vb`
                    - broadcast and wait broadcast_input=broadcast("reset last var list")
                    - broadcast and wait broadcast_input=broadcast("change palette")
                  substack2:
                    - broadcast and wait broadcast_input=broadcast("palette changed")
                - call D %n
                - wait until condition=not(operand=mouse down?)
          substack2:
            - call t
            - set variable vb[, value=data_itemoflist(lbF, index="1")
            - set variable vb|, value=data_itemoflist(lf, index=add(num1=$vb[, num2="11"))
            - call ,
            - if / else condition=equals(operand1=$vb|, operand2="197")
              substack:
                - broadcast and wait broadcast_input=broadcast("@make block")
                - set variable vp, value="2"
              substack2:
                - if / else condition=equals(operand1=$vb|, operand2="99")
                  substack:
                    - call J
                  substack2:
                    - if / else condition=equals(operand1=$vb|, operand2="33")
                      substack:
                        - call Z
                      substack2:
                        - if condition=equals(operand1=$vb|, operand2="155")
                          substack:
                            - broadcast and wait broadcast_input=broadcast("execute")
                            - set variable vp, value="2"
      substack2:
        - call L %n
        - repeat until condition=not(operand=mouse down?)
          substack:
            - call A
            - set variable vb?, value=mouse x
            - set variable vb@, value=mouse y
            - if condition=greater than(operand1=$vl, operand2="0")
              substack:
                - if / else condition=less than(operand1=add(num1=mouse x, num2=$vb/), operand2="-95")
                  substack:
                    - call D %n
                    - set variable vp, value="2"
                  substack2:
                    - call D %n
                - call h %n %b %n %n
                - call H %n
                - set variable vb|, value=data_itemoflist(lf, index=$vl)
                - if / else condition=data_listcontainsitem(lh, item=$vb|)
                  substack:
                    - call p %n %n
                  substack2:
                    - set variable vb%, value=subtract(num1=add(num1=mouse y, num2=$vb:), num2=divide(num1=data_itemoflist(lf, index=add(num1=$vl, num2="4")), num2="2"))
                    - call q %n %n %b
                - call n %n %b %b
    - if condition=greater than(operand1=$vl, operand2="0")
      substack:
        - call v
    - call L %n
    - call D %n
    - repeat until condition=mouse down?
      substack:
        - call A
        - if / else condition=greater than(operand1=$vp, operand2="0")
          substack:
            - call D %n
          substack2:
            - wait duration="0"
    - set variable vb?, value=mouse x
    - set variable vb@, value=mouse y
    - if / else condition=and(operand1=less than(operand1=math function(None, num=mouse x), operand2="240"), operand2=less than(operand1=math function(None, num=mouse y), operand2="180"))
      substack:
        - if / else condition=and(operand1=greater than(operand1=$vck, operand2="0"), operand2=and(operand1=less than(operand1=mouse x, operand2="-100"), operand2=greater than(operand1=mouse y, operand2="130")))
          substack:
            - if / else condition=greater than(operand1=mouse y, operand2="160")
              substack:
                - call Y
              substack2:
                - set variable vo, value=round(num=divide(num1=add(num1=mouse x, num2="239"), num2="11.6"))
                - if condition=greater than(operand1=$vo, operand2="11")
                  substack:
                    - set variable vo, value="11"
                - set variable vch, value="120"
                - if condition=less than(operand1=$vo, operand2="1")
                  substack:
                    - set variable vo, value="1"
                - call 4
                - broadcast and wait broadcast_input=broadcast("change palette")
            - set variable vb[, value="0"
            - set variable vl, value="0"
            - set variable vcl, value=""
          substack2:
            - call +
            - set variable vc4, value=$vcQ
            - if / else condition=equals(operand1=$vc4, operand2="1")
              substack:
                - set variable vb8, value="0"
              substack2:
                - call s %n %n %b
            - set variable vb[, value=$vb8
            - if / else condition=greater than(operand1=$vb[, operand2="0")
              substack:
                - set variable vcl, value=""
              substack2:
                - if / else condition=and(operand1=greater than(operand1=$vck, operand2="0"), operand2=less than(operand1=mouse x, operand2="-112"))
                  substack:
                    - set variable vcl, value="palette"
                  substack2:
                    - set variable vcl, value="code"
      substack2:
        - set variable vcl, value=""
        - set variable vb[, value="0"
        - set variable vl, value="0"

### when key pressed None — `b==`
- when key pressed None
- if condition=equals(operand1=$vcp, operand2="0")
  substack:
    - if condition=equals(operand1=$vbh, operand2="code")
      substack:
        - if / else condition=greater than(operand1=mouse x, operand2="-100")
          substack:
            - call 5 %n %n
          substack2:
            - call O %n

### when key pressed None — `b=]`
- when key pressed None
- if condition=equals(operand1=$vcp, operand2="0")
  substack:
    - if condition=equals(operand1=$vbh, operand2="code")
      substack:
        - if / else condition=greater than(operand1=mouse x, operand2="-100")
          substack:
            - call 5 %n %n
          substack2:
            - call O %n

### when I receive ms — `b@^`
- when I receive ms
- stop None

### when I receive mn — `b]g`
- when I receive mn
- if condition=equals(operand1=$vcj, operand2="")
  substack:
    - call 4

### when key pressed None — `b]j`
- when key pressed None
- if condition=equals(operand1=$vbh, operand2="code")
  substack:
    - call 5 %n %n

### when key pressed None — `b]l`
- when key pressed None
- if condition=equals(operand1=$vbh, operand2="code")
  substack:
    - call 5 %n %n

### when key pressed None — `b`B`
- when key pressed None
- if condition=equals(operand1=$vcp, operand2="1")
  substack:
    - set variable vcR, value=add(num1=$vcf, num2="2")
    - set variable vcS, value=$vcg
    - if condition=less than(operand1=$vcR, operand2=$vcS)
      substack:
        - set variable vcS, value=$vcR
    - set variable vcf, value=$vcS

### when I receive m* — `b`T`
- when I receive m*
- call 8
- if / else condition=or(operand1=equals(operand1=$vbi, operand2="0"), operand2=equals(operand1=$vbt, operand2="1"))
  substack:
    - set variable vbi, value="1"
    - set variable vbt, value="0"
    - set variable vq, value="-999"
    - broadcast broadcast_input=broadcast("flag code")
  substack2:
    - broadcast and wait broadcast_input=broadcast("change palette")
    - broadcast broadcast_input=broadcast("resume code")

### when I receive mX — `b`s`
- when I receive mX
- stop None
- hide

### when key pressed None — `b`u`
- when key pressed None
- if condition=and(operand1=equals(operand1=$vcp, operand2="1"), operand2=greater than(operand1=$vcf, operand2="0"))
  substack:
    - set variable vcR, value=subtract(num1=$vcf, num2="2")
    - set variable vcS, value="0"
    - if condition=greater than(operand1=$vcR, operand2=$vcS)
      substack:
        - set variable vcS, value=$vcR
    - set variable vcf, value=$vcS

### when I receive m, — `b{H`
- when I receive m,
- call $ %s
- set variable vcz, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbJ), num2="1"), num2="1")
  substack:
    - call z %n %b
    - add to list lX, item=$vl
    - add to list lY, item=$vbr
    - change variable by vcz, value="1"

### when I receive m- — `b{M`
- when I receive m-
- if condition=equals(operand1=$vbs, operand2=$vbn)
  substack:
    - set variable vcA, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lg), num2="1"), num2="1")
      substack:
        - call V %n
        - change variable by vcA, value="1"
    - delete all of list lg
- set variable vcA, value="1"
- repeat until condition=not(operand=not(operand=greater than(operand1=$vcA, operand2=data_lengthoflist(lY))))
  substack:
    - if / else condition=equals(operand1=data_itemoflist(lY, index=$vcA), operand2=$vbs)
      substack:
        - call V %n
        - delete item from list lX, index=$vcA
        - delete item from list lY, index=$vcA
      substack2:
        - change variable by vcA, value="1"

### when I receive m+ — `b{v`
- when I receive m+
- set variable vm, value="0"
- delete all of list lf
- delete all of list lg
- delete all of list ll
- delete all of list ln
- delete all of list lm
- add to list lm, item="2"
- set variable vcj, value=""
- call #
- set variable vbn, value="1"

### when I receive mr — `b}w`
- when I receive mr
- broadcast and wait broadcast_input=broadcast("@save")
- call 8
- set variable vcT, value="SCS1|"
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(lf)
  substack:
    - change variable by vc3, value="1"
    - call - %s
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(lg)
  substack:
    - change variable by vc3, value="1"
    - call - %s
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(ll)
  substack:
    - change variable by vc3, value="1"
    - call - %s
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(lX)
  substack:
    - change variable by vc3, value="1"
    - call - %s
    - call - %s
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(ln)
  substack:
    - change variable by vc3, value="1"
    - call - %s
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(lm)
  substack:
    - change variable by vc3, value="1"
    - call - %s
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(lz)
  substack:
    - change variable by vc3, value="1"
    - call - %s
    - call - %s
    - call - %s
    - call - %s
    - call - %s
    - call - %s
    - call - %s
    - call - %s
    - call - %s
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(lbj)
  substack:
    - change variable by vc3, value="1"
    - call - %s
    - call - %s
    - call - %s
    - call - %s
    - call - %s
    - call - %s
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(lbu)
  substack:
    - change variable by vc3, value="1"
    - call - %s
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(l;)
  substack:
    - change variable by vc3, value="1"
    - call - %s
    - call - %s
- call - %s
- set variable vc3, value="0"
- repeat times=data_lengthoflist(l:)
  substack:
    - change variable by vc3, value="1"
    - call - %s
- call - %s
- call - %s
- call - %s
- call - %s
- call - %s
- delete all of list lbL
- add to list lbL, item=$vcT
- set variable vcT, value=""
- show list lbL
- wait until condition=not(operand=mouse down?)
- wait until condition=and(operand1=mouse down?, operand2=or(operand1=greater than(operand1=math function(None, num=mouse x), operand2="200"), operand2=greater than(operand1=math function(None, num=mouse y), operand2="150")))
- hide list lbL
- wait until condition=not(operand=mouse down?)

### when I receive mv — `b}~`
- when I receive mv
- ask and wait question="Paste the save code here (Ctrl+V), then press Enter"
- set variable vcU, value=sensing_answer
- if condition=not(operand=and(operand1=and(operand1=equals(operand1=letter of text(letter="1", string=$vcU), operand2="S"), operand2=equals(operand1=letter of text(letter="4", string=$vcU), operand2="1")), operand2=equals(operand1=letter of text(letter="5", string=$vcU), operand2="|")))
  substack:
    - if condition=not(operand=equals(operand1=$vcU, operand2=""))
      substack:
        - ask and wait question="That doesn't look like a save code from this editor. Press Enter."
    - set variable vcU, value=""
    - stop None
- set variable vcV, value="6"
- set variable vcX, value="1"
- delete all of list lf
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list lf, item=$vcW
- delete all of list lg
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list lg, item=$vcW
- delete all of list ll
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list ll, item=$vcW
- delete all of list lX
- delete all of list lY
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list lX, item=$vcW
    - call .
    - add to list lY, item=$vcW
- delete all of list ln
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list ln, item=$vcW
- delete all of list lm
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list lm, item=$vcW
- delete all of list lz
- delete all of list lA
- delete all of list lB
- delete all of list lC
- delete all of list lD
- delete all of list lE
- delete all of list lF
- delete all of list lG
- delete all of list lH
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list lz, item=$vcW
    - call .
    - add to list lA, item=$vcW
    - call .
    - add to list lB, item=$vcW
    - call .
    - add to list lC, item=$vcW
    - call .
    - add to list lD, item=$vcW
    - call .
    - add to list lE, item=$vcW
    - call .
    - add to list lF, item=$vcW
    - call .
    - add to list lG, item=$vcW
    - call .
    - add to list lH, item=$vcW
- delete all of list lbj
- delete all of list lbk
- delete all of list lbl
- delete all of list lbm
- delete all of list lbn
- delete all of list lbb
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list lbj, item=$vcW
    - call .
    - add to list lbk, item=$vcW
    - call .
    - add to list lbl, item=$vcW
    - call .
    - add to list lbm, item=$vcW
    - call .
    - add to list lbn, item=$vcW
    - call .
    - add to list lbb, item=$vcW
- delete all of list lbu
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list lbu, item=$vcW
- delete all of list l;
- delete all of list l=
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list l;, item=$vcW
    - call .
    - add to list l=, item=$vcW
- delete all of list l:
- call .
- repeat times=$vcW
  substack:
    - call .
    - add to list l:, item=$vcW
- call .
- call .
- set variable vm, value=$vcW
- call .
- set variable vbp, value=$vcW
- call .
- set variable vbo, value=$vcW
- call .
- set variable vbn, value=$vcW
- set variable vcU, value=""
- set variable vbt, value="1"
- broadcast and wait broadcast_input=broadcast("@rebuild costumes")
- set variable vbv, value="sprites"
- broadcast and wait broadcast_input=broadcast("@loaded")
- broadcast broadcast_input=broadcast("@ui tab")

### when I receive mS — `b~t`
- when I receive mS
- hide list lbL

### when I receive mX — `b~v`
- when I receive mX
- hide list lbL
