# Paint

- Stage: False
- Blocks: 8955
- Variables: 861
- Lists: 101
- Costumes: 138
- Sounds: 0

Block names and values are kept as exported. This is a readable structural
dump, not executable JavaScript or a translated implementation.

## Scripts and custom blocks

### define bM — `bA/`
- define bM
- set variable vui, value=mouse x
- set variable vuj, value=mouse y
- repeat until condition=not(operand=mouse down?)
  substack:
    - if condition=greater than(operand1=add(num1=math function(None, num=subtract(num1=mouse x, num2=$vui)), num2=math function(None, num=subtract(num1=mouse y, num2=$vuj))), operand2="1")
      substack:
        - set variable vqs, value="1"
        - set variable vqq, value=divide(num1=subtract(num1=mouse x, num2=$vui), num2=$vp|)
        - set variable vqr, value=divide(num1=subtract(num1=mouse y, num2=$vuj), num2=$vp|)
        - call (
- if / else condition=equals(operand1=$vqs, operand2="1")
  substack:
    - call y
    - call `
  substack2:
    - call (

### define bK %s %s — `bAP`
- define bK %s %s
- if condition=and(operand1=less than(operand1=math function(None, num=subtract(num1=$vqG, num2=argument_reporter_string_number(None))), operand2="7"), operand2=less than(operand1=math function(None, num=subtract(num1=$vqH, num2=argument_reporter_string_number(None))), operand2="7"))
  substack:
    - set variable vw(, value="1"
    - stop None
- set variable vw(, value="0"
- stop None

### define bL — `bAY`
- define bL
- call bJ
- set variable vzq, value=$vw%
- set variable vug, value=$vzq
- if condition=greater than(operand1=$vug, operand2="0")
  substack:
    - call bN %s
    - stop None
- call bG %s %s
- set variable vzq, value=$vw!
- set variable vuh, value=$vzq
- if / else condition=greater than(operand1=$vuh, operand2="0")
  substack:
    - if condition=equals(operand1=data_itemoflist(lc*, index=$vuh), operand2="0")
      substack:
        - call v
        - call w %s
        - call (
    - call bM
  substack2:
    - call v
    - call bO

### define bN %s — `bA}`
- define bN %s
- call x
- set variable vuk, value=divide(num1=add(num1=$vry, num2=$vrA), num2="2")
- set variable vul, value=divide(num1=add(num1=$vrz, num2=$vrB), num2="2")
- call a %s %s
- set variable vzr, value=$vwS
- set variable vum, value=$vzr
- repeat until condition=not(operand=mouse down?)
  substack:
    - call bs
    - set variable vqs, value="1"
    - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="9")
      substack:
        - call a %s %s
        - set variable vzr, value=$vwS
        - set variable vun, value=subtract(num1=$vzr, num2=$vum)
        - set variable vqm, value=math function(None, num=$vun)
        - set variable vqn, value=subtract(num1="0", num2=math function(None, num=$vun))
        - set variable vqo, value=math function(None, num=$vun)
        - set variable vqp, value=math function(None, num=$vun)
        - set variable vqq, value=subtract(num1=$vuk, num2=add(num1=multiply(num1=$vqm, num2=$vuk), num2=multiply(num1=$vqn, num2=$vul)))
        - set variable vqr, value=subtract(num1=$vul, num2=add(num1=multiply(num1=$vqo, num2=$vuk), num2=multiply(num1=$vqp, num2=$vul)))
      substack2:
        - set variable vuo, value="1"
        - set variable vup, value="1"
        - set variable vuq, value=$vuk
        - set variable vur, value=$vul
        - if condition=or(operand1=or(operand1=equals(operand1=argument_reporter_string_number(None), operand2="1"), operand2=equals(operand1=argument_reporter_string_number(None), operand2="3")), operand2=equals(operand1=argument_reporter_string_number(None), operand2="7"))
          substack:
            - set variable vuq, value=$vrA
            - set variable vzr, value=subtract(num1=$vry, num2=$vrA)
            - set variable vzs, value="-0.01"
            - if condition=less than(operand1=$vzr, operand2=$vzs)
              substack:
                - set variable vzs, value=$vzr
            - set variable vuo, value=divide(num1=subtract(num1=$vqI, num2=$vuq), num2=$vzs)
        - if condition=or(operand1=or(operand1=equals(operand1=argument_reporter_string_number(None), operand2="2"), operand2=equals(operand1=argument_reporter_string_number(None), operand2="4")), operand2=equals(operand1=argument_reporter_string_number(None), operand2="8"))
          substack:
            - set variable vuq, value=$vry
            - set variable vzr, value=subtract(num1=$vrA, num2=$vry)
            - set variable vzs, value="0.01"
            - if condition=greater than(operand1=$vzr, operand2=$vzs)
              substack:
                - set variable vzs, value=$vzr
            - set variable vuo, value=divide(num1=subtract(num1=$vqI, num2=$vuq), num2=$vzs)
        - if condition=or(operand1=or(operand1=equals(operand1=argument_reporter_string_number(None), operand2="1"), operand2=equals(operand1=argument_reporter_string_number(None), operand2="2")), operand2=equals(operand1=argument_reporter_string_number(None), operand2="5"))
          substack:
            - set variable vur, value=$vrB
            - set variable vzr, value=subtract(num1=$vrz, num2=$vrB)
            - set variable vzs, value="-0.01"
            - if condition=less than(operand1=$vzr, operand2=$vzs)
              substack:
                - set variable vzs, value=$vzr
            - set variable vup, value=divide(num1=subtract(num1=$vqJ, num2=$vur), num2=$vzs)
        - if condition=or(operand1=or(operand1=equals(operand1=argument_reporter_string_number(None), operand2="3"), operand2=equals(operand1=argument_reporter_string_number(None), operand2="4")), operand2=equals(operand1=argument_reporter_string_number(None), operand2="6"))
          substack:
            - set variable vur, value=$vrz
            - set variable vzr, value=subtract(num1=$vrB, num2=$vrz)
            - set variable vzs, value="0.01"
            - if condition=greater than(operand1=$vzr, operand2=$vzs)
              substack:
                - set variable vzs, value=$vzr
            - set variable vup, value=divide(num1=subtract(num1=$vqJ, num2=$vur), num2=$vzs)
        - if condition=less than(operand1=math function(None, num=$vuo), operand2="0.02")
          substack:
            - set variable vuo, value="0.02"
        - if condition=less than(operand1=math function(None, num=$vup), operand2="0.02")
          substack:
            - set variable vup, value="0.02"
        - set variable vqm, value=$vuo
        - set variable vqn, value="0"
        - set variable vqo, value="0"
        - set variable vqp, value=$vup
        - set variable vqq, value=subtract(num1=$vuq, num2=multiply(num1=$vuo, num2=$vuq))
        - set variable vqr, value=subtract(num1=$vur, num2=multiply(num1=$vup, num2=$vur))
    - call (
- call y
- call `

### define bO — `bB)`
- define bO
- set variable vus, value=$vqI
- set variable vut, value=$vqJ
- repeat until condition=not(operand=mouse down?)
  substack:
    - call bs
    - call (
    - show
    - pen setPenColorToColor color="5019647"
    - pen setPenSizeTo size="1"
    - call G %s %s %s %s
    - hide
- set variable vzt, value=$vus
- if condition=less than(operand1=$vqI, operand2=$vzt)
  substack:
    - set variable vzt, value=$vqI
- set variable vuu, value=$vzt
- set variable vzt, value=$vus
- if condition=greater than(operand1=$vqI, operand2=$vzt)
  substack:
    - set variable vzt, value=$vqI
- set variable vuv, value=$vzt
- set variable vzt, value=$vut
- if condition=less than(operand1=$vqJ, operand2=$vzt)
  substack:
    - set variable vzt, value=$vqJ
- set variable vuw, value=$vzt
- set variable vzt, value=$vut
- if condition=greater than(operand1=$vqJ, operand2=$vzt)
  substack:
    - set variable vzt, value=$vqJ
- set variable vux, value=$vzt
- if condition=or(operand1=greater than(operand1=subtract(num1=$vuv, num2=$vuu), operand2="1"), operand2=greater than(operand1=subtract(num1=$vux, num2=$vuw), operand2="1"))
  substack:
    - set variable vuy, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc7), num2="1"), num2="1")
      substack:
        - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=data_itemoflist(lc/, index=$vuy), operand2=$vuu), operand2=less than(operand1=data_itemoflist(lc-, index=$vuy), operand2=$vuv)), operand2=greater than(operand1=data_itemoflist(lc:, index=$vuy), operand2=$vuw)), operand2=less than(operand1=data_itemoflist(lc., index=$vuy), operand2=$vux))
          substack:
            - call w %s
        - change variable by vuy, value="1"
- call (

### define bR — `bC-`
- define bR
- repeat until condition=not(operand=mouse down?)
  substack:
    - call bs
    - set variable vuH, value=divide(num1=$vqd, num2="2")
    - set variable vuI, value="0"
    - set variable vuG, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc7), num2="1"), num2="1")
      substack:
        - if condition=and(operand1=and(operand1=and(operand1=and(operand1=equals(operand1=data_itemoflist(lc7, index=$vuG), operand2="line"), operand2=greater than(operand1=$vqI, operand2=subtract(num1=data_itemoflist(lc-, index=$vuG), num2=$vuH))), operand2=less than(operand1=$vqI, operand2=add(num1=data_itemoflist(lc/, index=$vuG), num2=$vuH))), operand2=greater than(operand1=$vqJ, operand2=subtract(num1=data_itemoflist(lc., index=$vuG), num2=$vuH))), operand2=less than(operand1=$vqJ, operand2=add(num1=data_itemoflist(lc:, index=$vuG), num2=$vuH)))
          substack:
            - set variable vuJ, value=data_itemoflist(lc#, index=$vuG)
            - repeat times=data_itemoflist(lc$, index=$vuG)
              substack:
                - if condition=not(operand=equals(operand1=data_itemoflist(lc;, index=$vuJ), operand2="B"))
                  substack:
                    - if condition=and(operand1=less than(operand1=math function(None, num=subtract(num1=data_itemoflist(lc;, index=$vuJ), num2=$vqI)), operand2=$vuH), operand2=less than(operand1=math function(None, num=subtract(num1=data_itemoflist(lc=, index=$vuJ), num2=$vqJ)), operand2=$vuH))
                      substack:
                        - replace list item lc;, index=$vuJ, item="B"
                        - replace list item lc=, index=$vuJ, item="B"
                        - set variable vuI, value="1"
                - change variable by vuJ, value="1"
            - if condition=equals(operand1=$vuI, operand2="1")
              substack:
                - call m %s
        - change variable by vuG, value="1"
    - if condition=equals(operand1=$vuI, operand2="1")
      substack:
        - call (
- set variable vuG, value=data_lengthoflist(lc7)
- repeat until condition=not(operand=greater than(operand1=$vuG, operand2="0"))
  substack:
    - if condition=and(operand1=equals(operand1=data_itemoflist(lc,, index=$vuG), operand2="0"), operand2=equals(operand1=data_itemoflist(lc7, index=$vuG), operand2="line"))
      substack:
        - call s %s
    - change variable by vuG, value="-1"
- call p
- call `

### define bQ — `bCI`
- define bQ
- call v
- call q %s %s %s %s
- call r %s %s
- set variable vuD, value=data_lengthoflist(lc7)
- call m %s
- set variable vuE, value=$vqI
- set variable vuF, value=$vqJ
- show
- pen setPenColorToColor color=$vqa
- pen setPenSizeTo size=multiply(num1=$vqd, num2=$vp|)
- go to x/y x=$vqG, y=$vqH
- pen down
- pen up
- repeat until condition=not(operand=mouse down?)
  substack:
    - call bs
    - if condition=greater than(operand1=add(num1=math function(None, num=subtract(num1=$vqI, num2=$vuE)), num2=math function(None, num=subtract(num1=$vqJ, num2=$vuF))), operand2=divide(num1="2", num2=$vp|))
      substack:
        - call r %s %s
        - go to x/y x=add(num1=$vp}, num2=multiply(num1=$vuE, num2=$vp|)), y=add(num1=$vp~, num2=multiply(num1=$vuF, num2=$vp|))
        - pen down
        - go to x/y x=$vqG, y=$vqH
        - pen up
        - set variable vuE, value=$vqI
        - set variable vuF, value=$vqJ
- hide
- call m %s
- call p
- call `

### define bP — `bCh`
- define bP
- set variable vuz, value="0"
- set variable vuA, value=divide(num1="8", num2=$vp|)
- set variable vsD, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
  substack:
    - if condition=and(operand1=equals(operand1=data_itemoflist(lc*, index=$vsD), operand2="1"), operand2=or(operand1=equals(operand1=data_itemoflist(lc7, index=$vsD), operand2="poly"), operand2=equals(operand1=data_itemoflist(lc7, index=$vsD), operand2="line")))
      substack:
        - set variable vsB, value=data_itemoflist(lc#, index=$vsD)
        - repeat times=data_itemoflist(lc$, index=$vsD)
          substack:
            - if condition=not(operand=equals(operand1=data_itemoflist(lc;, index=$vsB), operand2="B"))
              substack:
                - set variable vuB, value=add(num1=math function(None, num=subtract(num1=data_itemoflist(lc;, index=$vsB), num2=$vqI)), num2=math function(None, num=subtract(num1=data_itemoflist(lc=, index=$vsB), num2=$vqJ)))
                - if condition=less than(operand1=$vuB, operand2=$vuA)
                  substack:
                    - set variable vuA, value=$vuB
                    - set variable vuz, value=$vsB
                    - set variable vuC, value=$vsD
            - change variable by vsB, value="1"
    - change variable by vsD, value="1"
- if condition=greater than(operand1=$vuz, operand2="0")
  substack:
    - repeat until condition=not(operand=mouse down?)
      substack:
        - call bs
        - replace list item lc;, index=$vuz, item=$vqI
        - replace list item lc=, index=$vuz, item=$vqJ
        - call m %s
        - call (
    - call p
    - call `
    - stop None
- call bG %s %s
- set variable vzu, value=$vw!
- set variable vsD, value=$vzu
- call v
- if condition=greater than(operand1=$vsD, operand2="0")
  substack:
    - replace list item lc*, index=$vsD, item="1"
- call (

### define bT — `bDH`
- define bT
- set variable vuL, value=$vqI
- set variable vuM, value=$vqJ
- repeat until condition=not(operand=mouse down?)
  substack:
    - call bs
    - call (
    - show
    - pen setPenColorToColor color="5019647"
    - pen setPenSizeTo size="1.5"
    - if / else condition=equals(operand1=$vp`, operand2="line")
      substack:
        - go to x/y x=add(num1=$vp}, num2=multiply(num1=$vuL, num2=$vp|)), y=add(num1=$vp~, num2=multiply(num1=$vuM, num2=$vp|))
        - pen down
        - go to x/y x=$vqG, y=$vqH
        - pen up
      substack2:
        - call bU %s %s %s %s
    - hide
- if condition=less than(operand1=add(num1=math function(None, num=subtract(num1=$vqI, num2=$vuL)), num2=math function(None, num=subtract(num1=$vqJ, num2=$vuM))), operand2="2")
  substack:
    - call (
    - stop None
- call v
- if / else condition=equals(operand1=$vp`, operand2="line")
  substack:
    - set variable vuN, value=$vqb
    - if condition=equals(operand1=$vuN, operand2="-1")
      substack:
        - set variable vuN, value=$vqa
    - set variable vzw, value="1"
    - if condition=greater than(operand1=$vqc, operand2=$vzw)
      substack:
        - set variable vzw, value=$vqc
    - call q %s %s %s %s
    - call r %s %s
    - call r %s %s
  substack2:
    - call q %s %s %s %s
    - set variable vuO, value=$vqf
    - if condition=equals(operand1=$vp`, operand2="rect")
      substack:
        - set variable vuO, value="rect"
    - if condition=equals(operand1=$vp`, operand2="circle")
      substack:
        - set variable vuO, value="ellipse"
    - set variable vuP, value=data_itemnumoflist(lcY, item=$vuO)
    - set variable vuQ, value=data_itemoflist(lcZ, index=$vuP)
    - set variable vzw, value=$vuL
    - if condition=less than(operand1=$vqI, operand2=$vzw)
      substack:
        - set variable vzw, value=$vqI
    - set variable vuR, value=$vzw
    - set variable vzw, value=$vuL
    - if condition=greater than(operand1=$vqI, operand2=$vzw)
      substack:
        - set variable vzw, value=$vqI
    - set variable vuS, value=$vzw
    - set variable vzw, value=$vuM
    - if condition=less than(operand1=$vqJ, operand2=$vzw)
      substack:
        - set variable vzw, value=$vqJ
    - set variable vuT, value=$vzw
    - set variable vzw, value=$vuM
    - if condition=greater than(operand1=$vqJ, operand2=$vzw)
      substack:
        - set variable vzw, value=$vqJ
    - set variable vuU, value=$vzw
    - repeat times=data_itemoflist(lc0, index=$vuP)
      substack:
        - call r %s %s
        - change variable by vuQ, value="1"
- call m %s
- replace list item lc*, index=data_lengthoflist(lc*), item="1"
- call p
- call `

### define bU %s %s %s %s — `bD[`
- define bU %s %s %s %s
- set variable vz9, value=argument_reporter_string_number(None)
- set variable vz!, value=argument_reporter_string_number(None)
- set variable vuV, value=$vqf
- if condition=equals(operand1=$vp`, operand2="rect")
  substack:
    - set variable vuV, value="rect"
- if condition=equals(operand1=$vp`, operand2="circle")
  substack:
    - set variable vuV, value="ellipse"
- set variable vuW, value=data_itemnumoflist(lcY, item=$vuV)
- set variable vzx, value=argument_reporter_string_number(None)
- if condition=less than(operand1=$vz9, operand2=$vzx)
  substack:
    - set variable vzx, value=$vz9
- set variable vuX, value=$vzx
- set variable vzx, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vz9, operand2=$vzx)
  substack:
    - set variable vzx, value=$vz9
- set variable vuY, value=$vzx
- set variable vzx, value=argument_reporter_string_number(None)
- if condition=less than(operand1=$vz!, operand2=$vzx)
  substack:
    - set variable vzx, value=$vz!
- set variable vuZ, value=$vzx
- set variable vzx, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vz!, operand2=$vzx)
  substack:
    - set variable vzx, value=$vz!
- set variable vu0, value=$vzx
- set variable vu1, value=data_itemoflist(lcZ, index=$vuW)
- go to x/y x=add(num1=$vp}, num2=multiply(num1=add(num1=$vuX, num2=multiply(num1=data_itemoflist(lc1, index=$vu1), num2=subtract(num1=$vuY, num2=$vuX))), num2=$vp|)), y=add(num1=$vp~, num2=multiply(num1=add(num1=$vuZ, num2=multiply(num1=data_itemoflist(lc2, index=$vu1), num2=subtract(num1=$vu0, num2=$vuZ))), num2=$vp|))
- pen down
- repeat times=data_itemoflist(lc0, index=$vuW)
  substack:
    - go to x/y x=add(num1=$vp}, num2=multiply(num1=add(num1=$vuX, num2=multiply(num1=data_itemoflist(lc1, index=$vu1), num2=subtract(num1=$vuY, num2=$vuX))), num2=$vp|)), y=add(num1=$vp~, num2=multiply(num1=add(num1=$vuZ, num2=multiply(num1=data_itemoflist(lc2, index=$vu1), num2=subtract(num1=$vu0, num2=$vuZ))), num2=$vp|))
    - change variable by vu1, value="1"
- set variable vu1, value=data_itemoflist(lcZ, index=$vuW)
- go to x/y x=add(num1=$vp}, num2=multiply(num1=add(num1=$vuX, num2=multiply(num1=data_itemoflist(lc1, index=$vu1), num2=subtract(num1=$vuY, num2=$vuX))), num2=$vp|)), y=add(num1=$vp~, num2=multiply(num1=add(num1=$vuZ, num2=multiply(num1=data_itemoflist(lc2, index=$vu1), num2=subtract(num1=$vu0, num2=$vuZ))), num2=$vp|))
- pen up

### define bS — `bDn`
- define bS
- call bG %s %s
- set variable vzv, value=$vw!
- set variable vr6, value=$vzv
- if condition=and(operand1=greater than(operand1=$vr6, operand2="0"), operand2=equals(operand1=data_itemoflist(lc7, index=$vr6), operand2="text"))
  substack:
    - ask and wait question=join text(string1="Edit text (was: ", string2=join text(string1=data_itemoflist(lc(, index=$vr6), string2=")"))
    - if condition=not(operand=equals(operand1=sensing_answer, operand2=""))
      substack:
        - replace list item lc(, index=$vr6, item=sensing_answer
        - call m %s
        - call v
        - replace list item lc*, index=$vr6, item="1"
        - call `
    - stop None
- set variable vr5, value=$vqI
- set variable vuK, value=$vqJ
- ask and wait question="Type your text"
- if condition=not(operand=equals(operand1=sensing_answer, operand2=""))
  substack:
    - call v
    - call q %s %s %s %s
    - call r %s %s
    - call r %s %s
    - call r %s %s
    - replace list item lc(, index=data_lengthoflist(lc(), item=sensing_answer
    - replace list item lc), index=data_lengthoflist(lc)), item=$vqe
    - call m %s
    - replace list item lc*, index=data_lengthoflist(lc*), item="1"
    - call `

### define b2 — `bE.`
- define b2
- if condition=equals(operand1=data_lengthoflist(ldp), operand2="0")
  substack:
    - stop None
- call v
- change variable by vqt, value="1"
- set variable vrG, value="1"
- set variable vu7, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldp), num2="1"), num2="1")
  substack:
    - call q %s %s %s %s
    - replace list item lc(, index=data_lengthoflist(lc(), item=data_itemoflist(ldu, index=$vu7)
    - replace list item lc), index=data_lengthoflist(lc)), item=data_itemoflist(ldv, index=$vu7)
    - if condition=greater than(operand1=data_itemoflist(ldt, index=$vu7), operand2="0")
      substack:
        - replace list item lc%, index=data_lengthoflist(lc%), item=add(num1=data_itemoflist(ldt, index=$vu7), num2=multiply(num1=$vqt, num2="1000"))
    - repeat times=data_itemoflist(ldw, index=$vu7)
      substack:
        - if / else condition=equals(operand1=data_itemoflist(ldx, index=$vrG), operand2="B")
          substack:
            - call r %s %s
          substack2:
            - call r %s %s
        - change variable by vrG, value="1"
    - call m %s
    - replace list item lc*, index=data_lengthoflist(lc*), item="1"
    - change variable by vu7, value="1"
- set variable vu8, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldx), num2="1"), num2="1")
  substack:
    - if condition=not(operand=equals(operand1=data_itemoflist(ldx, index=$vu8), operand2="B"))
      substack:
        - replace list item ldx, index=$vu8, item=add(num1=data_itemoflist(ldx, index=$vu8), num2="12")
        - replace list item ldy, index=$vu8, item=subtract(num1=data_itemoflist(ldy, index=$vu8), num2="12")
    - change variable by vu8, value="1"

### define bX — `bED`
- define bX
- set variable vtU, value=subtract(num1=data_lengthoflist(lc7), num2="1")
- repeat until condition=not(operand=greater than(operand1=$vtU, operand2="0"))
  substack:
    - if condition=and(operand1=equals(operand1=data_itemoflist(lc*, index=$vtU), operand2="1"), operand2=equals(operand1=data_itemoflist(lc*, index=add(num1=$vtU, num2="1")), operand2="0"))
      substack:
        - call t %s %s
    - change variable by vtU, value="-1"

### define bY — `bEK`
- define bY
- set variable vu4, value="2"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc7), num2="1"), num2="2")
  substack:
    - if condition=and(operand1=equals(operand1=data_itemoflist(lc*, index=$vu4), operand2="1"), operand2=equals(operand1=data_itemoflist(lc*, index=subtract(num1=$vu4, num2="1")), operand2="0"))
      substack:
        - call t %s %s
    - change variable by vu4, value="1"

### define bZ — `bES`
- define bZ
- repeat times=data_lengthoflist(lc7)
  substack:
    - call bX

### define b0 — `bET`
- define b0
- repeat times=data_lengthoflist(lc7)
  substack:
    - call bY

### define b1 — `bEU`
- define b1
- delete all of list ldp
- delete all of list ldq
- delete all of list ldr
- delete all of list lds
- delete all of list ldt
- delete all of list ldu
- delete all of list ldv
- delete all of list ldw
- delete all of list ldx
- delete all of list ldy
- set variable vu5, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc7), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lc*, index=$vu5), operand2="1")
      substack:
        - add to list ldp, item=data_itemoflist(lc7, index=$vu5)
        - add to list ldq, item=data_itemoflist(lc8, index=$vu5)
        - add to list ldr, item=data_itemoflist(lc9, index=$vu5)
        - add to list lds, item=data_itemoflist(lc!, index=$vu5)
        - add to list ldt, item=data_itemoflist(lc%, index=$vu5)
        - add to list ldu, item=data_itemoflist(lc(, index=$vu5)
        - add to list ldv, item=data_itemoflist(lc), index=$vu5)
        - add to list ldw, item=data_itemoflist(lc$, index=$vu5)
        - set variable vu6, value=data_itemoflist(lc#, index=$vu5)
        - repeat times=data_itemoflist(lc$, index=$vu5)
          substack:
            - add to list ldx, item=data_itemoflist(lc;, index=$vu6)
            - add to list ldy, item=data_itemoflist(lc=, index=$vu6)
            - change variable by vu6, value="1"
    - change variable by vu5, value="1"

### define bV — `bEq`
- define bV
- call u
- set variable vzy, value=$vwU
- if condition=greater than(operand1=$vzy, operand2="1")
  substack:
    - change variable by vqt, value="1"
    - set variable vu2, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
      substack:
        - if condition=equals(operand1=data_itemoflist(lc*, index=$vu2), operand2="1")
          substack:
            - replace list item lc%, index=$vu2, item=$vqt
        - change variable by vu2, value="1"

### define bW — `bEy`
- define bW
- set variable vu3, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lc*, index=$vu3), operand2="1")
      substack:
        - replace list item lc%, index=$vu3, item="0"
    - change variable by vu3, value="1"

### define b7 — `bFN`
- define b7
- if / else condition=equals(operand1=$vqu, operand2="1")
  substack:
    - set variable vqu, value="0"
    - delete all of list ldi
  substack2:
    - call M
    - call o

### define b8 %s — `bFQ`
- define b8 %s
- if / else condition=equals(operand1=$vqu, operand2="0")
  substack:
    - call 3 %s %s %s %s
    - call 5 %s
    - call 4
  substack2:
    - call 5 %s

### define b9 — `bFU`
- define b9
- call S %s
- set variable vzA, value=$vwY
- set variable vu#, value=$vzA
- call T %s
- set variable vzA, value=$vwZ
- set variable vu$, value=$vzA
- if / else condition=or(operand1=equals(operand1=$vp`, operand2="brush"), operand2=equals(operand1=$vp`, operand2="eraser"))
  substack:
    - set variable vu%, value=$vqa
    - if condition=equals(operand1=$vp`, operand2="eraser")
      substack:
        - set variable vu%, value="-1"
    - set variable vu(, value=divide(num1=$vqd, num2="4")
    - call W %s %s %s %s
    - call P
    - call (
    - repeat until condition=not(operand=mouse down?)
      substack:
        - call bs
        - call S %s
        - set variable vzA, value=$vwY
        - set variable vu), value=$vzA
        - call T %s
        - set variable vzA, value=$vwZ
        - set variable vu*, value=$vzA
        - if condition=not(operand=and(operand1=equals(operand1=$vu), operand2=$vu#), operand2=equals(operand1=$vu*, operand2=$vu$)))
          substack:
            - call X %s %s %s %s %s %s
            - set variable vu#, value=$vu)
            - set variable vu$, value=$vu*
            - if / else condition=equals(operand1=$vp`, operand2="brush")
              substack:
                - set variable vu+, value=$vqB
                - set variable vu,, value=$vqC
                - call P
                - show
                - call R %s %s
                - hide
              substack2:
                - call P
                - call (
    - call (
    - call `
  substack2:
    - if / else condition=equals(operand1=$vp`, operand2="fill")
      substack:
        - call 0 %s %s %s
        - call P
        - call `
      substack2:
        - if / else condition=equals(operand1=$vp`, operand2="text")
          substack:
            - ask and wait question="Type your text"
            - if condition=not(operand=equals(operand1=sensing_answer, operand2=""))
              substack:
                - call q %s %s %s %s
                - call r %s %s
                - call r %s %s
                - call r %s %s
                - replace list item lc(, index=data_lengthoflist(lc(), item=sensing_answer
                - replace list item lc), index=data_lengthoflist(lc)), item=$vqe
                - call 2 %s
                - call s %s
                - delete all of list lc;
                - delete all of list lc=
                - call P
                - call `
          substack2:
            - if / else condition=equals(operand1=$vp`, operand2="select")
              substack:
                - if / else condition=and(operand1=and(operand1=and(operand1=and(operand1=equals(operand1=$vqu, operand2="1"), operand2=not(operand=less than(operand1=$vu#, operand2=add(num1=$vqv, num2=$vqz)))), operand2=less than(operand1=$vu#, operand2=add(num1=add(num1=$vqv, num2=$vqz), num2=$vqx))), operand2=not(operand=less than(operand1=$vu$, operand2=add(num1=$vqw, num2=$vqA)))), operand2=less than(operand1=$vu$, operand2=add(num1=add(num1=$vqw, num2=$vqA), num2=$vqy)))
                  substack:
                    - set variable vu/, value=$vqz
                    - set variable vu:, value=$vqA
                    - repeat until condition=not(operand=mouse down?)
                      substack:
                        - call bs
                        - call S %s
                        - set variable vzA, value=$vwY
                        - set variable vqz, value=subtract(num1=add(num1=$vu/, num2=$vzA), num2=$vu#)
                        - call T %s
                        - set variable vzA, value=$vwZ
                        - set variable vqA, value=subtract(num1=add(num1=$vu:, num2=$vzA), num2=$vu$)
                        - call (
                  substack2:
                    - call 4
                    - repeat until condition=not(operand=mouse down?)
                      substack:
                        - call bs
                        - call (
                        - show
                        - pen setPenColorToColor color="5019647"
                        - pen setPenSizeTo size="1"
                        - call G %s %s %s %s
                        - hide
                    - call S %s
                    - set variable vzA, value=$vwY
                    - call T %s
                    - set variable vzB, value=$vwZ
                    - if condition=and(operand1=greater than(operand1=math function(None, num=subtract(num1=$vzA, num2=$vu#)), operand2="0"), operand2=greater than(operand1=math function(None, num=subtract(num1=$vzB, num2=$vu$)), operand2="0"))
                      substack:
                        - call S %s
                        - set variable vzA, value=$vwY
                        - call T %s
                        - set variable vzB, value=$vwZ
                        - call 3 %s %s %s %s
                        - call P
                    - call (
              substack2:
                - set variable vu-, value=$vqI
                - set variable vu., value=$vqJ
                - repeat until condition=not(operand=mouse down?)
                  substack:
                    - call bs
                    - call (
                    - show
                    - pen setPenColorToColor color=$vqa
                    - set variable vzA, value=divide(num1=multiply(num1=$vqc, num2=$vp|), num2="2")
                    - set variable vzB, value="1"
                    - if condition=greater than(operand1=$vzA, operand2=$vzB)
                      substack:
                        - set variable vzB, value=$vzA
                    - pen setPenSizeTo size=$vzB
                    - if / else condition=equals(operand1=$vp`, operand2="line")
                      substack:
                        - go to x/y x=add(num1=$vp}, num2=multiply(num1=$vu-, num2=$vp|)), y=add(num1=$vp~, num2=multiply(num1=$vu., num2=$vp|))
                        - pen down
                        - go to x/y x=$vqG, y=$vqH
                        - pen up
                      substack2:
                        - pen setPenColorToColor color="5019647"
                        - pen setPenSizeTo size="1"
                        - call G %s %s %s %s
                    - hide
                - if / else condition=equals(operand1=$vp`, operand2="line")
                  substack:
                    - call S %s
                    - set variable vzA, value=$vwY
                    - call T %s
                    - set variable vzB, value=$vwZ
                    - call S %s
                    - set variable vzC, value=$vwY
                    - call T %s
                    - set variable vzD, value=$vwZ
                    - set variable vzE, value=divide(num1=$vqc, num2="4")
                    - set variable vzF, value="0.5"
                    - if condition=greater than(operand1=$vzE, operand2=$vzF)
                      substack:
                        - set variable vzF, value=$vzE
                    - call X %s %s %s %s %s %s
                  substack2:
                    - if / else condition=equals(operand1=$vp`, operand2="rect")
                      substack:
                        - call S %s
                        - set variable vzA, value=$vwY
                        - call T %s
                        - set variable vzB, value=$vwZ
                        - call S %s
                        - set variable vzC, value=$vwY
                        - call T %s
                        - set variable vzD, value=$vwZ
                        - set variable vzE, value=divide(num1=$vqc, num2="4")
                        - set variable vzF, value="0.5"
                        - if condition=greater than(operand1=$vzE, operand2=$vzF)
                          substack:
                            - set variable vzF, value=$vzE
                        - call Y %s %s %s %s %s %s %s
                      substack2:
                        - if condition=equals(operand1=$vp`, operand2="circle")
                          substack:
                            - call S %s
                            - set variable vzA, value=$vwY
                            - call T %s
                            - set variable vzB, value=$vwZ
                            - call S %s
                            - set variable vzC, value=$vwY
                            - call T %s
                            - set variable vzD, value=$vwZ
                            - set variable vzE, value=divide(num1=$vqc, num2="4")
                            - set variable vzF, value="0.5"
                            - if condition=greater than(operand1=$vzE, operand2=$vzF)
                              substack:
                                - set variable vzF, value=$vzE
                            - call Z %s %s %s %s %s %s %s
                - call P
                - call `

### define b3 — `bFe`
- define b3
- set variable vu9, value=data_lengthoflist(lc7)
- repeat until condition=not(operand=greater than(operand1=$vu9, operand2="0"))
  substack:
    - if condition=equals(operand1=data_itemoflist(lc*, index=$vu9), operand2="1")
      substack:
        - call s %s
    - change variable by vu9, value="-1"

### define b4 %s — `bFh`
- define b4 %s
- call u
- set variable vzz, value=$vwU
- if condition=equals(operand1=$vzz, operand2="0")
  substack:
    - stop None
- call x
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
  substack:
    - set variable vqm, value="-1"
    - set variable vqq, value=add(num1=$vry, num2=$vrA)
  substack2:
    - set variable vqp, value="-1"
    - set variable vqr, value=add(num1=$vrz, num2=$vrB)
- call y

### define b5 — `bFr`
- define b5
- if condition=equals(operand1=$vqu, operand2="1")
  substack:
    - delete all of list ldz
    - set variable vsI, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(ldi), num2="1"), num2="1")
      substack:
        - add to list ldz, item=data_itemoflist(ldi, index=$vsI)
        - change variable by vsI, value="1"
    - set variable vqL, value=$vqx
    - set variable vqM, value=$vqy

### define b6 — `bFx`
- define b6
- if condition=greater than(operand1=data_lengthoflist(ldz), operand2="0")
  substack:
    - call 4
    - delete all of list ldi
    - set variable vu!, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(ldz), num2="1"), num2="1")
      substack:
        - add to list ldi, item=data_itemoflist(ldz, index=$vu!)
        - change variable by vu!, value="1"
    - set variable vqx, value=$vqL
    - set variable vqy, value=$vqM
    - set variable vqv, value=math function(None, num=divide(num1=subtract(num1="240", num2=$vqx), num2="2"))
    - set variable vqw, value=math function(None, num=divide(num1=subtract(num1="180", num2=$vqy), num2="2"))
    - set variable vqz, value="0"
    - set variable vqA, value="0"
    - set variable vqu, value="1"
    - set variable vp`, value="select"

### define b( %s %s — `bH#`
- define b( %s %s
- set variable vu?, value="0"
- set variable vt+, value="1"
- repeat times=subtract(num1=add(num1=argument_reporter_string_number(None), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbj, index=$vt+), operand2=argument_reporter_string_number(None))
      substack:
        - change variable by vu?, value="1"
    - change variable by vt+, value="1"
- set variable vw*, value=$vu?
- stop None

### define b) — `bH,`
- define b)
- set variable vqk, value=$vbo
- call -
- if condition=equals(operand1=data_lengthoflist(ldA), operand2="0")
  substack:
    - if / else condition=equals(operand1=$vqk, operand2="0")
      substack:
        - call bc %s %s
      substack2:
        - call bc %s %s
    - call -
- set variable vu@, value=data_itemnumoflist(lz, item=$vqk)
- set variable vu[, value="1"
- if condition=greater than(operand1=$vu@, operand2="0")
  substack:
    - set variable vzH, value=data_itemoflist(lG, index=$vu@)
    - set variable vzI, value=data_lengthoflist(ldA)
    - if condition=less than(operand1=$vzH, operand2=$vzI)
      substack:
        - set variable vzI, value=$vzH
    - set variable vzG, value=$vzI
    - set variable vzJ, value="1"
    - if condition=greater than(operand1=$vzG, operand2=$vzJ)
      substack:
        - set variable vzJ, value=$vzG
    - set variable vu[, value=$vzJ
- set variable vql, value="0"
- call ba %s

### define b! — `bHG`
- define b!
- set variable vqD, value="1"
- set variable vqB, value="99999"
- set variable vqC, value="-1"

### define b# — `bHJ`
- define b#
- set variable vu;, value="0"
- if condition=key pressed?(key_option=sensing_keyoptions(None))
  substack:
    - change variable by vp}, value="8"
    - set variable vu;, value="1"
- if condition=key pressed?(key_option=sensing_keyoptions(None))
  substack:
    - change variable by vp}, value="-8"
    - set variable vu;, value="1"
- if condition=key pressed?(key_option=sensing_keyoptions(None))
  substack:
    - change variable by vp~, value="-8"
    - set variable vu;, value="1"
- if condition=key pressed?(key_option=sensing_keyoptions(None))
  substack:
    - change variable by vp~, value="8"
    - set variable vu;, value="1"
- if condition=equals(operand1=$vu;, operand2="1")
  substack:
    - call (

### define b$ %s — `bHT`
- define b$ %s
- set variable vu=, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbj), num2="1"), num2="1")
  substack:
    - if condition=and(operand1=equals(operand1=data_itemoflist(lbj, index=$vu=), operand2=$vqk), operand2=equals(operand1=data_itemoflist(lbk, index=$vu=), operand2=argument_reporter_string_number(None)))
      substack:
        - set variable vw), value="1"
        - stop None
    - change variable by vu=, value="1"
- set variable vw), value="0"
- stop None

### define b+ %s — `bI-`
- define b+ %s
- set variable vx8, value=argument_reporter_string_number(None)
- set variable vvf, value=data_itemoflist(ldJ, index=add(num1=$vx8, num2="6"))
- set variable vvg, value=data_itemoflist(ldJ, index=add(num1=$vx8, num2="7"))
- set variable vvh, value=data_itemoflist(ldJ, index=add(num1=$vx8, num2="8"))
- set variable vvi, value=data_itemoflist(ldJ, index=add(num1=$vx8, num2="9"))
- set variable vvj, value=data_itemoflist(ldJ, index=add(num1=$vx8, num2="10"))
- set variable vvk, value=data_itemoflist(ldJ, index=add(num1=$vx8, num2="11"))
- set variable vvl, value=data_itemoflist(ldJ, index=add(num1=$vx8, num2="12"))
- set variable vvm, value=data_itemoflist(ldJ, index=add(num1=$vx8, num2="13"))
- set variable vvn, value=data_itemoflist(ldJ, index=add(num1=$vx8, num2="14"))
- set variable vvo, value=divide(num1=add(num1=add(num1=$vvf, num2=$vvi), num2=$vvl), num2="3")
- set variable vvp, value=divide(num1=add(num1=add(num1=$vvg, num2=$vvj), num2=$vvm), num2="3")
- set variable vvq, value=divide(num1=add(num1=add(num1=$vvh, num2=$vvk), num2=$vvn), num2="3")

### define b* %s — `bIV`
- define b* %s
- delete all of list ldJ
- set variable vvc, value=""
- set variable vvd, value="1"
- repeat times=subtract(num1=add(num1=text length(string=argument_reporter_string_number(None)), num2="1"), num2="1")
  substack:
    - set variable vve, value=letter of text(letter=$vvd, string=argument_reporter_string_number(None))
    - if / else condition=or(operand1=equals(operand1=$vve, operand2=","), operand2=equals(operand1=$vve, operand2=" "))
      substack:
        - if condition=not(operand=equals(operand1=$vvc, operand2=""))
          substack:
            - add to list ldJ, item=$vvc
            - set variable vvc, value=""
      substack2:
        - set variable vvc, value=join text(string1=$vvc, string2=$vve)
    - change variable by vvd, value="1"
- if condition=not(operand=equals(operand1=$vvc, operand2=""))
  substack:
    - add to list ldJ, item=$vvc

### define b- %s %s %s — `bJB`
- define b- %s %s %s
- set variable vx9, value=argument_reporter_string_number(None)
- set variable vx!, value=argument_reporter_string_number(None)
- set variable vx#, value=argument_reporter_string_number(None)
- set variable vvu, value=math function(None, num=add(num1=add(num1=multiply(num1=$vx9, num2=$vx9), num2=multiply(num1=$vx!, num2=$vx!)), num2=multiply(num1=$vx#, num2=$vx#)))
- if condition=less than(operand1=$vvu, operand2="1e-06")
  substack:
    - set variable vvu, value="1"
- set variable vvv, value=divide(num1=$vx9, num2=$vvu)
- set variable vvw, value=divide(num1=$vx!, num2=$vvu)
- set variable vvx, value=divide(num1=$vx#, num2=$vvu)

### define b. %s — `bJE`
- define b. %s
- set variable vx$, value=argument_reporter_string_number(None)
- set variable vvy, value=subtract(num1=$vvi, num2=$vvf)
- set variable vvz, value=subtract(num1=$vvj, num2=$vvg)
- set variable vvA, value=subtract(num1=$vvk, num2=$vvh)
- set variable vvB, value=subtract(num1=$vvl, num2=$vvf)
- set variable vvC, value=subtract(num1=$vvm, num2=$vvg)
- set variable vvD, value=subtract(num1=$vvn, num2=$vvh)
- call b- %s %s %s
- set variable vvE, value=add(num1=add(num1=multiply(num1=$vvv, num2=subtract(num1=$vvo, num2=data_itemoflist(ldL, index=$vx$))), num2=multiply(num1=$vvw, num2=subtract(num1=$vvp, num2=data_itemoflist(ldM, index=$vx$)))), num2=multiply(num1=$vvx, num2=subtract(num1=$vvq, num2=data_itemoflist(ldN, index=$vx$))))
- if condition=less than(operand1=$vvE, operand2="0")
  substack:
    - set variable vvv, value=subtract(num1="0", num2=$vvv)
    - set variable vvw, value=subtract(num1="0", num2=$vvw)
    - set variable vvx, value=subtract(num1="0", num2=$vvx)

### define b/ — `bJN`
- define b/
- delete all of list ldP
- delete all of list ldQ
- delete all of list ldR
- delete all of list ldS
- set variable vvF, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldK), num2="1"), num2="1")
  substack:
    - add to list ldP, item="1"
    - add to list ldQ, item=add(num1=data_lengthoflist(ldS), num2="1")
    - add to list ldR, item="0"
    - repeat times=data_itemoflist(ldO, index=$vvF)
      substack:
        - add to list ldS, item="0"
    - change variable by vvF, value="1"
- set variable vvG, value="0"
- repeat times=math function(None, num=divide(num1=data_lengthoflist(ldJ), num2="15"))
  substack:
    - set variable vvF, value=data_itemnumoflist(ldK, item=data_itemoflist(ldJ, index=add(num1=multiply(num1=$vvG, num2="15"), num2="5")))
    - replace list item ldS, index=add(num1=data_itemoflist(ldQ, index=$vvF), num2=data_itemoflist(ldR, index=$vvF)), item=add(num1=multiply(num1=$vvG, num2="15"), num2="1")
    - replace list item ldR, index=$vvF, item=add(num1=data_itemoflist(ldR, index=$vvF), num2="1")
    - change variable by vvG, value="1"
- set variable vvF, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldK), num2="1"), num2="1")
  substack:
    - set variable vtZ, value=data_itemoflist(ldO, index=$vvF)
    - set variable vzL, value=math function(None, num=divide(num1=$vtZ, num2="14"))
    - set variable vzM, value="1"
    - if condition=greater than(operand1=$vzL, operand2=$vzM)
      substack:
        - set variable vzM, value=$vzL
    - set variable vvH, value=$vzM
    - if condition=less than(operand1=$vtZ, operand2="4")
      substack:
        - replace list item ldP, index=$vvF, item="0"
    - set variable vvI, value="0"
    - repeat until condition=not(operand=and(operand1=less than(operand1=$vvI, operand2=$vtZ), operand2=equals(operand1=data_itemoflist(ldP, index=$vvF), operand2="1")))
      substack:
        - call b+ %s
        - call b. %s
        - if condition=less than(operand1=math function(None, num=$vvE), operand2="0.0005")
          substack:
            - replace list item ldP, index=$vvF, item="0"
        - set variable vvJ, value="0"
        - repeat until condition=not(operand=and(operand1=less than(operand1=$vvJ, operand2=$vtZ), operand2=equals(operand1=data_itemoflist(ldP, index=$vvF), operand2="1")))
          substack:
            - set variable vvK, value=add(num1=data_itemoflist(ldS, index=add(num1=data_itemoflist(ldQ, index=$vvF), num2=$vvJ)), num2="6")
            - repeat times="3"
              substack:
                - if condition=greater than(operand1=add(num1=add(num1=multiply(num1=$vvv, num2=subtract(num1=data_itemoflist(ldJ, index=$vvK), num2=$vvf)), num2=multiply(num1=$vvw, num2=subtract(num1=data_itemoflist(ldJ, index=add(num1=$vvK, num2="1")), num2=$vvg))), num2=multiply(num1=$vvx, num2=subtract(num1=data_itemoflist(ldJ, index=add(num1=$vvK, num2="2")), num2=$vvh))), operand2="0.002")
                  substack:
                    - replace list item ldP, index=$vvF, item="0"
                - change variable by vvK, value="3"
            - change variable by vvJ, value=$vvH
        - change variable by vvI, value="1"
    - change variable by vvF, value="1"

### define b, — `bJb`
- define b,
- delete all of list ldK
- delete all of list ldL
- delete all of list ldM
- delete all of list ldN
- delete all of list ldO
- set variable vvr, value="0"
- repeat times=math function(None, num=divide(num1=data_lengthoflist(ldJ), num2="15"))
  substack:
    - set variable vvt, value=add(num1=multiply(num1=$vvr, num2="15"), num2="1")
    - call b+ %s
    - set variable vvs, value=data_itemnumoflist(ldK, item=data_itemoflist(ldJ, index=add(num1=$vvt, num2="4")))
    - if condition=equals(operand1=$vvs, operand2="0")
      substack:
        - add to list ldK, item=data_itemoflist(ldJ, index=add(num1=$vvt, num2="4"))
        - add to list ldL, item="0"
        - add to list ldM, item="0"
        - add to list ldN, item="0"
        - add to list ldO, item="0"
        - set variable vvs, value=data_lengthoflist(ldK)
    - replace list item ldL, index=$vvs, item=add(num1=data_itemoflist(ldL, index=$vvs), num2=$vvo)
    - replace list item ldM, index=$vvs, item=add(num1=data_itemoflist(ldM, index=$vvs), num2=$vvp)
    - replace list item ldN, index=$vvs, item=add(num1=data_itemoflist(ldN, index=$vvs), num2=$vvq)
    - replace list item ldO, index=$vvs, item=add(num1=data_itemoflist(ldO, index=$vvs), num2="1")
    - change variable by vvr, value="1"
- set variable vvs, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldK), num2="1"), num2="1")
  substack:
    - replace list item ldL, index=$vvs, item=divide(num1=data_itemoflist(ldL, index=$vvs), num2=data_itemoflist(ldO, index=$vvs))
    - replace list item ldM, index=$vvs, item=divide(num1=data_itemoflist(ldM, index=$vvs), num2=data_itemoflist(ldO, index=$vvs))
    - replace list item ldN, index=$vvs, item=divide(num1=data_itemoflist(ldN, index=$vvs), num2=data_itemoflist(ldO, index=$vvs))
    - change variable by vvs, value="1"

### define b: %s %s — `bKj`
- define b: %s %s
- set variable vx%, value=argument_reporter_string_number(None)
- set variable vx(, value=argument_reporter_string_number(None)
- set variable vvL, value=subtract(num1=data_itemoflist(ldU, index=add(num1=$vvV, num2=$vx%)), num2=data_itemoflist(ldU, index=add(num1=$vvV, num2=$vx()))
- set variable vvM, value=subtract(num1=data_itemoflist(ldU, index=add(num1=add(num1=$vvV, num2=$vx%), num2="1")), num2=data_itemoflist(ldU, index=add(num1=add(num1=$vvV, num2=$vx(), num2="1")))
- set variable vvN, value=subtract(num1=data_itemoflist(ldU, index=add(num1=add(num1=$vvV, num2=$vx%), num2="2")), num2=data_itemoflist(ldU, index=add(num1=add(num1=$vvV, num2=$vx(), num2="2")))
- set variable vw+, value=add(num1=add(num1=multiply(num1=$vvL, num2=$vvL), num2=multiply(num1=$vvM, num2=$vvM)), num2=multiply(num1=$vvN, num2=$vvN))
- stop None

### define b; %s — `bKu`
- define b; %s
- call b* %s
- call b,
- call b/
- delete all of list ldT
- delete all of list ldU
- set variable vvO, value=add(num1=multiply(num1=math function(None, num=divide(num1=data_lengthoflist(ldJ), num2="15")), num2="3"), num2="300")
- set variable vvP, value="0"
- repeat times=math function(None, num=divide(num1=data_lengthoflist(ldJ), num2="15"))
  substack:
    - set variable vvQ, value=add(num1=multiply(num1=$vvP, num2="15"), num2="1")
    - set variable vvR, value=data_itemnumoflist(ldK, item=data_itemoflist(ldJ, index=add(num1=$vvQ, num2="4")))
    - set variable vvS, value=data_itemoflist(ldJ, index=add(num1=$vvQ, num2="3"))
    - call b+ %s
    - call b. %s
    - set variable vvT, value="0"
    - if condition=not(operand=equals(operand1=$vvS, operand2="0"))
      substack:
        - set variable vvT, value="1"
    - if / else condition=equals(operand1=$vvS, operand2="1")
      substack:
        - call b- %s %s %s
        - change variable by vvT, value="2"
      substack2:
        - if condition=equals(operand1=data_itemoflist(ldP, index=$vvR), operand2="1")
          substack:
            - change variable by vvT, value="2"
    - set variable vzO, value=round(num=data_itemoflist(ldJ, index=$vvQ))
    - set variable vzP, value="0"
    - if condition=greater than(operand1=$vzO, operand2=$vzP)
      substack:
        - set variable vzP, value=$vzO
    - set variable vzN, value=$vzP
    - set variable vzQ, value="255"
    - if condition=less than(operand1=$vzN, operand2=$vzQ)
      substack:
        - set variable vzQ, value=$vzN
    - set variable vzS, value=round(num=data_itemoflist(ldJ, index=add(num1=$vvQ, num2="1")))
    - set variable vzT, value="0"
    - if condition=greater than(operand1=$vzS, operand2=$vzT)
      substack:
        - set variable vzT, value=$vzS
    - set variable vzR, value=$vzT
    - set variable vzU, value="255"
    - if condition=less than(operand1=$vzR, operand2=$vzU)
      substack:
        - set variable vzU, value=$vzR
    - set variable vzW, value=round(num=data_itemoflist(ldJ, index=add(num1=$vvQ, num2="2")))
    - set variable vzX, value="0"
    - if condition=greater than(operand1=$vzW, operand2=$vzX)
      substack:
        - set variable vzX, value=$vzW
    - set variable vzV, value=$vzX
    - set variable vzY, value="255"
    - if condition=less than(operand1=$vzV, operand2=$vzY)
      substack:
        - set variable vzY, value=$vzV
    - set variable vtV, value=add(num1=add(num1=multiply(num1=$vzQ, num2="65536"), num2=multiply(num1=$vzU, num2="256")), num2=$vzY)
    - set variable vvU, value="0"
    - repeat times="9"
      substack:
        - add to list ldU, item=data_itemoflist(ldJ, index=add(num1=add(num1=$vvQ, num2="6"), num2=$vvU))
        - change variable by vvU, value="1"
    - repeat until condition=not(operand=greater than(operand1=data_lengthoflist(ldU), operand2="0"))
      substack:
        - set variable vvV, value=subtract(num1=data_lengthoflist(ldU), num2="8")
        - call b: %s %s
        - set variable vzN, value=$vw+
        - set variable vvW, value=$vzN
        - call b: %s %s
        - set variable vzN, value=$vw+
        - set variable vvX, value=$vzN
        - call b: %s %s
        - set variable vzN, value=$vw+
        - set variable vvY, value=$vzN
        - set variable vzP, value=$vvX
        - if condition=greater than(operand1=$vvY, operand2=$vzP)
          substack:
            - set variable vzP, value=$vvY
        - set variable vzO, value=$vzP
        - set variable vzQ, value=$vvW
        - if condition=greater than(operand1=$vzO, operand2=$vzQ)
          substack:
            - set variable vzQ, value=$vzO
        - if / else condition=and(operand1=greater than(operand1=$vzQ, operand2="2.25"), operand2=less than(operand1=add(num1=divide(num1=data_lengthoflist(ldT), num2="17"), num2=divide(num1=data_lengthoflist(ldU), num2="9")), operand2=$vvO))
          substack:
            - if / else condition=and(operand1=not(operand=less than(operand1=$vvX, operand2=$vvW)), operand2=not(operand=less than(operand1=$vvX, operand2=$vvY)))
              substack:
                - call b= %s
              substack2:
                - if condition=and(operand1=not(operand=less than(operand1=$vvY, operand2=$vvW)), operand2=not(operand=less than(operand1=$vvY, operand2=$vvX)))
                  substack:
                    - call b= %s
                    - call b= %s
            - set variable vvU, value="0"
            - repeat times="3"
              substack:
                - add to list ldU, item=data_itemoflist(ldU, index=add(num1=$vvV, num2=$vvU))
                - change variable by vvU, value="1"
            - set variable vvU, value="0"
            - repeat times="3"
              substack:
                - add to list ldU, item=divide(num1=add(num1=data_itemoflist(ldU, index=add(num1=$vvV, num2=$vvU)), num2=data_itemoflist(ldU, index=add(num1=add(num1=$vvV, num2="3"), num2=$vvU))), num2="2")
                - change variable by vvU, value="1"
            - set variable vvU, value="0"
            - repeat times="3"
              substack:
                - add to list ldU, item=data_itemoflist(ldU, index=add(num1=add(num1=$vvV, num2="6"), num2=$vvU))
                - change variable by vvU, value="1"
            - set variable vvU, value="0"
            - repeat times="3"
              substack:
                - replace list item ldU, index=add(num1=$vvV, num2=$vvU), item=data_itemoflist(ldU, index=add(num1=add(num1=$vvV, num2="12"), num2=$vvU))
                - change variable by vvU, value="1"
          substack2:
            - repeat times="9"
              substack:
                - add to list ldT, item=data_itemoflist(ldU, index=$vvV)
                - delete item from list ldU, index=$vvV
            - add to list ldT, item=$vtV
            - add to list ldT, item=$vvT
            - add to list ldT, item=$vvv
            - add to list ldT, item=$vvw
            - add to list ldT, item=$vvx
            - add to list ldT, item=data_itemoflist(ldL, index=$vvR)
            - add to list ldT, item=data_itemoflist(ldM, index=$vvR)
            - add to list ldT, item=data_itemoflist(ldN, index=$vvR)
    - change variable by vvP, value="1"

### define b= %s — `bLD`
- define b= %s
- set variable vx), value=argument_reporter_string_number(None)
- set variable vvZ, value="0"
- repeat times="3"
  substack:
    - set variable vv0, value=data_itemoflist(ldU, index=add(num1=$vx), num2=$vvZ))
    - replace list item ldU, index=add(num1=$vx), num2=$vvZ), item=data_itemoflist(ldU, index=add(num1=add(num1=$vx), num2="3"), num2=$vvZ))
    - replace list item ldU, index=add(num1=add(num1=$vx), num2="3"), num2=$vvZ), item=data_itemoflist(ldU, index=add(num1=add(num1=$vx), num2="6"), num2=$vvZ))
    - replace list item ldU, index=add(num1=add(num1=$vx), num2="6"), num2=$vvZ), item=$vv0
    - change variable by vvZ, value="1"

### define b? %s %s %s — `bLO`
- define b? %s %s %s
- set variable vv1, value=subtract(num1=multiply(num1=argument_reporter_string_number(None), num2=$vv4), num2=multiply(num1=argument_reporter_string_number(None), num2=$vv5))
- set variable vv2, value=add(num1=multiply(num1=argument_reporter_string_number(None), num2=$vv5), num2=multiply(num1=argument_reporter_string_number(None), num2=$vv4))
- set variable vv3, value=add(num1=multiply(num1=argument_reporter_string_number(None), num2="0.939693"), num2=multiply(num1=$vv2, num2="0.34202"))
- set variable vv2, value=subtract(num1=multiply(num1=$vv2, num2="0.939693"), num2=multiply(num1=argument_reporter_string_number(None), num2="0.34202"))

### define b@ %s — `bLW`
- define b@ %s
- set variable vv4, value=math function(None, num=argument_reporter_string_number(None))
- set variable vv5, value=math function(None, num=argument_reporter_string_number(None))
- delete all of list ldV
- delete all of list ldW
- delete all of list ldX
- set variable vv6, value="999999"
- set variable vv7, value="-999999"
- set variable vv8, value="0"
- repeat times=math function(None, num=divide(num1=data_lengthoflist(ldT), num2="17"))
  substack:
    - set variable vv#, value=add(num1=multiply(num1=$vv8, num2="17"), num2="1")
    - set variable vv$, value=data_itemoflist(ldT, index=add(num1=$vv#, num2="10"))
    - call b? %s %s %s
    - if condition=not(operand=and(operand1=greater than(operand1=$vv$, operand2="1"), operand2=greater than(operand1=$vv2, operand2="0.0001")))
      substack:
        - set variable vv%, value=$vv1
        - set variable vv(, value=$vv3
        - if condition=greater than(operand1=$vv2, operand2="0")
          substack:
            - set variable vv%, value=subtract(num1="0", num2=$vv1)
            - set variable vv(, value=subtract(num1="0", num2=$vv3)
            - set variable vv2, value=subtract(num1="0", num2=$vv2)
        - set variable vv), value="1"
        - if condition=equals(operand1=operator_mod(num1=$vv$, num2="2"), operand2="1")
          substack:
            - set variable vzZ, value=add(num1=add(num1=multiply(num1=$vv%, num2="-0.398"), num2=multiply(num1=$vv(, num2="0.597")), num2=multiply(num1=$vv2, num2="-0.697"))
            - set variable vz0, value="0"
            - if condition=greater than(operand1=$vzZ, operand2=$vz0)
              substack:
                - set variable vz0, value=$vzZ
            - set variable vv), value=add(num1="0.4", num2=multiply(num1="0.6", num2=$vz0))
        - set variable vv*, value=data_itemoflist(ldT, index=add(num1=$vv#, num2="9"))
        - add to list ldW, item=add(num1=add(num1=multiply(num1=round(num=multiply(num1=math function(None, num=divide(num1=$vv*, num2="65536")), num2=$vv))), num2="65536"), num2=multiply(num1=round(num=multiply(num1=operator_mod(num1=math function(None, num=divide(num1=$vv*, num2="256")), num2="256"), num2=$vv))), num2="256")), num2=round(num=multiply(num1=operator_mod(num1=$vv*, num2="256"), num2=$vv))))
        - set variable vv+, value="0"
        - set variable vv,, value="0"
        - repeat times="3"
          substack:
            - call b? %s %s %s
            - add to list ldV, item=multiply(num1=$vv1, num2=$vqU)
            - add to list ldV, item=multiply(num1=$vv3, num2=$vqU)
            - change variable by vv+, value=$vv2
            - change variable by vv,, value="1"
        - if condition=greater than(operand1=$vv$, operand2="1")
          substack:
            - call b? %s %s %s
            - set variable vv+, value=multiply(num1=$vv2, num2="3")
        - add to list ldX, item=$vv+
        - set variable vzZ, value=$vv6
        - if condition=less than(operand1=$vv+, operand2=$vzZ)
          substack:
            - set variable vzZ, value=$vv+
        - set variable vv6, value=$vzZ
        - set variable vzZ, value=$vv7
        - if condition=greater than(operand1=$vv+, operand2=$vzZ)
          substack:
            - set variable vzZ, value=$vv+
        - set variable vv7, value=$vzZ
    - change variable by vv8, value="1"
- delete all of list ldY
- delete all of list ldZ
- repeat times="128"
  substack:
    - add to list ldY, item="0"
- set variable vv9, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldX), num2="1"), num2="1")
  substack:
    - set variable vv!, value=add(num1=math function(None, num=multiply(num1=divide(num1=subtract(num1=data_itemoflist(ldX, index=$vv9), num2=$vv6), num2=add(num1=subtract(num1=$vv7, num2=$vv6), num2="0.0001")), num2="128")), num2="1")
    - add to list ldZ, item=data_itemoflist(ldY, index=$vv!)
    - replace list item ldY, index=$vv!, item=$vv9
    - change variable by vv9, value="1"
- delete all of list ld0
- set variable vv!, value="128"
- repeat until condition=not(operand=greater than(operand1=$vv!, operand2="0"))
  substack:
    - set variable vv9, value=data_itemoflist(ldY, index=$vv!)
    - repeat until condition=not(operand=greater than(operand1=$vv9, operand2="0"))
      substack:
        - add to list ld0, item=$vv9
        - set variable vv9, value=data_itemoflist(ldZ, index=$vv9)
    - change variable by vv!, value="-1"

### define b[ %s — `bMT`
- define b[ %s
- set variable vx*, value=argument_reporter_string_number(None)
- set variable vv-, value=add(num1=multiply(num1=subtract(num1=$vx*, num2="1"), num2="6"), num2="1")
- set variable vv., value=data_itemoflist(ldV, index=$vv-)
- set variable vv/, value=data_itemoflist(ldV, index=add(num1=$vv-, num2="1"))
- set variable vv:, value=data_itemoflist(ldV, index=add(num1=$vv-, num2="2"))
- set variable vv;, value=data_itemoflist(ldV, index=add(num1=$vv-, num2="3"))
- set variable vv=, value=data_itemoflist(ldV, index=add(num1=$vv-, num2="4"))
- set variable vv?, value=data_itemoflist(ldV, index=add(num1=$vv-, num2="5"))
- set variable vv@, value=math function(None, num=add(num1=multiply(num1=subtract(num1=$vv:, num2=$vv=), num2=subtract(num1=$vv:, num2=$vv=)), num2=multiply(num1=subtract(num1=$vv;, num2=$vv?), num2=subtract(num1=$vv;, num2=$vv?))))
- set variable vv[, value=math function(None, num=add(num1=multiply(num1=subtract(num1=$vv=, num2=$vv.), num2=subtract(num1=$vv=, num2=$vv.)), num2=multiply(num1=subtract(num1=$vv?, num2=$vv/), num2=subtract(num1=$vv?, num2=$vv/))))
- set variable vv], value=math function(None, num=add(num1=multiply(num1=subtract(num1=$vv., num2=$vv:), num2=subtract(num1=$vv., num2=$vv:)), num2=multiply(num1=subtract(num1=$vv/, num2=$vv;), num2=subtract(num1=$vv/, num2=$vv;))))
- set variable vv^, value=add(num1=add(num1=$vv@, num2=$vv[), num2=$vv])
- if condition=less than(operand1=$vv^, operand2="0.05")
  substack:
    - stop None
- set variable vv_, value=divide(num1=add(num1=add(num1=multiply(num1=$vv@, num2=$vv.), num2=multiply(num1=$vv[, num2=$vv:)), num2=multiply(num1=$vv], num2=$vv=)), num2=$vv^)
- set variable vv`, value=divide(num1=add(num1=add(num1=multiply(num1=$vv@, num2=$vv/), num2=multiply(num1=$vv[, num2=$vv;)), num2=multiply(num1=$vv], num2=$vv?)), num2=$vv^)
- set variable vv{, value="0"
- repeat times="3"
  substack:
    - if condition=less than(operand1=data_itemoflist(ldV, index=$vv-), operand2=$vv|)
      substack:
        - set variable vv|, value=data_itemoflist(ldV, index=$vv-)
    - if condition=greater than(operand1=data_itemoflist(ldV, index=$vv-), operand2=$vv})
      substack:
        - set variable vv}, value=data_itemoflist(ldV, index=$vv-)
    - if condition=less than(operand1=data_itemoflist(ldV, index=add(num1=$vv-, num2="1")), operand2=$vv~)
      substack:
        - set variable vv~, value=data_itemoflist(ldV, index=add(num1=$vv-, num2="1"))
    - if condition=greater than(operand1=data_itemoflist(ldV, index=add(num1=$vv-, num2="1")), operand2=$vwa)
      substack:
        - set variable vwa, value=data_itemoflist(ldV, index=add(num1=$vv-, num2="1"))
    - change variable by vv-, value="2"
    - change variable by vv{, value="1"
- add to list lbv, item="3"
- add to list lbw, item=data_itemoflist(ldW, index=$vx*)
- add to list lbx, item=divide(num1=round(num=multiply(num1=add(num1=$vv., num2=$vv_), num2="50")), num2="100")
- add to list lby, item=divide(num1=round(num=multiply(num1=add(num1=$vv/, num2=$vv`), num2="50")), num2="100")
- add to list lbz, item=divide(num1=round(num=multiply(num1=add(num1=$vv:, num2=$vv_), num2="50")), num2="100")
- add to list lbA, item=divide(num1=round(num=multiply(num1=add(num1=$vv;, num2=$vv`), num2="50")), num2="100")
- add to list lbB, item=add(num1=divide(num1=round(num=multiply(num1=divide(num1=math function(None, num=subtract(num1=multiply(num1=subtract(num1=$vv:, num2=$vv.), num2=subtract(num1=$vv?, num2=$vv/)), num2=multiply(num1=subtract(num1=$vv;, num2=$vv/), num2=subtract(num1=$vv=, num2=$vv.)))), num2=$vv^), num2="100")), num2="100"), num2="1.2")
- add to list lbv, item="4"
- add to list lbw, item=data_itemoflist(ldW, index=$vx*)
- add to list lbx, item=divide(num1=round(num=multiply(num1=add(num1=$vv=, num2=$vv_), num2="50")), num2="100")
- add to list lby, item=divide(num1=round(num=multiply(num1=add(num1=$vv?, num2=$vv`), num2="50")), num2="100")
- add to list lbz, item="0"
- add to list lbA, item="0"
- add to list lbB, item="0"

### define b^ %s — `bN)`
- define b^ %s
- set variable vx,, value=argument_reporter_string_number(None)
- if condition=and(operand1=and(operand1=equals(operand1=data_itemoflist(lbl, index=$vx,), operand2="3"), operand2=equals(operand1=data_itemoflist(lbu, index=data_itemoflist(lbm, index=$vx,)), operand2="3")), operand2=greater than(operand1=data_itemoflist(lbn, index=$vx,), operand2="3"))
  substack:
    - set variable vwe, value=data_itemoflist(lbm, index=$vx,)
    - set variable vwf, value=data_itemoflist(lbu, index=add(num1=$vwe, num2="2"))
    - set variable vw,, value=add(num1=data_itemoflist(lbu, index=add(num1=add(num1=$vwe, num2="2"), num2=$vwf)), num2=data_itemoflist(lbu, index=add(num1=add(num1=add(num1=$vwe, num2="2"), num2=$vwf), num2=$vwf)))
    - stop None
- set variable vw,, value=data_itemoflist(lbp, index=$vx,)
- stop None

### define b_ %s — `bN[`
- define b_ %s
- set variable vbx, value=argument_reporter_string_number(None)
- if condition=equals(operand1=$vbz, operand2="0")
  substack:
    - if / else condition=or(operand1=equals(operand1=$vbk, operand2="0"), operand2=equals(operand1=$vbu, operand2="1"))
      substack:
        - set variable vbk, value="1"
        - set variable vbu, value="0"
        - broadcast and wait broadcast_input=broadcast("flag 3d")
      substack2:
        - broadcast broadcast_input=broadcast("resume 3d")
    - set variable vbz, value="1"
- broadcast and wait broadcast_input=broadcast("@3d load")

### define b` — `bN``
- define b`
- if condition=equals(operand1=$vbz, operand2="1")
  substack:
    - broadcast and wait broadcast_input=broadcast("@3d stop")
    - set variable vbz, value="0"

### define b] %s %s — `bNz`
- define b] %s %s
- set variable vx+, value=argument_reporter_string_number(None)
- call b; %s
- call b@ %s
- set variable vwb, value=add(num1=data_lengthoflist(lbv), num2="1")
- set variable vv|, value="99999"
- set variable vv~, value="99999"
- set variable vv}, value="-99999"
- set variable vwa, value="-99999"
- set variable vwc, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ld0), num2="1"), num2="1")
  substack:
    - call b[ %s
    - change variable by vwc, value="1"
- replace list item lbl, index=$vx+, item="3"
- replace list item lbm, index=$vx+, item=add(num1=data_lengthoflist(lbu), num2="1")
- add to list lbu, item="3m"
- add to list lbu, item=argument_reporter_string_number(None)
- add to list lbu, item=divide(num1=data_lengthoflist(ldT), num2="17")
- set variable vwd, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldT), num2="1"), num2="1")
  substack:
    - add to list lbu, item=divide(num1=round(num=multiply(num1=data_itemoflist(ldT, index=$vwd), num2="1000")), num2="1000")
    - change variable by vwd, value="1"
- replace list item lbn, index=$vx+, item=add(num1="3", num2=data_lengthoflist(ldT))
- replace list item lbo, index=$vx+, item=$vwb
- replace list item lbp, index=$vx+, item=subtract(num1=add(num1=data_lengthoflist(lbv), num2="1"), num2=$vwb)
- if condition=greater than(operand1=$vv|, operand2=$vv})
  substack:
    - set variable vv|, value="-1"
    - set variable vv}, value="1"
    - set variable vv~, value="-1"
    - set variable vwa, value="1"
- replace list item lbq, index=$vx+, item=$vv|
- replace list item lbr, index=$vx+, item=$vv~
- replace list item lbs, index=$vx+, item=$vv}
- replace list item lbt, index=$vx+, item=$vwa
- call ~

### define b{ — `bN|`
- define b{
- broadcast and wait broadcast_input=broadcast("@3d build")
- if condition=or(operand1=or(operand1=not(operand=equals(operand1=$vbx, operand2=data_itemoflist(lbu, index=add(num1=data_itemoflist(lbm, index=$vqj), num2="1")))), operand2=less than(operand1=data_itemoflist(lbn, index=$vqj), operand2="4")), operand2=not(operand=equals(operand1=data_itemoflist(lbu, index=data_itemoflist(lbm, index=$vqj)), operand2="3m")))
  substack:
    - call b] %s %s

### define b} — `bOI`
- define b}
- broadcast and wait broadcast_input=broadcast("@3d build")
- call b; %s
- call b@ %s
- call b`
- set variable vp{, value="v"
- delete all of list lc7
- delete all of list lc8
- delete all of list lc9
- delete all of list lc!
- delete all of list lc#
- delete all of list lc$
- delete all of list lc%
- delete all of list lc(
- delete all of list lc)
- delete all of list lc*
- delete all of list lc+
- delete all of list lc,
- delete all of list lc-
- delete all of list lc.
- delete all of list lc/
- delete all of list lc:
- delete all of list lc;
- delete all of list lc=
- change variable by vqt, value="1"
- set variable vwj, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ld0), num2="1"), num2="1")
  substack:
    - set variable vwk, value=add(num1=multiply(num1=subtract(num1=data_itemoflist(ld0, index=$vwj), num2="1"), num2="6"), num2="1")
    - call q %s %s %s %s
    - call r %s %s
    - call r %s %s
    - call r %s %s
    - replace list item lc%, index=data_lengthoflist(lc%), item=$vqt
    - change variable by vwj, value="1"
- call o
- set variable vp`, value="select"
- delete all of list ldl
- delete all of list ldm
- delete all of list ldn
- set variable vqK, value="0"
- clear pen
- call `

### define b| %s %s — `bOo`
- define b| %s %s
- call {
- call -
- set variable vwg, value=add(num1=data_lengthoflist(ldA), num2="1")
- call b$ %s
- set variable vz1, value=$vw)
- set variable vwh, value=$vz1
- repeat until condition=not(operand=equals(operand1=$vwh, operand2="1"))
  substack:
    - change variable by vwg, value="1"
    - call b$ %s
    - set variable vz1, value=$vw)
    - set variable vwh, value=$vz1
- call bc %s %s
- set variable vz1, value=$vw5
- set variable vwi, value=$vz1
- call b] %s %s
- call ba %s
- call -
- set variable vz1, value=multiply(num1=subtract(num1=data_lengthoflist(ldA), num2="5"), num2="58")
- set variable vz2, value="0"
- if condition=greater than(operand1=$vz1, operand2=$vz2)
  substack:
    - set variable vz2, value=$vz1
- set variable vql, value=$vz2
- call $

### define ca %s %s %s %s %s %s %s %s %s — `bPW`
- define ca %s %s %s %s %s %s %s %s %s
- set variable vx-, value=argument_reporter_string_number(None)
- set variable vx., value=argument_reporter_string_number(None)
- set variable vx/, value=argument_reporter_string_number(None)
- set variable vx:, value=argument_reporter_string_number(None)
- set variable vx;, value=argument_reporter_string_number(None)
- call b~ %s %s %s %s %s %s %s %s %s %s %s %s %s
- call b~ %s %s %s %s %s %s %s %s %s %s %s %s %s

### define cb — `bPX`
- define cb
- delete all of list ld4
- delete all of list ld3
- set variable vwm, value="0"
- set variable vwn, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ld1), num2="1"), num2="1")
  substack:
    - add to list ld3, item=$vwn
    - set variable vwq, value=add(num1=$vwn, num2="1")
    - if condition=greater than(operand1=$vwq, operand2=data_lengthoflist(ld1))
      substack:
        - set variable vwq, value="1"
    - change variable by vwm, value=subtract(num1=multiply(num1=data_itemoflist(ld1, index=$vwn), num2=data_itemoflist(ld2, index=$vwq)), num2=multiply(num1=data_itemoflist(ld1, index=$vwq), num2=data_itemoflist(ld2, index=$vwn)))
    - change variable by vwn, value="1"
- set variable vwo, value="1"
- if condition=less than(operand1=$vwm, operand2="0")
  substack:
    - set variable vwo, value="-1"
- set variable vwp, value="0"
- repeat until condition=not(operand=and(operand1=greater than(operand1=data_lengthoflist(ld3), operand2="3"), operand2=less than(operand1=$vwp, operand2=multiply(num1=data_lengthoflist(ld1), num2="3"))))
  substack:
    - change variable by vwp, value="1"
    - set variable vwr, value="0"
    - set variable vwn, value="1"
    - repeat until condition=not(operand=and(operand1=not(operand=greater than(operand1=$vwn, operand2=data_lengthoflist(ld3))), operand2=equals(operand1=$vwr, operand2="0")))
      substack:
        - set variable vws, value=data_itemoflist(ld3, index=add(num1=operator_mod(num1=subtract(num1=add(num1=$vwn, num2=data_lengthoflist(ld3)), num2="2"), num2=data_lengthoflist(ld3)), num2="1"))
        - set variable vwt, value=data_itemoflist(ld3, index=$vwn)
        - set variable vwq, value=data_itemoflist(ld3, index=add(num1=operator_mod(num1=$vwn, num2=data_lengthoflist(ld3)), num2="1"))
        - set variable vwu, value=subtract(num1=multiply(num1=subtract(num1=data_itemoflist(ld1, index=$vwt), num2=data_itemoflist(ld1, index=$vws)), num2=subtract(num1=data_itemoflist(ld2, index=$vwq), num2=data_itemoflist(ld2, index=$vws))), num2=multiply(num1=subtract(num1=data_itemoflist(ld2, index=$vwt), num2=data_itemoflist(ld2, index=$vws)), num2=subtract(num1=data_itemoflist(ld1, index=$vwq), num2=data_itemoflist(ld1, index=$vws))))
        - if condition=greater than(operand1=multiply(num1=$vwu, num2=$vwo), operand2="0")
          substack:
            - set variable vwv, value="0"
            - set variable vww, value="1"
            - repeat times=subtract(num1=add(num1=data_lengthoflist(ld3), num2="1"), num2="1")
              substack:
                - set variable vwx, value=data_itemoflist(ld3, index=$vww)
                - if condition=not(operand=or(operand1=or(operand1=equals(operand1=$vwx, operand2=$vws), operand2=equals(operand1=$vwx, operand2=$vwt)), operand2=equals(operand1=$vwx, operand2=$vwq)))
                  substack:
                    - call cc %s %s %s %s %s %s %s %s
                    - set variable vz3, value=$vw-
                    - if condition=equals(operand1=$vz3, operand2="1")
                      substack:
                        - set variable vwv, value="1"
                - change variable by vww, value="1"
            - if condition=equals(operand1=$vwv, operand2="0")
              substack:
                - add to list ld4, item=$vws
                - add to list ld4, item=$vwt
                - add to list ld4, item=$vwq
                - delete item from list ld3, index=$vwn
                - set variable vwr, value="1"
        - change variable by vwn, value="1"
    - if condition=equals(operand1=$vwr, operand2="0")
      substack:
        - set variable vwp, value=multiply(num1=data_lengthoflist(ld1), num2="3")
- set variable vwn, value="2"
- repeat times=subtract(num1=data_lengthoflist(ld3), num2="2")
  substack:
    - add to list ld4, item=data_itemoflist(ld3, index="1")
    - add to list ld4, item=data_itemoflist(ld3, index=$vwn)
    - add to list ld4, item=data_itemoflist(ld3, index=add(num1=$vwn, num2="1"))
    - change variable by vwn, value="1"

### define b~ %s %s %s %s %s %s %s %s %s %s %s %s %s — `bPc`
- define b~ %s %s %s %s %s %s %s %s %s %s %s %s %s
- set variable vwl, value=join text(string1=$vwl, string2=join text(string1=join text(string1=join text(string1=argument_reporter_string_number(None), string2=","), string2=join text(string1=argument_reporter_string_number(None), string2=",")), string2=join text(string1=join text(string1=argument_reporter_string_number(None), string2=",2,"), string2=join text(string1=argument_reporter_string_number(None), string2=",0,"))))
- set variable vwl, value=join text(string1=$vwl, string2=join text(string1=join text(string1=join text(string1=divide(num1=round(num=multiply(num1=argument_reporter_string_number(None), num2="1000")), num2="1000"), string2=","), string2=join text(string1=divide(num1=round(num=multiply(num1=argument_reporter_string_number(None), num2="1000")), num2="1000"), string2=",")), string2=join text(string1=divide(num1=round(num=multiply(num1=argument_reporter_string_number(None), num2="1000")), num2="1000"), string2=",")))
- set variable vwl, value=join text(string1=$vwl, string2=join text(string1=join text(string1=join text(string1=divide(num1=round(num=multiply(num1=argument_reporter_string_number(None), num2="1000")), num2="1000"), string2=","), string2=join text(string1=divide(num1=round(num=multiply(num1=argument_reporter_string_number(None), num2="1000")), num2="1000"), string2=",")), string2=join text(string1=divide(num1=round(num=multiply(num1=argument_reporter_string_number(None), num2="1000")), num2="1000"), string2=",")))
- set variable vwl, value=join text(string1=$vwl, string2=join text(string1=join text(string1=join text(string1=divide(num1=round(num=multiply(num1=argument_reporter_string_number(None), num2="1000")), num2="1000"), string2=","), string2=join text(string1=divide(num1=round(num=multiply(num1=argument_reporter_string_number(None), num2="1000")), num2="1000"), string2=",")), string2=join text(string1=divide(num1=round(num=multiply(num1=argument_reporter_string_number(None), num2="1000")), num2="1000"), string2=",")))

### define ce %s %s %s %s %s %s %s %s %s — `bQ+`
- define ce %s %s %s %s %s %s %s %s %s
- set variable vya, value=argument_reporter_string_number(None)
- set variable vyb, value=argument_reporter_string_number(None)
- set variable vyc, value=argument_reporter_string_number(None)
- set variable vyd, value=argument_reporter_string_number(None)
- set variable vye, value=argument_reporter_string_number(None)
- call b~ %s %s %s %s %s %s %s %s %s %s %s %s %s
- call b~ %s %s %s %s %s %s %s %s %s %s %s %s %s

### define cf %s — `bQ,`
- define cf %s
- set variable vyf, value=argument_reporter_string_number(None)
- set variable vwG, value=operator_mod(num1=math function(None, num=divide(num1=$vyf, num2="65536")), num2="256")
- set variable vwH, value=operator_mod(num1=math function(None, num=divide(num1=$vyf, num2="256")), num2="256")
- set variable vwI, value=operator_mod(num1=$vyf, num2="256")

### define cg — `bQ?`
- define cg
- set variable vwl, value=""
- set variable vwJ, value="0"
- if / else condition=equals(operand1=$vp{, operand2="b")
  substack:
    - call 4
    - call =
    - call ch %s
  substack2:
    - call v
    - set variable vvt, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc7), num2="1"), num2="1")
      substack:
        - if / else condition=and(operand1=equals(operand1=data_itemoflist(lc7, index=$vvt), operand2="poly"), operand2=not(operand=equals(operand1=data_itemoflist(lc8, index=$vvt), operand2="-1")))
          substack:
            - call cf %s
            - set variable vwK, value=data_itemoflist(lc#, index=$vvt)
            - delete all of list ld1
            - delete all of list ld2
            - repeat times=data_itemoflist(lc$, index=$vvt)
              substack:
                - if / else condition=equals(operand1=data_itemoflist(lc;, index=$vwK), operand2="B")
                  substack:
                    - if condition=greater than(operand1=data_lengthoflist(ld1), operand2="2")
                      substack:
                        - change variable by vwJ, value="1"
                        - call cd %s %s %s %s
                    - delete all of list ld1
                    - delete all of list ld2
                  substack2:
                    - add to list ld1, item=data_itemoflist(lc;, index=$vwK)
                    - add to list ld2, item=data_itemoflist(lc=, index=$vwK)
                - change variable by vwK, value="1"
            - if condition=greater than(operand1=data_lengthoflist(ld1), operand2="2")
              substack:
                - change variable by vwJ, value="1"
                - call cd %s %s %s %s
          substack2:
            - if condition=equals(operand1=data_itemoflist(lc7, index=$vvt), operand2="img")
              substack:
                - call ci %s
        - change variable by vvt, value="1"
- if condition=equals(operand1=$vwl, operand2="")
  substack:
    - set variable vwl, value=$vqT
- set variable vp{, value="3"
- delete all of list lc7
- delete all of list lc;
- delete all of list lc=
- call b] %s %s
- delete all of list ldl
- delete all of list ldm
- delete all of list ldn
- set variable vqK, value="0"
- call b_ %s
- call $

### define cc %s %s %s %s %s %s %s %s — `bQq`
- define cc %s %s %s %s %s %s %s %s
- set variable vx=, value=argument_reporter_string_number(None)
- set variable vx?, value=argument_reporter_string_number(None)
- set variable vx@, value=argument_reporter_string_number(None)
- set variable vx[, value=argument_reporter_string_number(None)
- set variable vx], value=argument_reporter_string_number(None)
- set variable vx^, value=argument_reporter_string_number(None)
- set variable vx_, value=argument_reporter_string_number(None)
- set variable vx`, value=argument_reporter_string_number(None)
- set variable vwy, value=subtract(num1=multiply(num1=subtract(num1=$vx=, num2=$vx?), num2=subtract(num1=$vx@, num2=$vx[)), num2=multiply(num1=subtract(num1=$vx], num2=$vx[), num2=subtract(num1=$vx^, num2=$vx?)))
- set variable vwz, value=subtract(num1=multiply(num1=subtract(num1=$vx_, num2=$vx=), num2=subtract(num1=$vx@, num2=$vx])), num2=multiply(num1=subtract(num1=$vx`, num2=$vx]), num2=subtract(num1=$vx^, num2=$vx=)))
- set variable vwA, value=subtract(num1=multiply(num1=subtract(num1=$vx?, num2=$vx_), num2=subtract(num1=$vx@, num2=$vx`)), num2=multiply(num1=subtract(num1=$vx[, num2=$vx`), num2=subtract(num1=$vx^, num2=$vx_)))
- if condition=or(operand1=and(operand1=and(operand1=not(operand=less than(operand1=$vwy, operand2="0")), operand2=not(operand=less than(operand1=$vwz, operand2="0"))), operand2=not(operand=less than(operand1=$vwA, operand2="0"))), operand2=and(operand1=and(operand1=not(operand=greater than(operand1=$vwy, operand2="0")), operand2=not(operand=greater than(operand1=$vwz, operand2="0"))), operand2=not(operand=greater than(operand1=$vwA, operand2="0"))))
  substack:
    - set variable vw-, value="1"
    - stop None
- set variable vw-, value="0"
- stop None

### define cd %s %s %s %s — `bQz`
- define cd %s %s %s %s
- set variable vx{, value=argument_reporter_string_number(None)
- set variable vx|, value=argument_reporter_string_number(None)
- set variable vx}, value=argument_reporter_string_number(None)
- set variable vx~, value=argument_reporter_string_number(None)
- set variable vwB, value=subtract(num1="-0.3", num2=multiply(num1=$vx{, num2="0.03"))
- call cb
- set variable vtQ, value="1"
- repeat times=subtract(num1=add(num1=math function(None, num=divide(num1=data_lengthoflist(ld4), num2="3")), num2="1"), num2="1")
  substack:
    - set variable vwC, value=data_itemoflist(ld4, index=subtract(num1=multiply(num1=$vtQ, num2="3"), num2="2"))
    - set variable vwD, value=data_itemoflist(ld4, index=subtract(num1=multiply(num1=$vtQ, num2="3"), num2="1"))
    - set variable vwE, value=data_itemoflist(ld4, index=multiply(num1=$vtQ, num2="3"))
    - call b~ %s %s %s %s %s %s %s %s %s %s %s %s %s
    - call b~ %s %s %s %s %s %s %s %s %s %s %s %s %s
    - change variable by vtQ, value="1"
- set variable vtQ, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ld1), num2="1"), num2="1")
  substack:
    - set variable vwF, value=add(num1=$vtQ, num2="1")
    - if condition=greater than(operand1=$vwF, operand2=data_lengthoflist(ld1))
      substack:
        - set variable vwF, value="1"
    - call ce %s %s %s %s %s %s %s %s %s
    - change variable by vtQ, value="1"

### define cj %s — `bR#`
- define cj %s
- call {
- set variable vbA, value="costume"
- set variable vbB, value=argument_reporter_string_number(None)
- set variable vbv, value="sprites"
- broadcast broadcast_input=broadcast("@ui tab")

### define ci %s — `bRT`
- define ci %s
- delete all of list ldo
- add to list ldo, item="B"
- set variable vwQ, value=add(num1=argument_reporter_string_number(None), num2="1")
- repeat times=data_itemoflist(ldk, index=argument_reporter_string_number(None))
  substack:
    - set variable vwR, value=data_itemoflist(ldk, index=$vwQ)
    - add to list ldo, item=$vwR
    - change variable by vwQ, value="1"
    - repeat times=multiply(num1=$vwR, num2="3")
      substack:
        - add to list ldo, item=data_itemoflist(ldk, index=$vwQ)
        - change variable by vwQ, value="1"
- call ch %s

### define ch %s — `bRw`
- define ch %s
- set variable vsI, value="2"
- set variable vsJ, value="0"
- repeat times="180"
  substack:
    - set variable vwL, value=data_itemoflist(ldo, index=$vsI)
    - change variable by vsI, value="1"
    - repeat times=$vwL
      substack:
        - if condition=equals(operand1=operator_mod(num1=$vsJ, num2=argument_reporter_string_number(None)), operand2="0")
          substack:
            - call cf %s
            - set variable vwJ, value="1"
            - set variable vwM, value=divide(num1=subtract(num1=multiply(num1=data_itemoflist(ldo, index=$vsI), num2="2"), num2="240"), num2=$vqU)
            - set variable vwN, value=divide(num1=subtract(num1=multiply(num1=data_itemoflist(ldo, index=add(num1=$vsI, num2="1")), num2="2"), num2="240"), num2=$vqU)
            - set variable vwO, value=divide(num1=subtract(num1="180", num2=multiply(num1=add(num1=$vsJ, num2=argument_reporter_string_number(None)), num2="2")), num2=$vqU)
            - set variable vwP, value=divide(num1=subtract(num1="180", num2=multiply(num1=$vsJ, num2="2")), num2=$vqU)
            - call ca %s %s %s %s %s %s %s %s %s
        - change variable by vsI, value="3"
    - change variable by vsJ, value="1"

### define a %s %s — `bb?`
- define a %s %s
- set variable vw., value=argument_reporter_string_number(None)
- set variable vw/, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vw., operand2="0")
  substack:
    - set variable vwS, value=math function(None, num=divide(num1=$vw/, num2=$vw.))
    - stop None
- if condition=less than(operand1=$vw., operand2="0")
  substack:
    - if condition=less than(operand1=$vw/, operand2="0")
      substack:
        - set variable vwS, value=subtract(num1=math function(None, num=divide(num1=$vw/, num2=$vw.)), num2="180")
        - stop None
    - set variable vwS, value=add(num1=math function(None, num=divide(num1=$vw/, num2=$vw.)), num2="180")
    - stop None
- if condition=greater than(operand1=$vw/, operand2="0")
  substack:
    - set variable vwS, value="90"
    - stop None
- if condition=less than(operand1=$vw/, operand2="0")
  substack:
    - set variable vwS, value="-90"
    - stop None
- set variable vwS, value="0"
- stop None

### define b %s %s %s — `bb}`
- define b %s %s %s
- set variable vw:, value=argument_reporter_string_number(None)
- set variable vqV, value=multiply(num1=operator_mod(num1=argument_reporter_string_number(None), num2="100"), num2="0.06")
- set variable vqW, value=math function(None, num=$vqV)
- set variable vqX, value=subtract(num1=$vqV, num2=$vqW)
- set variable vqY, value=multiply(num1=argument_reporter_string_number(None), num2="2.55")
- set variable vqZ, value=multiply(num1=$vqY, num2=subtract(num1="1", num2=divide(num1=$vw:, num2="100")))
- set variable vq0, value=multiply(num1=$vqY, num2=subtract(num1="1", num2=multiply(num1=divide(num1=$vw:, num2="100"), num2=$vqX)))
- set variable vq1, value=multiply(num1=$vqY, num2=subtract(num1="1", num2=multiply(num1=divide(num1=$vw:, num2="100"), num2=subtract(num1="1", num2=$vqX))))
- if condition=equals(operand1=$vqW, operand2="0")
  substack:
    - set variable vwT, value=add(num1=add(num1=multiply(num1=round(num=$vqY), num2="65536"), num2=multiply(num1=round(num=$vq1), num2="256")), num2=round(num=$vqZ))
    - stop None
- if condition=equals(operand1=$vqW, operand2="1")
  substack:
    - set variable vwT, value=add(num1=add(num1=multiply(num1=round(num=$vq0), num2="65536"), num2=multiply(num1=round(num=$vqY), num2="256")), num2=round(num=$vqZ))
    - stop None
- if condition=equals(operand1=$vqW, operand2="2")
  substack:
    - set variable vwT, value=add(num1=add(num1=multiply(num1=round(num=$vqZ), num2="65536"), num2=multiply(num1=round(num=$vqY), num2="256")), num2=round(num=$vq1))
    - stop None
- if condition=equals(operand1=$vqW, operand2="3")
  substack:
    - set variable vwT, value=add(num1=add(num1=multiply(num1=round(num=$vqZ), num2="65536"), num2=multiply(num1=round(num=$vq0), num2="256")), num2=round(num=$vqY))
    - stop None
- if condition=equals(operand1=$vqW, operand2="4")
  substack:
    - set variable vwT, value=add(num1=add(num1=multiply(num1=round(num=$vq1), num2="65536"), num2=multiply(num1=round(num=$vqZ), num2="256")), num2=round(num=$vqY))
    - stop None
- set variable vwT, value=add(num1=add(num1=multiply(num1=round(num=$vqY), num2="65536"), num2=multiply(num1=round(num=$vqZ), num2="256")), num2=round(num=$vq0))
- stop None

### define f %s %s — `bc!`
- define f %s %s
- set variable vw=, value=argument_reporter_string_number(None)
- set variable vw?, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vw=, operand2=$vw?)
  substack:
    - set variable vq!, value=$vw?
    - repeat times=subtract(num1=$vw=, num2=$vw?)
      substack:
        - call e %s %s %s %s
        - change variable by vq!, value="1"
    - call e %s %s %s %s

### define g %s %s — `bc)`
- define g %s %s
- set variable vw@, value=argument_reporter_string_number(None)
- delete all of list lc{
- delete all of list lc|
- delete all of list lc}
- delete all of list lc~
- set variable vq#, value=$vw@
- set variable vq$, value=$vw@
- repeat times=argument_reporter_string_number(None)
  substack:
    - if condition=equals(operand1=data_itemoflist(lc;, index=$vq$), operand2="B")
      substack:
        - call f %s %s
        - set variable vq#, value=add(num1=$vq$, num2="1")
    - change variable by vq$, value="1"
- call f %s %s

### define d %s %s %s %s %s %s %s — `bcV`
- define d %s %s %s %s %s %s %s
- add to list lc?, item=argument_reporter_string_number(None)
- add to list lc@, item=argument_reporter_string_number(None)
- add to list lc[, item=argument_reporter_string_number(None)
- add to list lc], item=argument_reporter_string_number(None)
- add to list lc^, item=argument_reporter_string_number(None)
- add to list lc_, item=argument_reporter_string_number(None)
- add to list lc`, item=argument_reporter_string_number(None)

### define e %s %s %s %s — `bcX`
- define e %s %s %s %s
- if condition=not(operand=equals(operand1=argument_reporter_string_number(None), operand2=argument_reporter_string_number(None)))
  substack:
    - add to list lc{, item=argument_reporter_string_number(None)
    - add to list lc|, item=argument_reporter_string_number(None)
    - add to list lc}, item=argument_reporter_string_number(None)
    - add to list lc~, item=argument_reporter_string_number(None)

### define h %s %s — `bc[`
- define h %s %s
- set variable vw[, value=argument_reporter_string_number(None)
- if condition=equals(operand1=data_lengthoflist(lc|), operand2="0")
  substack:
    - stop None
- set variable vq%, value="99999"
- set variable vq(, value="-99999"
- set variable vq), value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc|), num2="1"), num2="1")
  substack:
    - set variable vyi, value=data_itemoflist(lc~, index=$vq))
    - set variable vyj, value=data_itemoflist(lc|, index=$vq))
    - if condition=less than(operand1=$vyi, operand2=$vyj)
      substack:
        - set variable vyj, value=$vyi
    - set variable vyh, value=$vyj
    - set variable vyk, value=$vq%
    - if condition=less than(operand1=$vyh, operand2=$vyk)
      substack:
        - set variable vyk, value=$vyh
    - set variable vq%, value=$vyk
    - set variable vyi, value=data_itemoflist(lc~, index=$vq))
    - set variable vyj, value=data_itemoflist(lc|, index=$vq))
    - if condition=greater than(operand1=$vyi, operand2=$vyj)
      substack:
        - set variable vyj, value=$vyi
    - set variable vyh, value=$vyj
    - set variable vyk, value=$vq(
    - if condition=greater than(operand1=$vyh, operand2=$vyk)
      substack:
        - set variable vyk, value=$vyh
    - set variable vq(, value=$vyk
    - change variable by vq), value="1"
- set variable vq*, value=add(num1=$vq%, num2=divide(num1=$vw[, num2="2"))
- repeat until condition=not(operand=less than(operand1=$vq*, operand2=$vq())
  substack:
    - delete all of list lda
    - set variable vq), value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc|), num2="1"), num2="1")
      substack:
        - set variable vq,, value=data_itemoflist(lc|, index=$vq))
        - set variable vq-, value=data_itemoflist(lc~, index=$vq))
        - if condition=or(operand1=and(operand1=not(operand=greater than(operand1=$vq,, operand2=$vq*)), operand2=less than(operand1=$vq*, operand2=$vq-)), operand2=and(operand1=not(operand=greater than(operand1=$vq-, operand2=$vq*)), operand2=less than(operand1=$vq*, operand2=$vq,)))
          substack:
            - set variable vq., value=add(num1=data_itemoflist(lc{, index=$vq)), num2=divide(num1=multiply(num1=subtract(num1=$vq*, num2=$vq,), num2=subtract(num1=data_itemoflist(lc}, index=$vq)), num2=data_itemoflist(lc{, index=$vq)))), num2=subtract(num1=$vq-, num2=$vq,)))
            - set variable vq/, value=add(num1=data_lengthoflist(lda), num2="1")
            - repeat until condition=not(operand=and(operand1=greater than(operand1=$vq/, operand2="1"), operand2=greater than(operand1=data_itemoflist(lda, index=subtract(num1=$vq/, num2="1")), operand2=$vq.)))
              substack:
                - change variable by vq/, value="-1"
            - insert into list lda, index=$vq/, item=$vq.
        - change variable by vq), value="1"
    - set variable vq+, value="1"
    - repeat until condition=not(operand=less than(operand1=$vq+, operand2=data_lengthoflist(lda)))
      substack:
        - call d %s %s %s %s %s %s %s
        - change variable by vq+, value="2"
    - change variable by vq*, value=$vw[

### define c %s — `bcv`
- define c %s
- set variable vw;, value=argument_reporter_string_number(None)
- set variable vq2, value=operator_mod(num1=math function(None, num=divide(num1=$vw;, num2="65536")), num2="256")
- set variable vq3, value=operator_mod(num1=math function(None, num=divide(num1=$vw;, num2="256")), num2="256")
- set variable vq4, value=operator_mod(num1=$vw;, num2="256")
- set variable vB, value=$vq2
- if condition=greater than(operand1=$vq3, operand2=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1")))
  substack:
    - set variable vB, value=$vq3
- set variable vyg, value=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
- if condition=greater than(operand1=$vq4, operand2=$vyg)
  substack:
    - set variable vyg, value=$vq4
- set variable vq5, value=$vyg
- set variable vB, value=$vq2
- if condition=less than(operand1=$vq3, operand2=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1")))
  substack:
    - set variable vB, value=$vq3
- set variable vyg, value=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
- if condition=less than(operand1=$vq4, operand2=$vyg)
  substack:
    - set variable vyg, value=$vq4
- set variable vq6, value=$vyg
- set variable vq7, value=divide(num1=$vq5, num2="2.55")
- set variable vq8, value="0"
- if condition=greater than(operand1=$vq5, operand2="0")
  substack:
    - set variable vq8, value=multiply(num1=divide(num1=subtract(num1=$vq5, num2=$vq6), num2=$vq5), num2="100")
- set variable vq9, value="0"
- if condition=greater than(operand1=$vq5, operand2=$vq6)
  substack:
    - if / else condition=equals(operand1=$vq5, operand2=$vq2)
      substack:
        - set variable vq9, value=divide(num1=subtract(num1=$vq3, num2=$vq4), num2=subtract(num1=$vq5, num2=$vq6))
      substack2:
        - if / else condition=equals(operand1=$vq5, operand2=$vq3)
          substack:
            - set variable vq9, value=add(num1="2", num2=divide(num1=subtract(num1=$vq4, num2=$vq2), num2=subtract(num1=$vq5, num2=$vq6)))
          substack2:
            - set variable vq9, value=add(num1="4", num2=divide(num1=subtract(num1=$vq2, num2=$vq3), num2=subtract(num1=$vq5, num2=$vq6)))
    - set variable vq9, value=divide(num1=operator_mod(num1=add(num1=multiply(num1=$vq9, num2="60"), num2="360"), num2="360"), num2="3.6")

### define l — `bd@`
- define l
- delete all of list lc{
- delete all of list lc|
- delete all of list lc}
- delete all of list lc~
- set variable vrd, value="1"
- set variable vre, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldb), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(ldb, index=$vre), operand2="B")
      substack:
        - if condition=greater than(operand1=subtract(num1=$vre, num2="1"), operand2=$vrd)
          substack:
            - set variable vrf, value=$vrd
            - repeat times=subtract(num1=subtract(num1=$vre, num2="1"), num2=$vrd)
              substack:
                - call e %s %s %s %s
                - change variable by vrf, value="1"
            - call e %s %s %s %s
        - set variable vrd, value=add(num1=$vre, num2="1")
    - change variable by vre, value="1"

### define j %s %s %s %s %s — `bdB`
- define j %s %s %s %s %s
- set variable vw^, value=argument_reporter_string_number(None)
- set variable vw_, value=argument_reporter_string_number(None)
- set variable vw`, value=argument_reporter_string_number(None)
- set variable vw{, value=argument_reporter_string_number(None)
- if condition=equals(operand1=$vw^, operand2=$vw_)
  substack:
    - call d %s %s %s %s %s %s %s
- if condition=greater than(operand1=$vw^, operand2=$vw_)
  substack:
    - set variable vq=, value=$vw_
    - repeat times=subtract(num1=$vw^, num2=$vw_)
      substack:
        - call d %s %s %s %s %s %s %s
        - change variable by vq=, value="1"
    - if condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
      substack:
        - call d %s %s %s %s %s %s %s

### define k %s — `bdG`
- define k %s
- set variable vw|, value=argument_reporter_string_number(None)
- delete all of list ldb
- delete all of list ldc
- set variable vq?, value=data_itemoflist(lc#, index=$vw|)
- set variable vq@, value=data_itemoflist(lc;, index=$vq?)
- set variable vq[, value=data_itemoflist(lc=, index=$vq?)
- set variable vq], value=subtract(num1=data_itemoflist(lc;, index=add(num1=$vq?, num2="1")), num2=$vq@)
- set variable vq^, value=subtract(num1=data_itemoflist(lc=, index=add(num1=$vq?, num2="1")), num2=$vq[)
- set variable vq_, value=subtract(num1=data_itemoflist(lc;, index=add(num1=$vq?, num2="2")), num2=$vq@)
- set variable vq`, value=subtract(num1=data_itemoflist(lc=, index=add(num1=$vq?, num2="2")), num2=$vq[)
- set variable vq{, value="0"
- set variable vq|, value=data_itemoflist(lc(, index=$vw|)
- set variable vq}, value="1"
- repeat times=subtract(num1=add(num1=text length(string=$vq|), num2="1"), num2="1")
  substack:
    - switch costume costume=looks_costume(None)
    - switch costume costume=letter of text(letter=$vq}, string=$vq|)
    - set variable vq~, value=subtract(num1=add(num1=multiply(num1=subtract(num1=data_itemoflist(lc), index=$vw|), num2="1"), num2="95"), num2=looks_costumenumbername(None)), num2="1")
    - if condition=less than(operand1=looks_costumenumbername(None), operand2="2")
      substack:
        - set variable vq~, value=add(num1=multiply(num1=subtract(num1=data_itemoflist(lc), index=$vw|), num2="1"), num2="95"), num2="1")
    - set variable vra, value=data_itemoflist(lcS, index=$vq~)
    - repeat times=data_itemoflist(lcT, index=$vq~)
      substack:
        - if / else condition=equals(operand1=data_itemoflist(lcV, index=$vra), operand2="B")
          substack:
            - add to list ldb, item="B"
            - add to list ldc, item="B"
          substack2:
            - set variable vrb, value=add(num1=divide(num1=data_itemoflist(lcV, index=$vra), num2="1000"), num2=$vq{)
            - set variable vrc, value=divide(num1=data_itemoflist(lcW, index=$vra), num2="1000")
            - add to list ldb, item=add(num1=add(num1=$vq@, num2=multiply(num1=$vrb, num2=$vq])), num2=multiply(num1=$vrc, num2=$vq_))
            - add to list ldc, item=add(num1=add(num1=$vq[, num2=multiply(num1=$vrb, num2=$vq^)), num2=multiply(num1=$vrc, num2=$vq`))
        - change variable by vra, value="1"
    - add to list ldb, item="B"
    - add to list ldc, item="B"
    - change variable by vq{, value=data_itemoflist(lcU, index=$vq~)
    - change variable by vq}, value="1"
- switch costume costume=looks_costume(None)

### define i %s %s %s %s %s — `bdu`
- define i %s %s %s %s %s
- set variable vw], value=argument_reporter_string_number(None)
- set variable vq:, value=$vw]
- set variable vq;, value=$vw]
- repeat times=argument_reporter_string_number(None)
  substack:
    - if condition=equals(operand1=data_itemoflist(lc;, index=$vq;), operand2="B")
      substack:
        - call j %s %s %s %s %s
        - set variable vq:, value=add(num1=$vq;, num2="1")
    - change variable by vq;, value="1"
- call j %s %s %s %s %s

### define n %s — `beV`
- define n %s
- set variable vw}, value=argument_reporter_string_number(None)
- set variable vri, value="99999"
- set variable vrj, value="99999"
- set variable vrk, value="-99999"
- set variable vrl, value="-99999"
- set variable vrm, value=data_itemoflist(lc+, index=$vw})
- repeat times=subtract(num1=add(num1=data_itemoflist(lc+, index=$vw}), num2=data_itemoflist(lc,, index=$vw})), num2=data_itemoflist(lc+, index=$vw}))
  substack:
    - set variable vrn, value=divide(num1=data_itemoflist(lc`, index=$vrm), num2="2")
    - set variable vym, value=data_itemoflist(lc^, index=$vrm)
    - set variable vyn, value=data_itemoflist(lc[, index=$vrm)
    - if condition=less than(operand1=$vym, operand2=$vyn)
      substack:
        - set variable vyn, value=$vym
    - set variable vyl, value=subtract(num1=$vyn, num2=$vrn)
    - set variable vyo, value=$vri
    - if condition=less than(operand1=$vyl, operand2=$vyo)
      substack:
        - set variable vyo, value=$vyl
    - set variable vri, value=$vyo
    - set variable vym, value=data_itemoflist(lc^, index=$vrm)
    - set variable vyn, value=data_itemoflist(lc[, index=$vrm)
    - if condition=greater than(operand1=$vym, operand2=$vyn)
      substack:
        - set variable vyn, value=$vym
    - set variable vyl, value=add(num1=$vyn, num2=$vrn)
    - set variable vyo, value=$vrk
    - if condition=greater than(operand1=$vyl, operand2=$vyo)
      substack:
        - set variable vyo, value=$vyl
    - set variable vrk, value=$vyo
    - set variable vym, value=data_itemoflist(lc_, index=$vrm)
    - set variable vyn, value=data_itemoflist(lc], index=$vrm)
    - if condition=less than(operand1=$vym, operand2=$vyn)
      substack:
        - set variable vyn, value=$vym
    - set variable vyl, value=subtract(num1=$vyn, num2=$vrn)
    - set variable vyo, value=$vrj
    - if condition=less than(operand1=$vyl, operand2=$vyo)
      substack:
        - set variable vyo, value=$vyl
    - set variable vrj, value=$vyo
    - set variable vym, value=data_itemoflist(lc_, index=$vrm)
    - set variable vyn, value=data_itemoflist(lc], index=$vrm)
    - if condition=greater than(operand1=$vym, operand2=$vyn)
      substack:
        - set variable vyn, value=$vym
    - set variable vyl, value=add(num1=$vyn, num2=$vrn)
    - set variable vyo, value=$vrl
    - if condition=greater than(operand1=$vyl, operand2=$vyo)
      substack:
        - set variable vyo, value=$vyl
    - set variable vrl, value=$vyo
    - change variable by vrm, value="1"
- if condition=or(operand1=equals(operand1=data_itemoflist(lc7, index=$vw}), operand2="text"), operand2=equals(operand1=data_itemoflist(lc7, index=$vw}), operand2="img"))
  substack:
    - set variable vro, value=data_itemoflist(lc#, index=$vw})
    - repeat times=subtract(num1=add(num1=data_itemoflist(lc#, index=$vw}), num2="3"), num2=data_itemoflist(lc#, index=$vw}))
      substack:
        - set variable vyl, value=data_itemoflist(lc;, index=$vro)
        - set variable vym, value=$vri
        - if condition=less than(operand1=$vyl, operand2=$vym)
          substack:
            - set variable vym, value=$vyl
        - set variable vri, value=$vym
        - set variable vyl, value=data_itemoflist(lc;, index=$vro)
        - set variable vym, value=$vrk
        - if condition=greater than(operand1=$vyl, operand2=$vym)
          substack:
            - set variable vym, value=$vyl
        - set variable vrk, value=$vym
        - set variable vyl, value=data_itemoflist(lc=, index=$vro)
        - set variable vym, value=$vrj
        - if condition=less than(operand1=$vyl, operand2=$vym)
          substack:
            - set variable vym, value=$vyl
        - set variable vrj, value=$vym
        - set variable vyl, value=data_itemoflist(lc=, index=$vro)
        - set variable vym, value=$vrl
        - if condition=greater than(operand1=$vyl, operand2=$vym)
          substack:
            - set variable vym, value=$vyl
        - set variable vrl, value=$vym
        - change variable by vro, value="1"
- if condition=greater than(operand1=$vri, operand2=$vrk)
  substack:
    - set variable vrp, value=data_itemoflist(lc;, index=data_itemoflist(lc#, index=$vw}))
    - set variable vrq, value=data_itemoflist(lc=, index=data_itemoflist(lc#, index=$vw}))
    - set variable vri, value=subtract(num1=$vrp, num2="2")
    - set variable vrk, value=add(num1=$vrp, num2="2")
    - set variable vrj, value=subtract(num1=$vrq, num2="2")
    - set variable vrl, value=add(num1=$vrq, num2="2")
- replace list item lc-, index=$vw}, item=$vri
- replace list item lc., index=$vw}, item=$vrj
- replace list item lc/, index=$vw}, item=$vrk
- replace list item lc:, index=$vw}, item=$vrl

### define m %s — `bei`
- define m %s
- if condition=and(operand1=greater than(operand1=data_itemoflist(lc,, index=argument_reporter_string_number(None)), operand2="0"), operand2=equals(operand1=subtract(num1=add(num1=data_itemoflist(lc+, index=argument_reporter_string_number(None)), num2=data_itemoflist(lc,, index=argument_reporter_string_number(None))), num2="1"), operand2=data_lengthoflist(lc?)))
  substack:
    - repeat times=data_itemoflist(lc,, index=argument_reporter_string_number(None))
      substack:
        - delete item from list lc?, index=data_lengthoflist(lc?)
        - delete item from list lc@, index=data_lengthoflist(lc@)
        - delete item from list lc[, index=data_lengthoflist(lc[)
        - delete item from list lc], index=data_lengthoflist(lc])
        - delete item from list lc^, index=data_lengthoflist(lc^)
        - delete item from list lc_, index=data_lengthoflist(lc_)
        - delete item from list lc`, index=data_lengthoflist(lc`)
- if condition=greater than(operand1=data_lengthoflist(lc?), operand2="120000")
  substack:
    - call o
- set variable vrg, value=add(num1=data_lengthoflist(lc?), num2="1")
- set variable vrh, value=data_itemoflist(lc7, index=argument_reporter_string_number(None))
- if / else condition=equals(operand1=$vrh, operand2="poly")
  substack:
    - call g %s %s
    - if condition=not(operand=equals(operand1=data_itemoflist(lc8, index=argument_reporter_string_number(None)), operand2="-1"))
      substack:
        - call h %s %s
    - if condition=and(operand1=not(operand=equals(operand1=data_itemoflist(lc9, index=argument_reporter_string_number(None)), operand2="-1")), operand2=greater than(operand1=data_itemoflist(lc!, index=argument_reporter_string_number(None)), operand2="0"))
      substack:
        - call i %s %s %s %s %s
  substack2:
    - if / else condition=equals(operand1=$vrh, operand2="line")
      substack:
        - call i %s %s %s %s %s
      substack2:
        - if / else condition=equals(operand1=$vrh, operand2="text")
          substack:
            - call k %s
            - call l
            - call h %s %s
          substack2:
            - if condition=equals(operand1=$vrh, operand2="img")
              substack:
                - call 8 %s
- replace list item lc+, index=argument_reporter_string_number(None), item=$vrg
- replace list item lc,, index=argument_reporter_string_number(None), item=subtract(num1=add(num1=data_lengthoflist(lc?), num2="1"), num2=$vrg)
- call n %s

### define u — `bf@`
- define u
- set variable vru, value="0"
- set variable vrv, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
  substack:
    - change variable by vru, value=data_itemoflist(lc*, index=$vrv)
    - change variable by vrv, value="1"
- set variable vwU, value=$vru
- stop None

### define r %s %s — `bfF`
- define r %s %s
- add to list lc;, item=argument_reporter_string_number(None)
- add to list lc=, item=argument_reporter_string_number(None)
- replace list item lc$, index=data_lengthoflist(lc$), item=add(num1=data_itemoflist(lc$, index=data_lengthoflist(lc$)), num2="1")

### define s %s — `bfI`
- define s %s
- set variable vw~, value=argument_reporter_string_number(None)
- delete item from list lc7, index=$vw~
- delete item from list lc8, index=$vw~
- delete item from list lc9, index=$vw~
- delete item from list lc!, index=$vw~
- delete item from list lc#, index=$vw~
- delete item from list lc$, index=$vw~
- delete item from list lc%, index=$vw~
- delete item from list lc(, index=$vw~
- delete item from list lc), index=$vw~
- delete item from list lc*, index=$vw~
- delete item from list lc+, index=$vw~
- delete item from list lc,, index=$vw~
- delete item from list lc-, index=$vw~
- delete item from list lc., index=$vw~
- delete item from list lc/, index=$vw~
- delete item from list lc:, index=$vw~

### define t %s %s — `bfZ`
- define t %s %s
- set variable vxa, value=argument_reporter_string_number(None)
- set variable vxb, value=argument_reporter_string_number(None)
- set variable vrt, value=data_itemoflist(lc7, index=$vxa)
- replace list item lc7, index=$vxa, item=data_itemoflist(lc7, index=$vxb)
- replace list item lc7, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc8, index=$vxa)
- replace list item lc8, index=$vxa, item=data_itemoflist(lc8, index=$vxb)
- replace list item lc8, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc9, index=$vxa)
- replace list item lc9, index=$vxa, item=data_itemoflist(lc9, index=$vxb)
- replace list item lc9, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc!, index=$vxa)
- replace list item lc!, index=$vxa, item=data_itemoflist(lc!, index=$vxb)
- replace list item lc!, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc#, index=$vxa)
- replace list item lc#, index=$vxa, item=data_itemoflist(lc#, index=$vxb)
- replace list item lc#, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc$, index=$vxa)
- replace list item lc$, index=$vxa, item=data_itemoflist(lc$, index=$vxb)
- replace list item lc$, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc%, index=$vxa)
- replace list item lc%, index=$vxa, item=data_itemoflist(lc%, index=$vxb)
- replace list item lc%, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc(, index=$vxa)
- replace list item lc(, index=$vxa, item=data_itemoflist(lc(, index=$vxb)
- replace list item lc(, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc), index=$vxa)
- replace list item lc), index=$vxa, item=data_itemoflist(lc), index=$vxb)
- replace list item lc), index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc*, index=$vxa)
- replace list item lc*, index=$vxa, item=data_itemoflist(lc*, index=$vxb)
- replace list item lc*, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc+, index=$vxa)
- replace list item lc+, index=$vxa, item=data_itemoflist(lc+, index=$vxb)
- replace list item lc+, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc,, index=$vxa)
- replace list item lc,, index=$vxa, item=data_itemoflist(lc,, index=$vxb)
- replace list item lc,, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc-, index=$vxa)
- replace list item lc-, index=$vxa, item=data_itemoflist(lc-, index=$vxb)
- replace list item lc-, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc., index=$vxa)
- replace list item lc., index=$vxa, item=data_itemoflist(lc., index=$vxb)
- replace list item lc., index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc/, index=$vxa)
- replace list item lc/, index=$vxa, item=data_itemoflist(lc/, index=$vxb)
- replace list item lc/, index=$vxb, item=$vrt
- set variable vrt, value=data_itemoflist(lc:, index=$vxa)
- replace list item lc:, index=$vxa, item=data_itemoflist(lc:, index=$vxb)
- replace list item lc:, index=$vxb, item=$vrt

### define o — `bfc`
- define o
- delete all of list lc?
- delete all of list lc@
- delete all of list lc[
- delete all of list lc]
- delete all of list lc^
- delete all of list lc_
- delete all of list lc`
- if / else condition=equals(operand1=$vp{, operand2="b")
  substack:
    - set variable vrr, value="0"
    - repeat times="180"
      substack:
        - call N %s
        - change variable by vrr, value="1"
  substack2:
    - set variable vrs, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc7), num2="1"), num2="1")
      substack:
        - call m %s
        - change variable by vrs, value="1"

### define p — `bfr`
- define p
- if condition=greater than(operand1=data_lengthoflist(lc?), operand2="40000")
  substack:
    - call o

### define q %s %s %s %s — `bft`
- define q %s %s %s %s
- add to list lc7, item=argument_reporter_string_number(None)
- add to list lc8, item=argument_reporter_string_number(None)
- add to list lc9, item=argument_reporter_string_number(None)
- add to list lc!, item=argument_reporter_string_number(None)
- add to list lc#, item=add(num1=data_lengthoflist(lc;), num2="1")
- add to list lc$, item="0"
- add to list lc%, item="0"
- add to list lc(, item=""
- add to list lc), item=$vqe
- add to list lc*, item="0"
- add to list lc+, item="1"
- add to list lc,, item="0"
- add to list lc-, item="0"
- add to list lc., item="0"
- add to list lc/, item="0"
- add to list lc:, item="0"

### define v — `bf{`
- define v
- set variable vrw, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
  substack:
    - replace list item lc*, index=$vrw, item="0"
    - change variable by vrw, value="1"

### define z — `bgL`
- define z
- set variable vqm, value="1"
- set variable vqn, value="0"
- set variable vqo, value="0"
- set variable vqp, value="1"
- set variable vqq, value="0"
- set variable vqr, value="0"
- set variable vqs, value="0"

### define A %s %s — `bgS`
- define A %s %s
- set variable vxd, value=argument_reporter_string_number(None)
- set variable vrG, value=data_itemoflist(lc+, index=$vxd)
- repeat times=subtract(num1=add(num1=data_itemoflist(lc+, index=$vxd), num2=data_itemoflist(lc,, index=$vxd)), num2=data_itemoflist(lc+, index=$vxd))
  substack:
    - pen setPenColorToColor color=data_itemoflist(lc@, index=$vrG)
    - set variable vrH, value=data_itemoflist(lc[, index=$vrG)
    - set variable vrI, value=data_itemoflist(lc], index=$vrG)
    - set variable vrJ, value=data_itemoflist(lc^, index=$vrG)
    - set variable vrK, value=data_itemoflist(lc_, index=$vrG)
    - set variable vrL, value=multiply(num1=data_itemoflist(lc`, index=$vrG), num2=$vp|)
    - if condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
      substack:
        - set variable vrM, value=$vrH
        - set variable vrH, value=add(num1=add(num1=multiply(num1=$vqm, num2=$vrM), num2=multiply(num1=$vqn, num2=$vrI)), num2=$vqq)
        - set variable vrI, value=add(num1=add(num1=multiply(num1=$vqo, num2=$vrM), num2=multiply(num1=$vqp, num2=$vrI)), num2=$vqr)
        - set variable vrM, value=$vrJ
        - set variable vrJ, value=add(num1=add(num1=multiply(num1=$vqm, num2=$vrM), num2=multiply(num1=$vqn, num2=$vrK)), num2=$vqq)
        - set variable vrK, value=add(num1=add(num1=multiply(num1=$vqo, num2=$vrM), num2=multiply(num1=$vqp, num2=$vrK)), num2=$vqr)
        - set variable vrL, value=multiply(num1=$vrL, num2=math function(None, num=math function(None, num=subtract(num1=multiply(num1=$vqm, num2=$vqp), num2=multiply(num1=$vqn, num2=$vqo)))))
    - set variable vrH, value=add(num1=$vp}, num2=multiply(num1=$vrH, num2=$vp|))
    - set variable vrI, value=add(num1=$vp~, num2=multiply(num1=$vrI, num2=$vp|))
    - set variable vrJ, value=add(num1=$vp}, num2=multiply(num1=$vrJ, num2=$vp|))
    - set variable vrK, value=add(num1=$vp~, num2=multiply(num1=$vrK, num2=$vp|))
    - if condition=equals(operand1=data_itemoflist(lc?, index=$vrG), operand2="1")
      substack:
        - change variable by vrL, value="0.8"
        - if condition=equals(operand1=argument_reporter_string_number(None), operand2="0")
          substack:
            - set variable vrN, value=divide(num1=$vrL, num2="2")
            - if / else condition=greater than(operand1=subtract(num1=$vrJ, num2=$vrH), operand2=$vrL)
              substack:
                - change variable by vrH, value=$vrN
                - change variable by vrJ, value=subtract(num1="0", num2=$vrN)
              substack2:
                - set variable vrH, value=divide(num1=add(num1=$vrH, num2=$vrJ), num2="2")
                - set variable vrJ, value=$vrH
    - pen setPenSizeTo size=$vrL
    - go to x/y x=$vrH, y=$vrI
    - pen down
    - go to x/y x=$vrJ, y=$vrK
    - pen up
    - change variable by vrG, value="1"

### define w %s — `bgb`
- define w %s
- set variable vxc, value=argument_reporter_string_number(None)
- replace list item lc*, index=$vxc, item="1"
- if condition=greater than(operand1=data_itemoflist(lc%, index=$vxc), operand2="0")
  substack:
    - set variable vrx, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
      substack:
        - if condition=equals(operand1=data_itemoflist(lc%, index=$vrx), operand2=data_itemoflist(lc%, index=$vxc))
          substack:
            - replace list item lc*, index=$vrx, item="1"
        - change variable by vrx, value="1"

### define x — `bgi`
- define x
- set variable vry, value="99999"
- set variable vrz, value="99999"
- set variable vrA, value="-99999"
- set variable vrB, value="-99999"
- set variable vrC, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lc*, index=$vrC), operand2="1")
      substack:
        - set variable vyp, value=data_itemoflist(lc-, index=$vrC)
        - set variable vyq, value=$vry
        - if condition=less than(operand1=$vyp, operand2=$vyq)
          substack:
            - set variable vyq, value=$vyp
        - set variable vry, value=$vyq
        - set variable vyp, value=data_itemoflist(lc., index=$vrC)
        - set variable vyq, value=$vrz
        - if condition=less than(operand1=$vyp, operand2=$vyq)
          substack:
            - set variable vyq, value=$vyp
        - set variable vrz, value=$vyq
        - set variable vyp, value=data_itemoflist(lc/, index=$vrC)
        - set variable vyq, value=$vrA
        - if condition=greater than(operand1=$vyp, operand2=$vyq)
          substack:
            - set variable vyq, value=$vyp
        - set variable vrA, value=$vyq
        - set variable vyp, value=data_itemoflist(lc:, index=$vrC)
        - set variable vyq, value=$vrB
        - if condition=greater than(operand1=$vyp, operand2=$vyq)
          substack:
            - set variable vyq, value=$vyp
        - set variable vrB, value=$vyq
    - change variable by vrC, value="1"

### define y — `bgy`
- define y
- set variable vrD, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lc*, index=$vrD), operand2="1")
      substack:
        - set variable vrE, value=data_itemoflist(lc#, index=$vrD)
        - repeat times=data_itemoflist(lc$, index=$vrD)
          substack:
            - if condition=not(operand=equals(operand1=data_itemoflist(lc;, index=$vrE), operand2="B"))
              substack:
                - set variable vrF, value=data_itemoflist(lc;, index=$vrE)
                - replace list item lc;, index=$vrE, item=add(num1=add(num1=multiply(num1=$vqm, num2=$vrF), num2=multiply(num1=$vqn, num2=data_itemoflist(lc=, index=$vrE))), num2=$vqq)
                - replace list item lc=, index=$vrE, item=add(num1=add(num1=multiply(num1=$vqo, num2=$vrF), num2=multiply(num1=$vqp, num2=data_itemoflist(lc=, index=$vrE))), num2=$vqr)
            - change variable by vrE, value="1"
        - call m %s
    - change variable by vrD, value="1"
- call z
- call p

### define B — `bg{`
- define B
- pen up
- pen setPenColorToColor color="12632256"
- pen setPenSizeTo size="1"
- go to x/y x=subtract(num1=$vp}, num2="6"), y=$vp~
- pen down
- go to x/y x=add(num1=$vp}, num2="6"), y=$vp~
- pen up
- go to x/y x=$vp}, y=subtract(num1=$vp~, num2="6")
- pen down
- go to x/y x=$vp}, y=add(num1=$vp~, num2="6")
- pen up
- if condition=not(operand=equals(operand1=data_itemoflist(lbb, index=$vqj), operand2=""))
  substack:
    - call J %s %s %s %s
- if / else condition=equals(operand1=$vp{, operand2="b")
  substack:
    - call Q
  substack2:
    - set variable vrw, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc7), num2="1"), num2="1")
      substack:
        - if / else condition=and(operand1=equals(operand1=$vqs, operand2="1"), operand2=equals(operand1=data_itemoflist(lc*, index=$vrw), operand2="1"))
          substack:
            - call A %s %s
          substack2:
            - call A %s %s
        - change variable by vrw, value="1"

### define D — `bh*`
- define D
- set variable vrU, value="99999"
- set variable vrV, value="99999"
- set variable vrW, value="-99999"
- set variable vrX, value="-99999"
- call E %s %s
- call E %s %s
- call E %s %s
- call E %s %s

### define E %s %s — `bh=`
- define E %s %s
- set variable vrY, value=add(num1=add(num1=multiply(num1=$vqm, num2=argument_reporter_string_number(None)), num2=multiply(num1=$vqn, num2=argument_reporter_string_number(None))), num2=$vqq)
- set variable vrZ, value=add(num1=add(num1=multiply(num1=$vqo, num2=argument_reporter_string_number(None)), num2=multiply(num1=$vqp, num2=argument_reporter_string_number(None))), num2=$vqr)
- set variable vys, value=$vrU
- if condition=less than(operand1=$vrY, operand2=$vys)
  substack:
    - set variable vys, value=$vrY
- set variable vrU, value=$vys
- set variable vys, value=$vrV
- if condition=less than(operand1=$vrZ, operand2=$vys)
  substack:
    - set variable vys, value=$vrZ
- set variable vrV, value=$vys
- set variable vys, value=$vrW
- if condition=greater than(operand1=$vrY, operand2=$vys)
  substack:
    - set variable vys, value=$vrY
- set variable vrW, value=$vys
- set variable vys, value=$vrX
- if condition=greater than(operand1=$vrZ, operand2=$vys)
  substack:
    - set variable vys, value=$vrZ
- set variable vrX, value=$vys

### define C — `bhk`
- define C
- if condition=equals(operand1=$vp{, operand2="b")
  substack:
    - call 7
    - stop None
- call u
- set variable vyr, value=$vwU
- if condition=equals(operand1=$vyr, operand2="0")
  substack:
    - stop None
- call x
- if condition=equals(operand1=$vp`, operand2="reshape")
  substack:
    - call I
    - stop None
- set variable vrO, value=subtract(num1=add(num1=$vp}, num2=multiply(num1=$vry, num2=$vp|)), num2="3")
- set variable vrP, value=subtract(num1=add(num1=$vp~, num2=multiply(num1=$vrz, num2=$vp|)), num2="3")
- set variable vrQ, value=add(num1=add(num1=$vp}, num2=multiply(num1=$vrA, num2=$vp|)), num2="3")
- set variable vrR, value=add(num1=add(num1=$vp~, num2=multiply(num1=$vrB, num2=$vp|)), num2="3")
- if condition=equals(operand1=$vqs, operand2="1")
  substack:
    - call D
    - set variable vrO, value=subtract(num1=add(num1=$vp}, num2=multiply(num1=$vrU, num2=$vp|)), num2="3")
    - set variable vrP, value=subtract(num1=add(num1=$vp~, num2=multiply(num1=$vrV, num2=$vp|)), num2="3")
    - set variable vrQ, value=add(num1=add(num1=$vp}, num2=multiply(num1=$vrW, num2=$vp|)), num2="3")
    - set variable vrR, value=add(num1=add(num1=$vp~, num2=multiply(num1=$vrX, num2=$vp|)), num2="3")
- pen setPenColorToColor color="5019647"
- pen setPenSizeTo size="1"
- call G %s %s %s %s
- if condition=equals(operand1=$vqs, operand2="0")
  substack:
    - set variable vrS, value=divide(num1=add(num1=$vrO, num2=$vrQ), num2="2")
    - set variable vrT, value=divide(num1=add(num1=$vrP, num2=$vrR), num2="2")
    - go to x/y x=$vrS, y=$vrR
    - pen down
    - go to x/y x=$vrS, y=add(num1=$vrR, num2="14")
    - pen up
    - call F %s %s
    - call F %s %s
    - call F %s %s
    - call F %s %s
    - call F %s %s
    - call F %s %s
    - call F %s %s
    - call F %s %s
    - pen setPenColorToColor color="5019647"
    - pen setPenSizeTo size="11"
    - go to x/y x=$vrS, y=add(num1=$vrR, num2="18")
    - pen down
    - pen up
    - pen setPenColorToColor color="#FFFFFF"
    - pen setPenSizeTo size="5"
    - pen down
    - pen up

### define L %s %s — `bi!`
- define L %s %s
- set variable vr7, value="0"
- set variable vr8, value="1"
- repeat times=subtract(num1=add(num1=text length(string=argument_reporter_string_number(None)), num2="1"), num2="1")
  substack:
    - switch costume costume=looks_costume(None)
    - switch costume costume=letter of text(letter=$vr8, string=argument_reporter_string_number(None))
    - change variable by vr7, value=divide(num1=multiply(num1=data_itemoflist(lc5, index=subtract(num1=looks_costumenumbername(None), num2="1")), num2=argument_reporter_string_number(None)), num2="100")
    - change variable by vr8, value="1"
- set variable vwX, value=$vr7
- stop None

### define M — `bi:`
- define M
- delete all of list ldd
- repeat times="43200"
  substack:
    - add to list ldd, item="-1"
- delete all of list lde
- delete all of list ldf
- repeat times="180"
  substack:
    - add to list lde, item="1"
    - add to list ldf, item="0"

### define I — `biA`
- define I
- set variable vr3, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
  substack:
    - if condition=and(operand1=equals(operand1=data_itemoflist(lc*, index=$vr3), operand2="1"), operand2=or(operand1=equals(operand1=data_itemoflist(lc7, index=$vr3), operand2="poly"), operand2=equals(operand1=data_itemoflist(lc7, index=$vr3), operand2="line")))
      substack:
        - set variable vr4, value=data_itemoflist(lc#, index=$vr3)
        - repeat times=data_itemoflist(lc$, index=$vr3)
          substack:
            - if condition=not(operand=equals(operand1=data_itemoflist(lc;, index=$vr4), operand2="B"))
              substack:
                - call F %s %s
            - change variable by vr4, value="1"
    - change variable by vr3, value="1"

### define J %s %s %s %s — `biN`
- define J %s %s %s %s
- switch costume costume=argument_reporter_string_number(None)
- set size size=argument_reporter_string_number(None)
- go to x/y x=argument_reporter_string_number(None), y=argument_reporter_string_number(None)
- stamp

### define K %s %s %s %s %s — `biO`
- define K %s %s %s %s %s
- set size size=argument_reporter_string_number(None)
- if condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
  substack:
    - set effect None, value="100"
- set variable vr5, value=argument_reporter_string_number(None)
- set variable vr6, value="1"
- repeat times=subtract(num1=add(num1=text length(string=argument_reporter_string_number(None)), num2="1"), num2="1")
  substack:
    - switch costume costume=looks_costume(None)
    - switch costume costume=letter of text(letter=$vr6, string=argument_reporter_string_number(None))
    - go to x/y x=$vr5, y=argument_reporter_string_number(None)
    - stamp
    - change variable by vr5, value=divide(num1=multiply(num1=data_itemoflist(lc5, index=subtract(num1=looks_costumenumbername(None), num2="1")), num2=argument_reporter_string_number(None)), num2="100")
    - change variable by vr6, value="1"
- if condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
  substack:
    - set effect None, value="0"
- set size size="100"

### define N %s — `bi]`
- define N %s
- set variable vxm, value=argument_reporter_string_number(None)
- set variable vr9, value=subtract(num1="179", num2=multiply(num1="2", num2=$vxm))
- set variable vr!, value=add(num1=multiply(num1=$vxm, num2="240"), num2="1")
- set variable vr#, value="0"
- set variable vr$, value=add(num1=data_lengthoflist(lc?), num2="1")
- repeat until condition=not(operand=less than(operand1=$vr#, operand2="240"))
  substack:
    - set variable vr%, value=data_itemoflist(ldd, index=add(num1=$vr!, num2=$vr#))
    - if / else condition=equals(operand1=$vr%, operand2="-1")
      substack:
        - change variable by vr#, value="1"
      substack2:
        - set variable vr(, value=$vr#
        - repeat until condition=not(operand=and(operand1=less than(operand1=$vr#, operand2="240"), operand2=equals(operand1=data_itemoflist(ldd, index=add(num1=$vr!, num2=$vr#)), operand2=$vr%)))
          substack:
            - change variable by vr#, value="1"
        - call d %s %s %s %s %s %s %s
- replace list item lde, index=add(num1=$vxm, num2="1"), item=$vr$
- replace list item ldf, index=add(num1=$vxm, num2="1"), item=subtract(num1=add(num1=data_lengthoflist(lc?), num2="1"), num2=$vr$)

### define F %s %s — `bic`
- define F %s %s
- pen setPenColorToColor color="5019647"
- pen setPenSizeTo size="8"
- go to x/y x=argument_reporter_string_number(None), y=argument_reporter_string_number(None)
- pen down
- pen up
- pen setPenColorToColor color="#FFFFFF"
- pen setPenSizeTo size="5"
- pen down
- pen up

### define G %s %s %s %s — `bik`
- define G %s %s %s %s
- set variable vxe, value=argument_reporter_string_number(None)
- set variable vxf, value=argument_reporter_string_number(None)
- go to x/y x=$vxe, y=$vxf
- pen down
- go to x/y x=argument_reporter_string_number(None), y=$vxf
- go to x/y x=argument_reporter_string_number(None), y=argument_reporter_string_number(None)
- go to x/y x=$vxe, y=argument_reporter_string_number(None)
- go to x/y x=$vxe, y=$vxf
- pen up

### define H %s %s %s %s %s %s — `bio`
- define H %s %s %s %s %s %s
- set variable vxk, value=argument_reporter_string_number(None)
- set variable vxl, value=argument_reporter_string_number(None)
- pen setPenColorToColor color=argument_reporter_string_number(None)
- pen setPenSizeTo size=multiply(num1=$vxk, num2="2")
- set variable vr2, value=subtract(num1=argument_reporter_string_number(None), num2=$vxk)
- repeat until condition=not(operand=greater than(operand1=$vr2, operand2=add(num1=$vxl, num2=$vxk)))
  substack:
    - go to x/y x=add(num1=argument_reporter_string_number(None), num2=$vxk), y=$vr2
    - pen down
    - go to x/y x=subtract(num1=argument_reporter_string_number(None), num2=$vxk), y=$vr2
    - pen up
    - change variable by vr2, value=subtract(num1="0", num2=$vxk)
- go to x/y x=add(num1=argument_reporter_string_number(None), num2=$vxk), y=add(num1=$vxl, num2=$vxk)
- pen down
- go to x/y x=subtract(num1=argument_reporter_string_number(None), num2=$vxk), y=add(num1=$vxl, num2=$vxk)
- pen up

### define S %s — `bj-`
- define S %s
- set variable vwY, value=math function(None, num=divide(num1=add(num1=argument_reporter_string_number(None), num2="240"), num2="2"))
- stop None

### define T %s — `bj=`
- define T %s
- set variable vwZ, value=math function(None, num=divide(num1=subtract(num1="180", num2=argument_reporter_string_number(None)), num2="2"))
- stop None

### define Q — `bjA`
- define Q
- set variable vr*, value="1"
- repeat times="180"
  substack:
    - set variable vr+, value=data_itemoflist(lde, index=$vr*)
    - repeat times=data_itemoflist(ldf, index=$vr*)
      substack:
        - pen setPenColorToColor color=data_itemoflist(lc@, index=$vr+)
        - set variable vr,, value=add(num1=multiply(num1="2", num2=$vp|), num2="0.8")
        - set variable vr-, value=add(num1=add(num1=$vp}, num2=multiply(num1=data_itemoflist(lc[, index=$vr+), num2=$vp|)), num2=divide(num1=$vr,, num2="2"))
        - set variable vr., value=subtract(num1=add(num1=$vp}, num2=multiply(num1=data_itemoflist(lc^, index=$vr+), num2=$vp|)), num2=divide(num1=$vr,, num2="2"))
        - if condition=greater than(operand1=$vr-, operand2=$vr.)
          substack:
            - set variable vr-, value=divide(num1=add(num1=$vr-, num2=$vr.), num2="2")
            - set variable vr., value=$vr-
        - pen setPenSizeTo size=$vr,
        - go to x/y x=$vr-, y=add(num1=$vp~, num2=multiply(num1=data_itemoflist(lc], index=$vr+), num2=$vp|))
        - pen down
        - go to x/y x=$vr., y=add(num1=$vp~, num2=multiply(num1=data_itemoflist(lc], index=$vr+), num2=$vp|))
        - pen up
        - change variable by vr+, value="1"
    - change variable by vr*, value="1"
- if condition=equals(operand1=$vqu, operand2="1")
  substack:
    - call 6

### define R %s %s — `bjP`
- define R %s %s
- set variable vz8, value=argument_reporter_string_number(None)
- set variable vyx, value="0"
- if condition=greater than(operand1=$vz8, operand2=$vyx)
  substack:
    - set variable vyx, value=$vz8
- set variable vr/, value=add(num1=$vyx, num2="1")
- set variable vyy, value="179"
- if condition=less than(operand1=argument_reporter_string_number(None), operand2=$vyy)
  substack:
    - set variable vyy, value=argument_reporter_string_number(None)
- set variable vyz, value="0"
- if condition=greater than(operand1=$vz8, operand2=$vyz)
  substack:
    - set variable vyz, value=$vz8
- repeat times=subtract(num1=add(num1=$vyy, num2="2"), num2=add(num1=$vyz, num2="1"))
  substack:
    - set variable vr:, value=data_itemoflist(lde, index=$vr/)
    - repeat times=data_itemoflist(ldf, index=$vr/)
      substack:
        - pen setPenColorToColor color=data_itemoflist(lc@, index=$vr:)
        - set variable vr;, value=add(num1=multiply(num1="2", num2=$vp|), num2="0.8")
        - set variable vr=, value=add(num1=add(num1=$vp}, num2=multiply(num1=data_itemoflist(lc[, index=$vr:), num2=$vp|)), num2=divide(num1=$vr;, num2="2"))
        - set variable vr?, value=subtract(num1=add(num1=$vp}, num2=multiply(num1=data_itemoflist(lc^, index=$vr:), num2=$vp|)), num2=divide(num1=$vr;, num2="2"))
        - if condition=greater than(operand1=$vr=, operand2=$vr?)
          substack:
            - set variable vr=, value=divide(num1=add(num1=$vr=, num2=$vr?), num2="2")
            - set variable vr?, value=$vr=
        - pen setPenSizeTo size=$vr;
        - go to x/y x=$vr=, y=add(num1=$vp~, num2=multiply(num1=data_itemoflist(lc], index=$vr:), num2=$vp|))
        - pen down
        - go to x/y x=$vr?, y=add(num1=$vp~, num2=multiply(num1=data_itemoflist(lc], index=$vr:), num2=$vp|))
        - pen up
        - change variable by vr:, value="1"
    - change variable by vr/, value="1"

### define U %s %s %s — `bj^`
- define U %s %s %s
- set variable vxn, value=argument_reporter_string_number(None)
- set variable vxo, value=argument_reporter_string_number(None)
- if condition=and(operand1=and(operand1=and(operand1=not(operand=less than(operand1=$vxn, operand2="0")), operand2=less than(operand1=$vxn, operand2="240")), operand2=not(operand=less than(operand1=$vxo, operand2="0"))), operand2=less than(operand1=$vxo, operand2="180"))
  substack:
    - replace list item ldd, index=add(num1=add(num1=multiply(num1=$vxo, num2="240"), num2=$vxn), num2="1"), item=argument_reporter_string_number(None)

### define O %s %s — `bji`
- define O %s %s
- set variable vyt, value=$vqB
- if condition=less than(operand1=argument_reporter_string_number(None), operand2=$vyt)
  substack:
    - set variable vyt, value=argument_reporter_string_number(None)
- set variable vqB, value=$vyt
- set variable vyt, value=$vqC
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2=$vyt)
  substack:
    - set variable vyt, value=argument_reporter_string_number(None)
- set variable vqC, value=$vyt

### define P — `bjq`
- define P
- if condition=not(operand=less than(operand1=$vqC, operand2=$vqB))
  substack:
    - set variable vyu, value="0"
    - if condition=greater than(operand1=$vqB, operand2=$vyu)
      substack:
        - set variable vyu, value=$vqB
    - set variable vr), value=$vyu
    - set variable vyv, value="179"
    - if condition=less than(operand1=$vqC, operand2=$vyv)
      substack:
        - set variable vyv, value=$vqC
    - set variable vyw, value="0"
    - if condition=greater than(operand1=$vqB, operand2=$vyw)
      substack:
        - set variable vyw, value=$vqB
    - repeat times=subtract(num1=add(num1=$vyv, num2="1"), num2=$vyw)
      substack:
        - call N %s
        - change variable by vr), value="1"
- set variable vqB, value="99999"
- set variable vqC, value="-1"
- call p

### define V %s %s — `bj}`
- define V %s %s
- set variable vxp, value=argument_reporter_string_number(None)
- set variable vxq, value=argument_reporter_string_number(None)
- if condition=and(operand1=and(operand1=and(operand1=not(operand=less than(operand1=$vxp, operand2="0")), operand2=less than(operand1=$vxp, operand2="240")), operand2=not(operand=less than(operand1=$vxq, operand2="0"))), operand2=less than(operand1=$vxq, operand2="180"))
  substack:
    - set variable vw0, value=data_itemoflist(ldd, index=add(num1=add(num1=multiply(num1=$vxq, num2="240"), num2=$vxp), num2="1"))
    - stop None
- set variable vw0, value="-2"
- stop None

### define Z %s %s %s %s %s %s %s — `bk=`
- define Z %s %s %s %s %s %s %s
- set variable vsg, value=divide(num1=add(num1=argument_reporter_string_number(None), num2=argument_reporter_string_number(None)), num2="2")
- set variable vsh, value=divide(num1=add(num1=argument_reporter_string_number(None), num2=argument_reporter_string_number(None)), num2="2")
- set variable vyH, value=divide(num1=math function(None, num=subtract(num1=argument_reporter_string_number(None), num2=argument_reporter_string_number(None))), num2="2")
- set variable vyI, value="0.5"
- if condition=greater than(operand1=$vyH, operand2=$vyI)
  substack:
    - set variable vyI, value=$vyH
- set variable vsi, value=$vyI
- set variable vyH, value=divide(num1=math function(None, num=subtract(num1=argument_reporter_string_number(None), num2=argument_reporter_string_number(None))), num2="2")
- set variable vyI, value="0.5"
- if condition=greater than(operand1=$vyH, operand2=$vyI)
  substack:
    - set variable vyI, value=$vyH
- set variable vsj, value=$vyI
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
  substack:
    - set variable vsk, value=math function(None, num=subtract(num1=$vsh, num2=$vsj))
    - repeat times=subtract(num1=add(num1=math function(None, num=add(num1=$vsh, num2=$vsj)), num2="1"), num2=math function(None, num=subtract(num1=$vsh, num2=$vsj)))
      substack:
        - set variable vsn, value=divide(num1=subtract(num1=add(num1=$vsk, num2="0.5"), num2=$vsh), num2=$vsj)
        - if condition=and(operand1=and(operand1=not(operand=greater than(operand1=math function(None, num=$vsn), operand2="1")), operand2=not(operand=less than(operand1=$vsk, operand2="0"))), operand2=less than(operand1=$vsk, operand2="180"))
          substack:
            - set variable vsq, value=multiply(num1=$vsi, num2=math function(None, num=subtract(num1="1", num2=multiply(num1=$vsn, num2=$vsn))))
            - set variable vsr, value=add(num1=multiply(num1=$vsk, num2="240"), num2="1")
            - set variable vyH, value=round(num=subtract(num1=$vsg, num2=$vsq))
            - set variable vyI, value="0"
            - if condition=greater than(operand1=$vyH, operand2=$vyI)
              substack:
                - set variable vyI, value=$vyH
            - set variable vss, value=$vyI
            - set variable vyJ, value=round(num=subtract(num1=add(num1=$vsg, num2=$vsq), num2="1"))
            - set variable vyK, value="239"
            - if condition=less than(operand1=$vyJ, operand2=$vyK)
              substack:
                - set variable vyK, value=$vyJ
            - set variable vyL, value=round(num=subtract(num1=$vsg, num2=$vsq))
            - set variable vyM, value="0"
            - if condition=greater than(operand1=$vyL, operand2=$vyM)
              substack:
                - set variable vyM, value=$vyL
            - repeat times=subtract(num1=add(num1=$vyK, num2="1"), num2=$vyM)
              substack:
                - replace list item ldd, index=add(num1=$vsr, num2=$vss), item=argument_reporter_string_number(None)
                - change variable by vss, value="1"
        - change variable by vsk, value="1"
    - call O %s %s
  substack2:
    - set variable vsl, value=add(num1=$vsg, num2=$vsi)
    - set variable vsm, value=$vsh
    - set variable vq$, value="1"
    - repeat times="48"
      substack:
        - set variable vso, value=add(num1=$vsg, num2=multiply(num1=$vsi, num2=math function(None, num=multiply(num1=$vq$, num2="7.5"))))
        - set variable vsp, value=add(num1=$vsh, num2=multiply(num1=$vsj, num2=math function(None, num=multiply(num1=$vq$, num2="7.5"))))
        - call X %s %s %s %s %s %s
        - set variable vsl, value=$vso
        - set variable vsm, value=$vsp
        - change variable by vq$, value="1"

### define X %s %s %s %s %s %s — `bkB`
- define X %s %s %s %s %s %s
- set variable vxs, value=argument_reporter_string_number(None)
- set variable vxt, value=argument_reporter_string_number(None)
- set variable vxu, value=argument_reporter_string_number(None)
- set variable vxv, value=argument_reporter_string_number(None)
- set variable vxw, value=argument_reporter_string_number(None)
- set variable vxx, value=argument_reporter_string_number(None)
- set variable vyC, value=math function(None, num=subtract(num1=$vxt, num2=$vxx))
- set variable vyD, value=math function(None, num=subtract(num1=$vxs, num2=$vxw))
- if condition=greater than(operand1=$vyC, operand2=$vyD)
  substack:
    - set variable vyD, value=$vyC
- set variable vr|, value=$vyD
- if condition=less than(operand1=$vr|, operand2="1")
  substack:
    - call W %s %s %s %s
    - stop None
- set variable vyC, value=multiply(num1=$vxu, num2="0.5")
- set variable vyD, value="1"
- if condition=greater than(operand1=$vyC, operand2=$vyD)
  substack:
    - set variable vyD, value=$vyC
- set variable vr}, value=$vyD
- set variable vr~, value="0"
- repeat until condition=not(operand=not(operand=greater than(operand1=$vr~, operand2=$vr|)))
  substack:
    - call W %s %s %s %s
    - change variable by vr~, value=$vr}
- call W %s %s %s %s

### define Y %s %s %s %s %s %s %s — `bkT`
- define Y %s %s %s %s %s %s %s
- set variable vz4, value=argument_reporter_string_number(None)
- set variable vz5, value=argument_reporter_string_number(None)
- set variable vxy, value=argument_reporter_string_number(None)
- set variable vxz, value=argument_reporter_string_number(None)
- set variable vyE, value=argument_reporter_string_number(None)
- if condition=less than(operand1=$vz4, operand2=$vyE)
  substack:
    - set variable vyE, value=$vz4
- set variable vsa, value=$vyE
- set variable vyE, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vz4, operand2=$vyE)
  substack:
    - set variable vyE, value=$vz4
- set variable vsb, value=$vyE
- set variable vyE, value=argument_reporter_string_number(None)
- if condition=less than(operand1=$vz5, operand2=$vyE)
  substack:
    - set variable vyE, value=$vz5
- set variable vsc, value=$vyE
- set variable vyE, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vz5, operand2=$vyE)
  substack:
    - set variable vyE, value=$vz5
- set variable vsd, value=$vyE
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
  substack:
    - set variable vyE, value="0"
    - if condition=greater than(operand1=$vsc, operand2=$vyE)
      substack:
        - set variable vyE, value=$vsc
    - set variable vse, value=$vyE
    - set variable vyF, value="179"
    - if condition=less than(operand1=$vsd, operand2=$vyF)
      substack:
        - set variable vyF, value=$vsd
    - set variable vyG, value="0"
    - if condition=greater than(operand1=$vsc, operand2=$vyG)
      substack:
        - set variable vyG, value=$vsc
    - repeat times=subtract(num1=add(num1=$vyF, num2="1"), num2=$vyG)
      substack:
        - set variable vr!, value=add(num1=multiply(num1=$vse, num2="240"), num2="1")
        - set variable vyE, value="0"
        - if condition=greater than(operand1=$vsa, operand2=$vyE)
          substack:
            - set variable vyE, value=$vsa
        - set variable vsf, value=$vyE
        - set variable vyF, value="239"
        - if condition=less than(operand1=$vsb, operand2=$vyF)
          substack:
            - set variable vyF, value=$vsb
        - set variable vyG, value="0"
        - if condition=greater than(operand1=$vsa, operand2=$vyG)
          substack:
            - set variable vyG, value=$vsa
        - repeat times=subtract(num1=add(num1=$vyF, num2="1"), num2=$vyG)
          substack:
            - replace list item ldd, index=add(num1=$vr!, num2=$vsf), item=$vxz
            - change variable by vsf, value="1"
        - change variable by vse, value="1"
    - call O %s %s
  substack2:
    - call X %s %s %s %s %s %s
    - call X %s %s %s %s %s %s
    - call X %s %s %s %s %s %s
    - call X %s %s %s %s %s %s

### define W %s %s %s %s — `bkf`
- define W %s %s %s %s
- set variable vxr, value=argument_reporter_string_number(None)
- set variable vyA, value="0.5"
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2=$vyA)
  substack:
    - set variable vyA, value=argument_reporter_string_number(None)
- set variable vr@, value=$vyA
- set variable vr[, value=math function(None, num=subtract(num1="0", num2=$vr@))
- repeat times=subtract(num1=add(num1=math function(None, num=$vr@), num2="1"), num2=math function(None, num=subtract(num1="0", num2=$vr@)))
  substack:
    - set variable vyA, value=subtract(num1=multiply(num1=$vr@, num2=$vr@), num2=multiply(num1=$vr[, num2=$vr[))
    - set variable vyB, value="0"
    - if condition=greater than(operand1=$vyA, operand2=$vyB)
      substack:
        - set variable vyB, value=$vyA
    - set variable vr], value=math function(None, num=math function(None, num=$vyB))
    - set variable vr^, value=add(num1=$vxr, num2=$vr[)
    - if condition=and(operand1=not(operand=less than(operand1=$vr^, operand2="0")), operand2=less than(operand1=$vr^, operand2="180"))
      substack:
        - set variable vyA, value=subtract(num1=argument_reporter_string_number(None), num2=$vr])
        - set variable vyB, value="0"
        - if condition=greater than(operand1=$vyA, operand2=$vyB)
          substack:
            - set variable vyB, value=$vyA
        - set variable vr_, value=$vyB
        - set variable vyA, value=add(num1=argument_reporter_string_number(None), num2=$vr])
        - set variable vyB, value="239"
        - if condition=less than(operand1=$vyA, operand2=$vyB)
          substack:
            - set variable vyB, value=$vyA
        - set variable vr`, value=$vyB
        - set variable vr{, value=add(num1=multiply(num1=$vr^, num2="240"), num2="1")
        - repeat until condition=not(operand=not(operand=greater than(operand1=$vr_, operand2=$vr`)))
          substack:
            - replace list item ldd, index=add(num1=$vr{, num2=$vr_), item=argument_reporter_string_number(None)
            - change variable by vr_, value="1"
    - change variable by vr[, value="1"
- call O %s %s

### define 0 %s %s %s — `blJ`
- define 0 %s %s %s
- call V %s %s
- set variable vyN, value=$vw0
- set variable vst, value=$vyN
- if condition=or(operand1=equals(operand1=$vst, operand2=argument_reporter_string_number(None)), operand2=equals(operand1=$vst, operand2="-2"))
  substack:
    - stop None
- delete all of list ldh
- add to list ldh, item=argument_reporter_string_number(None)
- add to list ldh, item=argument_reporter_string_number(None)
- repeat until condition=not(operand=greater than(operand1=data_lengthoflist(ldh), operand2="0"))
  substack:
    - set variable vr), value=data_itemoflist(ldh, index=data_lengthoflist(ldh))
    - delete item from list ldh, index=data_lengthoflist(ldh)
    - set variable vsu, value=data_itemoflist(ldh, index=data_lengthoflist(ldh))
    - delete item from list ldh, index=data_lengthoflist(ldh)
    - set variable vsv, value=add(num1=multiply(num1=$vr), num2="240"), num2="1")
    - if condition=equals(operand1=data_itemoflist(ldd, index=add(num1=$vsv, num2=$vsu)), operand2=$vst)
      substack:
        - set variable vsw, value=$vsu
        - repeat until condition=not(operand=and(operand1=greater than(operand1=$vsw, operand2="0"), operand2=equals(operand1=data_itemoflist(ldd, index=subtract(num1=add(num1=$vsv, num2=$vsw), num2="1")), operand2=$vst)))
          substack:
            - change variable by vsw, value="-1"
        - set variable vsx, value=$vsu
        - repeat until condition=not(operand=and(operand1=less than(operand1=$vsx, operand2="239"), operand2=equals(operand1=data_itemoflist(ldd, index=add(num1=add(num1=$vsv, num2=$vsx), num2="1")), operand2=$vst)))
          substack:
            - change variable by vsx, value="1"
        - set variable vsy, value="0"
        - set variable vsz, value="0"
        - set variable vsA, value=$vsw
        - repeat times=subtract(num1=add(num1=$vsx, num2="1"), num2=$vsw)
          substack:
            - replace list item ldd, index=add(num1=$vsv, num2=$vsA), item=argument_reporter_string_number(None)
            - if condition=greater than(operand1=$vr), operand2="0")
              substack:
                - if / else condition=equals(operand1=data_itemoflist(ldd, index=add(num1=subtract(num1=$vsv, num2="240"), num2=$vsA)), operand2=$vst)
                  substack:
                    - if condition=equals(operand1=$vsy, operand2="0")
                      substack:
                        - add to list ldh, item=$vsA
                        - add to list ldh, item=subtract(num1=$vr), num2="1")
                        - set variable vsy, value="1"
                  substack2:
                    - set variable vsy, value="0"
            - if condition=less than(operand1=$vr), operand2="179")
              substack:
                - if / else condition=equals(operand1=data_itemoflist(ldd, index=add(num1=add(num1=$vsv, num2="240"), num2=$vsA)), operand2=$vst)
                  substack:
                    - if condition=equals(operand1=$vsz, operand2="0")
                      substack:
                        - add to list ldh, item=$vsA
                        - add to list ldh, item=add(num1=$vr), num2="1")
                        - set variable vsz, value="1"
                  substack2:
                    - set variable vsz, value="0"
            - change variable by vsA, value="1"
- call O %s %s

### define 1 %s %s — `bl]`
- define 1 %s %s
- set variable vz#, value=argument_reporter_string_number(None)
- set variable vsB, value=$vz#
- repeat times=subtract(num1=add(num1=$vz#, num2=argument_reporter_string_number(None)), num2=$vz#)
  substack:
    - if / else condition=equals(operand1=data_itemoflist(lc?, index=$vsB), operand2="1")
      substack:
        - call T %s
        - set variable vyO, value=$vwZ
        - set variable vsC, value=$vyO
        - if condition=and(operand1=not(operand=less than(operand1=$vsC, operand2="0")), operand2=less than(operand1=$vsC, operand2="180"))
          substack:
            - set variable vsD, value=add(num1=multiply(num1=$vsC, num2="240"), num2="1")
            - call S %s
            - set variable vyP, value=$vwY
            - set variable vyO, value=$vyP
            - set variable vyQ, value="0"
            - if condition=greater than(operand1=$vyO, operand2=$vyQ)
              substack:
                - set variable vyQ, value=$vyO
            - set variable vsE, value=$vyQ
            - call S %s
            - set variable vyS, value=$vwY
            - set variable vyR, value=$vyS
            - set variable vyT, value="239"
            - if condition=less than(operand1=$vyR, operand2=$vyT)
              substack:
                - set variable vyT, value=$vyR
            - call S %s
            - set variable vyV, value=$vwY
            - set variable vyU, value=$vyV
            - set variable vyW, value="0"
            - if condition=greater than(operand1=$vyU, operand2=$vyW)
              substack:
                - set variable vyW, value=$vyU
            - repeat times=subtract(num1=add(num1=$vyT, num2="1"), num2=$vyW)
              substack:
                - replace list item ldd, index=add(num1=$vsD, num2=$vsE), item=data_itemoflist(lc@, index=$vsB)
                - change variable by vsE, value="1"
      substack2:
        - call S %s
        - set variable vyO, value=$vwY
        - call T %s
        - set variable vyP, value=$vwZ
        - call S %s
        - set variable vyQ, value=$vwY
        - call T %s
        - set variable vyR, value=$vwZ
        - call X %s %s %s %s %s %s
    - change variable by vsB, value="1"

### define 4 — `bm#`
- define 4
- if condition=equals(operand1=$vqu, operand2="1")
  substack:
    - set variable vsI, value="1"
    - set variable vsJ, value=add(num1=$vqw, num2=$vqA)
    - repeat times=subtract(num1=add(num1=add(num1=$vqw, num2=$vqA), num2=$vqy), num2=add(num1=$vqw, num2=$vqA))
      substack:
        - set variable vsK, value=add(num1=$vqv, num2=$vqz)
        - repeat times=subtract(num1=add(num1=add(num1=$vqv, num2=$vqz), num2=$vqx), num2=add(num1=$vqv, num2=$vqz))
          substack:
            - if condition=not(operand=equals(operand1=data_itemoflist(ldi, index=$vsI), operand2="-1"))
              substack:
                - call U %s %s %s
            - change variable by vsI, value="1"
            - change variable by vsK, value="1"
        - change variable by vsJ, value="1"
    - call O %s %s
    - set variable vqu, value="0"
    - call P

### define 5 %s — `bm:`
- define 5 %s
- delete all of list ldj
- set variable vsL, value="0"
- repeat times=$vqy
  substack:
    - set variable vsN, value="0"
    - repeat times=$vqx
      substack:
        - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
          substack:
            - add to list ldj, item=data_itemoflist(ldi, index=add(num1=add(num1=multiply(num1=$vsL, num2=$vqx), num2=subtract(num1=subtract(num1=$vqx, num2="1"), num2=$vsN)), num2="1"))
          substack2:
            - add to list ldj, item=data_itemoflist(ldi, index=add(num1=add(num1=multiply(num1=subtract(num1=subtract(num1=$vqy, num2="1"), num2=$vsL), num2=$vqx), num2=$vsN), num2="1"))
        - change variable by vsN, value="1"
    - change variable by vsL, value="1"
- delete all of list ldi
- set variable vsM, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldj), num2="1"), num2="1")
  substack:
    - add to list ldi, item=data_itemoflist(ldj, index=$vsM)
    - change variable by vsM, value="1"

### define 3 %s %s %s %s — `bmC`
- define 3 %s %s %s %s
- set variable vz6, value=argument_reporter_string_number(None)
- set variable vz7, value=argument_reporter_string_number(None)
- delete all of list ldi
- set variable vyY, value=argument_reporter_string_number(None)
- if condition=less than(operand1=$vz6, operand2=$vyY)
  substack:
    - set variable vyY, value=$vz6
- set variable vyX, value=$vyY
- set variable vyZ, value="0"
- if condition=greater than(operand1=$vyX, operand2=$vyZ)
  substack:
    - set variable vyZ, value=$vyX
- set variable vqv, value=$vyZ
- set variable vyY, value=argument_reporter_string_number(None)
- if condition=less than(operand1=$vz7, operand2=$vyY)
  substack:
    - set variable vyY, value=$vz7
- set variable vyX, value=$vyY
- set variable vyZ, value="0"
- if condition=greater than(operand1=$vyX, operand2=$vyZ)
  substack:
    - set variable vyZ, value=$vyX
- set variable vqw, value=$vyZ
- set variable vyY, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vz6, operand2=$vyY)
  substack:
    - set variable vyY, value=$vz6
- set variable vyX, value=$vyY
- set variable vyZ, value="239"
- if condition=less than(operand1=$vyX, operand2=$vyZ)
  substack:
    - set variable vyZ, value=$vyX
- set variable vqx, value=add(num1=subtract(num1=$vyZ, num2=$vqv), num2="1")
- set variable vyY, value=argument_reporter_string_number(None)
- if condition=greater than(operand1=$vz7, operand2=$vyY)
  substack:
    - set variable vyY, value=$vz7
- set variable vyX, value=$vyY
- set variable vyZ, value="179"
- if condition=less than(operand1=$vyX, operand2=$vyZ)
  substack:
    - set variable vyZ, value=$vyX
- set variable vqy, value=add(num1=subtract(num1=$vyZ, num2=$vqw), num2="1")
- set variable vqz, value="0"
- set variable vqA, value="0"
- set variable vsG, value=$vqw
- repeat times=subtract(num1=add(num1=$vqw, num2=$vqy), num2=$vqw)
  substack:
    - set variable vsH, value=$vqv
    - repeat times=subtract(num1=add(num1=$vqv, num2=$vqx), num2=$vqv)
      substack:
        - add to list ldi, item=data_itemoflist(ldd, index=add(num1=add(num1=multiply(num1=$vsG, num2="240"), num2=$vsH), num2="1"))
        - replace list item ldd, index=add(num1=add(num1=multiply(num1=$vsG, num2="240"), num2=$vsH), num2="1"), item="-1"
        - change variable by vsH, value="1"
    - change variable by vsG, value="1"
- call O %s %s
- set variable vqu, value="1"

### define 2 %s — `bmu`
- define 2 %s
- call k %s
- call l
- set variable vsF, value=add(num1=data_lengthoflist(lc?), num2="1")
- call h %s %s
- call 1 %s %s

### define 8 %s — `bn+`
- define 8 %s
- set variable vsV, value=data_itemoflist(lc#, index=argument_reporter_string_number(None))
- set variable vsW, value=data_itemoflist(lc;, index=$vsV)
- set variable vsX, value=data_itemoflist(lc=, index=$vsV)
- set variable vsY, value=divide(num1=subtract(num1=data_itemoflist(lc;, index=add(num1=$vsV, num2="1")), num2=$vsW), num2="240")
- set variable vsZ, value=divide(num1=subtract(num1=data_itemoflist(lc=, index=add(num1=$vsV, num2="1")), num2=$vsX), num2="240")
- set variable vs0, value=divide(num1=subtract(num1=data_itemoflist(lc;, index=add(num1=$vsV, num2="2")), num2=$vsW), num2="180")
- set variable vs1, value=divide(num1=subtract(num1=data_itemoflist(lc=, index=add(num1=$vsV, num2="2")), num2=$vsX), num2="180")
- set variable vs2, value=data_itemoflist(lc(, index=argument_reporter_string_number(None))
- set variable vs3, value=data_itemoflist(ldk, index=$vs2)
- change variable by vs2, value="1"
- set variable vs4, value="0"
- repeat times=$vs3
  substack:
    - set variable vs5, value=data_itemoflist(ldk, index=$vs2)
    - change variable by vs2, value="1"
    - repeat times=$vs5
      substack:
        - set variable vs6, value=data_itemoflist(ldk, index=$vs2)
        - set variable vs7, value=data_itemoflist(ldk, index=add(num1=$vs2, num2="1"))
        - set variable vs8, value=data_itemoflist(ldk, index=add(num1=$vs2, num2="2"))
        - change variable by vs2, value="3"
        - set variable vs9, value=add(num1=$vs4, num2="0.5")
        - call d %s %s %s %s %s %s %s
    - change variable by vs4, value="1"

### define 7 — `bnL`
- define 7
- if condition=equals(operand1=$vqu, operand2="1")
  substack:
    - pen setPenColorToColor color="5019647"
    - pen setPenSizeTo size="1"
    - call G %s %s %s %s

### define 6 — `bng`
- define 6
- set variable vsO, value="1"
- set variable vsP, value=add(num1=multiply(num1="2", num2=$vp|), num2="0.8")
- pen setPenSizeTo size=$vsP
- set variable vsQ, value="0"
- repeat times=$vqy
  substack:
    - set variable vsR, value=add(num1=$vp~, num2=multiply(num1=subtract(num1="179", num2=multiply(num1="2", num2=add(num1=add(num1=$vqw, num2=$vqA), num2=$vsQ))), num2=$vp|))
    - set variable vsS, value="0"
    - repeat until condition=not(operand=less than(operand1=$vsS, operand2=$vqx))
      substack:
        - set variable vsT, value=data_itemoflist(ldi, index=add(num1=$vsO, num2=$vsS))
        - if / else condition=equals(operand1=$vsT, operand2="-1")
          substack:
            - change variable by vsS, value="1"
          substack2:
            - set variable vsU, value=$vsS
            - repeat until condition=not(operand=and(operand1=less than(operand1=$vsS, operand2=$vqx), operand2=equals(operand1=data_itemoflist(ldi, index=add(num1=$vsO, num2=$vsS)), operand2=$vsT)))
              substack:
                - change variable by vsS, value="1"
            - pen setPenColorToColor color=$vsT
            - go to x/y x=add(num1=add(num1=$vp}, num2=multiply(num1=add(num1="-240", num2=multiply(num1="2", num2=add(num1=add(num1=$vqv, num2=$vqz), num2=$vsU))), num2=$vp|)), num2=divide(num1=$vsP, num2="2")), y=$vsR
            - pen down
            - go to x/y x=subtract(num1=add(num1=$vp}, num2=multiply(num1=add(num1="-240", num2=multiply(num1="2", num2=add(num1=add(num1=$vqv, num2=$vqz), num2=$vsS))), num2=$vp|)), num2=divide(num1=$vsP, num2="2")), y=$vsR
            - pen up
    - change variable by vsO, value=$vqx
    - change variable by vsQ, value="1"

### define + %s %s %s %s %s — `bo;`
- define + %s %s %s %s %s
- set variable vxA, value=argument_reporter_string_number(None)
- set variable vxB, value=argument_reporter_string_number(None)
- set variable vxC, value=argument_reporter_string_number(None)
- set variable vxD, value=argument_reporter_string_number(None)
- set variable vxE, value=argument_reporter_string_number(None)
- call H %s %s %s %s %s %s
- if / else condition=or(operand1=equals(operand1=$vxE, operand2="-1"), operand2=equals(operand1=$vxE, operand2=""))
  substack:
    - call H %s %s %s %s %s %s
    - pen setPenColorToColor color="15158332"
    - pen setPenSizeTo size="2"
    - go to x/y x=add(num1=$vxA, num2="4"), y=add(num1=$vxB, num2="3")
    - pen down
    - go to x/y x=subtract(num1=$vxC, num2="4"), y=subtract(num1=$vxD, num2="3")
    - pen up
  substack2:
    - call H %s %s %s %s %s %s

### define ( — `boA`
- define (
- if condition=equals(operand1=$vp{, operand2="3")
  substack:
    - broadcast broadcast_input=broadcast("@3d redraw")
    - stop None
- show
- call )
- hide

### define ) — `boE`
- define )
- call J %s %s %s %s
- call B
- call C
- if / else condition=equals(operand1=$vp{, operand2="v")
  substack:
    - call J %s %s %s %s
  substack2:
    - call J %s %s %s %s
- call *
- call bj

### define * — `boJ`
- define *
- set variable vs!, value="1"
- call !
- set variable vy0, value=$vw2
- repeat times=subtract(num1=add(num1=$vy0, num2="1"), num2="1")
  substack:
    - call 9 %s
    - set variable vD, value=$vw1
    - if condition=equals(operand1=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1")), operand2=$vp`)
      substack:
        - call # %s
        - set variable vy0, value=$vw3
        - call J %s %s %s %s
    - change variable by vs!, value="1"
- call K %s %s %s %s %s
- call + %s %s %s %s %s
- call + %s %s %s %s %s
- call L %s %s
- set variable vy0, value=$vwX
- call K %s %s %s %s %s
- if condition=or(operand1=equals(operand1=$vp`, operand2="brush"), operand2=equals(operand1=$vp`, operand2="eraser"))
  substack:
    - call J %s %s %s %s
    - call L %s %s
    - set variable vy0, value=$vwX
    - call K %s %s %s %s %s
    - call J %s %s %s %s
    - call J %s %s %s %s
- if condition=equals(operand1=$vp`, operand2="text")
  substack:
    - call H %s %s %s %s %s %s
    - call H %s %s %s %s %s %s
    - call K %s %s %s %s %s
    - call J %s %s %s %s
- if condition=and(operand1=equals(operand1=$vp{, operand2="b"), operand2=or(operand1=equals(operand1=$vp`, operand2="rect"), operand2=equals(operand1=$vp`, operand2="circle")))
  substack:
    - if / else condition=equals(operand1=$vqg, operand2="1")
      substack:
        - call H %s %s %s %s %s %s
        - call H %s %s %s %s %s %s
      substack2:
        - call H %s %s %s %s %s %s
        - call H %s %s %s %s %s %s
    - call J %s %s %s %s
    - call J %s %s %s %s
- if condition=and(operand1=equals(operand1=$vp{, operand2="v"), operand2=equals(operand1=$vp`, operand2="shapes"))
  substack:
    - call H %s %s %s %s %s %s
    - call H %s %s %s %s %s %s
    - call , %s %s %s %s
    - call J %s %s %s %s

### define , %s %s %s %s — `bo]`
- define , %s %s %s %s
- set variable vxF, value=argument_reporter_string_number(None)
- set variable vxG, value=argument_reporter_string_number(None)
- set variable vxH, value=argument_reporter_string_number(None)
- set variable vs#, value=data_itemnumoflist(lcY, item=argument_reporter_string_number(None))
- if condition=greater than(operand1=$vs#, operand2="0")
  substack:
    - pen setPenColorToColor color="5725813"
    - pen setPenSizeTo size="1.5"
    - set variable vs$, value=data_itemoflist(lcZ, index=$vs#)
    - go to x/y x=add(num1=$vxF, num2=multiply(num1=subtract(num1=data_itemoflist(lc1, index=$vs$), num2="0.5"), num2=$vxH)), y=add(num1=$vxG, num2=multiply(num1=subtract(num1=data_itemoflist(lc2, index=$vs$), num2="0.5"), num2=$vxH))
    - pen down
    - repeat times=data_itemoflist(lc0, index=$vs#)
      substack:
        - go to x/y x=add(num1=$vxF, num2=multiply(num1=subtract(num1=data_itemoflist(lc1, index=$vs$), num2="0.5"), num2=$vxH)), y=add(num1=$vxG, num2=multiply(num1=subtract(num1=data_itemoflist(lc2, index=$vs$), num2="0.5"), num2=$vxH))
        - change variable by vs$, value="1"
    - go to x/y x=add(num1=$vxF, num2=multiply(num1=subtract(num1=data_itemoflist(lc1, index=data_itemoflist(lcZ, index=$vs#)), num2="0.5"), num2=$vxH)), y=add(num1=$vxG, num2=multiply(num1=subtract(num1=data_itemoflist(lc2, index=data_itemoflist(lcZ, index=$vs#)), num2="0.5"), num2=$vxH))
    - pen up

### define 9 %s — `boj`
- define 9 %s
- if condition=equals(operand1=$vp{, operand2="v")
  substack:
    - set variable vw1, value=data_itemoflist(lc3, index=argument_reporter_string_number(None))
    - stop None
- set variable vw1, value=data_itemoflist(lc4, index=argument_reporter_string_number(None))
- stop None

### define ! — `bon`
- define !
- if condition=equals(operand1=$vp{, operand2="v")
  substack:
    - set variable vw2, value=data_lengthoflist(lc3)
    - stop None
- set variable vw2, value=data_lengthoflist(lc4)
- stop None

### define # %s — `boo`
- define # %s
- set variable vw3, value=subtract(num1="101", num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2="1"), num2="26"))
- stop None

### define $ — `bot`
- define $
- if condition=equals(operand1=$vp{, operand2="3")
  substack:
    - broadcast broadcast_input=broadcast("@3d redraw")
    - stop None
- clear pen
- show
- set effect None, value="0"
- call /
- call )
- hide

### define : %s %s %s %s %s — `bp!`
- define : %s %s %s %s %s
- set variable vxI, value=argument_reporter_string_number(None)
- set variable vxJ, value=argument_reporter_string_number(None)
- set variable vxK, value=argument_reporter_string_number(None)
- set variable vs., value=subtract(num1=data_itemoflist(lbs, index=$vxI), num2=data_itemoflist(lbq, index=$vxI))
- set variable vs/, value=subtract(num1=data_itemoflist(lbt, index=$vxI), num2=data_itemoflist(lbr, index=$vxI))
- if condition=and(operand1=greater than(operand1=$vs., operand2="0"), operand2=greater than(operand1=$vs/, operand2="0"))
  substack:
    - set variable vy3, value=divide(num1=argument_reporter_string_number(None), num2=$vs/)
    - set variable vy4, value=divide(num1=argument_reporter_string_number(None), num2=$vs.)
    - if condition=less than(operand1=$vy3, operand2=$vy4)
      substack:
        - set variable vy4, value=$vy3
    - set variable vy2, value=$vy4
    - if condition=less than(operand1="0.4", operand2=$vy2)
      substack:
        - set variable vy2, value="0.4"
    - set variable vs:, value=$vy2
    - set variable vs;, value=divide(num1=add(num1=data_itemoflist(lbq, index=$vxI), num2=data_itemoflist(lbs, index=$vxI)), num2="2")
    - set variable vs=, value=divide(num1=add(num1=data_itemoflist(lbr, index=$vxI), num2=data_itemoflist(lbt, index=$vxI)), num2="2")
    - if condition=not(operand=equals(operand1=data_itemoflist(lbb, index=$vxI), operand2=""))
      substack:
        - call J %s %s %s %s
    - set variable vs?, value=data_itemoflist(lbo, index=$vxI)
    - set variable vs@, value=add(num1=data_itemoflist(lbo, index=$vxI), num2=data_itemoflist(lbp, index=$vxI))
    - repeat until condition=not(operand=less than(operand1=$vs?, operand2=$vs@))
      substack:
        - pen setPenColorToColor color=data_itemoflist(lbw, index=$vs?)
        - set variable vy2, value=multiply(num1=data_itemoflist(lbB, index=$vs?), num2=$vs:)
        - set variable vy3, value="1"
        - if condition=greater than(operand1=$vy2, operand2=$vy3)
          substack:
            - set variable vy3, value=$vy2
        - pen setPenSizeTo size=$vy3
        - go to x/y x=add(num1=$vxJ, num2=multiply(num1=subtract(num1=data_itemoflist(lbx, index=$vs?), num2=$vs;), num2=$vs:)), y=add(num1=$vxK, num2=multiply(num1=subtract(num1=data_itemoflist(lby, index=$vs?), num2=$vs=), num2=$vs:))
        - pen down
        - go to x/y x=add(num1=$vxJ, num2=multiply(num1=subtract(num1=data_itemoflist(lbz, index=$vs?), num2=$vs;), num2=$vs:)), y=add(num1=$vxK, num2=multiply(num1=subtract(num1=data_itemoflist(lbA, index=$vs?), num2=$vs=), num2=$vs:))
        - if condition=equals(operand1=data_itemoflist(lbv, index=$vs?), operand2="3")
          substack:
            - change variable by vs?, value="1"
            - go to x/y x=add(num1=$vxJ, num2=multiply(num1=subtract(num1=data_itemoflist(lbx, index=$vs?), num2=$vs;), num2=$vs:)), y=add(num1=$vxK, num2=multiply(num1=subtract(num1=data_itemoflist(lby, index=$vs?), num2=$vs=), num2=$vs:))
            - go to x/y x=add(num1=$vxJ, num2=multiply(num1=subtract(num1=data_itemoflist(lbx, index=subtract(num1=$vs?, num2="1")), num2=$vs;), num2=$vs:)), y=add(num1=$vxK, num2=multiply(num1=subtract(num1=data_itemoflist(lby, index=subtract(num1=$vs?, num2="1")), num2=$vs=), num2=$vs:))
        - pen up
        - change variable by vs?, value="1"

### define / — `bpD`
- define /
- call J %s %s %s %s
- call -
- set variable vs(, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldA), num2="1"), num2="1")
  substack:
    - call . %s
    - set variable vy1, value=$vw4
    - set variable vs), value=$vy1
    - if condition=and(operand1=greater than(operand1=$vs), operand2="-140"), operand2=less than(operand1=$vs), operand2="200"))
      substack:
        - set variable vs*, value=data_itemoflist(ldA, index=$vs()
        - if / else condition=equals(operand1=$vs*, operand2=$vqj)
          substack:
            - call H %s %s %s %s %s %s
            - call H %s %s %s %s %s %s
          substack2:
            - call H %s %s %s %s %s %s
            - call H %s %s %s %s %s %s
        - call : %s %s %s %s %s
        - call K %s %s %s %s %s
        - set variable vs+, value=data_itemoflist(lbk, index=$vs*)
        - if condition=greater than(operand1=text length(string=$vs+), operand2="8")
          substack:
            - set variable vs,, value=""
            - set variable vs-, value="1"
            - repeat times="6"
              substack:
                - set variable vs,, value=join text(string1=$vs,, string2=letter of text(letter=$vs-, string=$vs+))
                - change variable by vs-, value="1"
            - set variable vs+, value=join text(string1=$vs,, string2=set variable(vyi, value=data_itemoflist(lc~, index=$vq))))
        - call L %s %s
        - set variable vy1, value=$vwX
        - call K %s %s %s %s %s
        - if condition=and(operand1=equals(operand1=$vs*, operand2=$vqj), operand2=greater than(operand1=data_lengthoflist(ldA), operand2="1"))
          substack:
            - pen setPenColorToColor color="8740054"
            - pen setPenSizeTo size="11"
            - go to x/y x="-193", y=subtract(num1=$vs), num2="3")
            - pen down
            - pen up
            - call J %s %s %s %s
    - change variable by vs(, value="1"
- call J %s %s %s %s

### define - — `bpr`
- define -
- delete all of list ldA
- set variable vs%, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbj), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(lbj, index=$vs%), operand2=$vqk)
      substack:
        - add to list ldA, item=$vs%
    - change variable by vs%, value="1"

### define . %s — `bpx`
- define . %s
- set variable vw4, value=add(num1=subtract(num1="154", num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2="1"), num2="58")), num2=$vql)
- stop None

### define ? — `bq!`
- define ?
- if / else condition=equals(operand1=$vp{, operand2="b")
  substack:
    - call =
  substack2:
    - call ;

### define @ — `bq#`
- define @
- delete all of list lc7
- delete all of list lc8
- delete all of list lc9
- delete all of list lc!
- delete all of list lc#
- delete all of list lc$
- delete all of list lc%
- delete all of list lc(
- delete all of list lc)
- delete all of list lc*
- delete all of list lc+
- delete all of list lc,
- delete all of list lc-
- delete all of list lc.
- delete all of list lc/
- delete all of list lc:
- delete all of list lc;
- delete all of list lc=
- set variable vqu, value="0"
- if condition=equals(operand1=data_itemoflist(ldo, index="1"), operand2="3")
  substack:
    - set variable vp{, value="3"
    - set variable vqS, value=data_itemoflist(ldo, index="2")
    - call o
    - stop None
- if / else condition=equals(operand1=data_itemoflist(ldo, index="1"), operand2="B")
  substack:
    - set variable vp{, value="b"
    - call M
    - set variable vtd, value="2"
    - set variable vte, value="0"
    - repeat times="180"
      substack:
        - set variable vtf, value=data_itemoflist(ldo, index=$vtd)
        - change variable by vtd, value="1"
        - set variable vtg, value=add(num1=multiply(num1=$vte, num2="240"), num2="1")
        - repeat times=$vtf
          substack:
            - set variable vti, value=data_itemoflist(ldo, index=$vtd)
            - repeat times=subtract(num1=data_itemoflist(ldo, index=add(num1=$vtd, num2="1")), num2=data_itemoflist(ldo, index=$vtd))
              substack:
                - replace list item ldd, index=add(num1=$vtg, num2=$vti), item=data_itemoflist(ldo, index=add(num1=$vtd, num2="2"))
                - change variable by vti, value="1"
            - change variable by vtd, value="3"
        - change variable by vte, value="1"
  substack2:
    - set variable vp{, value="v"
    - set variable vtd, value="3"
    - repeat times=data_itemoflist(ldo, index="2")
      substack:
        - call q %s %s %s %s
        - replace list item lc%, index=data_lengthoflist(lc%), item=data_itemoflist(ldo, index=add(num1=$vtd, num2="4"))
        - replace list item lc), index=data_lengthoflist(lc)), item=data_itemoflist(ldo, index=add(num1=$vtd, num2="5"))
        - change variable by vtd, value="6"
        - if / else condition=equals(operand1=data_itemoflist(lc7, index=data_lengthoflist(lc7)), operand2="img")
          substack:
            - set variable vtj, value=data_itemoflist(ldo, index=$vtd)
            - change variable by vtd, value="1"
            - replace list item lc(, index=data_lengthoflist(lc(), item=add(num1=data_lengthoflist(ldk), num2="1")
            - repeat times=$vtj
              substack:
                - add to list ldk, item=data_itemoflist(ldo, index=$vtd)
                - change variable by vtd, value="1"
          substack2:
            - replace list item lc(, index=data_lengthoflist(lc(), item=data_itemoflist(ldo, index=$vtd)
            - change variable by vtd, value="1"
        - set variable vth, value=data_itemoflist(ldo, index=$vtd)
        - change variable by vtd, value="1"
        - repeat times=$vth
          substack:
            - call r %s %s
            - change variable by vtd, value="2"
- call o

### define = — `bqG`
- define =
- delete all of list ldo
- add to list ldo, item="B"
- if condition=equals(operand1=$vqu, operand2="1")
  substack:
    - call 4
- set variable vs|, value="0"
- repeat times="180"
  substack:
    - set variable vs}, value=add(num1=multiply(num1=$vs|, num2="240"), num2="1")
    - set variable vs~, value="0"
    - set variable vta, value=add(num1=data_lengthoflist(ldo), num2="1")
    - add to list ldo, item="0"
    - repeat until condition=not(operand=less than(operand1=$vs~, operand2="240"))
      substack:
        - set variable vtb, value=data_itemoflist(ldd, index=add(num1=$vs}, num2=$vs~))
        - if / else condition=equals(operand1=$vtb, operand2="-1")
          substack:
            - change variable by vs~, value="1"
          substack2:
            - set variable vtc, value=$vs~
            - repeat until condition=not(operand=and(operand1=less than(operand1=$vs~, operand2="240"), operand2=equals(operand1=data_itemoflist(ldd, index=add(num1=$vs}, num2=$vs~)), operand2=$vtb)))
              substack:
                - change variable by vs~, value="1"
            - add to list ldo, item=$vtc
            - add to list ldo, item=$vs~
            - add to list ldo, item=$vtb
            - replace list item ldo, index=$vta, item=add(num1=data_itemoflist(ldo, index=$vta), num2="1")
    - change variable by vs|, value="1"

### define ; — `bqu`
- define ;
- delete all of list ldo
- add to list ldo, item="V"
- add to list ldo, item=data_lengthoflist(lc7)
- set variable vs[, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lc7), num2="1"), num2="1")
  substack:
    - add to list ldo, item=data_itemoflist(lc7, index=$vs[)
    - add to list ldo, item=data_itemoflist(lc8, index=$vs[)
    - add to list ldo, item=data_itemoflist(lc9, index=$vs[)
    - add to list ldo, item=data_itemoflist(lc!, index=$vs[)
    - add to list ldo, item=data_itemoflist(lc%, index=$vs[)
    - add to list ldo, item=data_itemoflist(lc), index=$vs[)
    - if / else condition=equals(operand1=data_itemoflist(lc7, index=$vs[), operand2="img")
      substack:
        - set variable vs^, value=data_itemoflist(lc(, index=$vs[)
        - set variable vs_, value=data_itemoflist(ldk, index=$vs^)
        - set variable vs`, value=add(num1=$vs^, num2="1")
        - repeat times=$vs_
          substack:
            - change variable by vs`, value=add(num1="1", num2=multiply(num1=data_itemoflist(ldk, index=$vs`), num2="3"))
        - add to list ldo, item=subtract(num1=$vs`, num2=$vs^)
        - set variable vs{, value=$vs^
        - repeat times=subtract(num1=$vs`, num2=$vs^)
          substack:
            - add to list ldo, item=data_itemoflist(ldk, index=$vs{)
            - change variable by vs{, value="1"
      substack2:
        - add to list ldo, item=data_itemoflist(lc(, index=$vs[)
    - add to list ldo, item=data_itemoflist(lc$, index=$vs[)
    - set variable vs], value=data_itemoflist(lc#, index=$vs[)
    - repeat times=data_itemoflist(lc$, index=$vs[)
      substack:
        - add to list ldo, item=data_itemoflist(lc;, index=$vs])
        - add to list ldo, item=data_itemoflist(lc=, index=$vs])
        - change variable by vs], value="1"
    - change variable by vs[, value="1"

### define | — `br!`
- define |
- replace list item lbl, index=$vqj, item=data_itemoflist(ldo, index="1")
- replace list item lbm, index=$vqj, item=add(num1=data_lengthoflist(lbu), num2="1")
- replace list item lbn, index=$vqj, item=data_lengthoflist(ldo)
- set variable vtm, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldo), num2="1"), num2="1")
  substack:
    - add to list lbu, item=data_itemoflist(ldo, index=$vtm)
    - change variable by vtm, value="1"
- replace list item lbo, index=$vqj, item=add(num1=data_lengthoflist(lbv), num2="1")
- set variable vtn, value="99999"
- set variable vto, value="99999"
- set variable vtp, value="-99999"
- set variable vtq, value="-99999"
- if / else condition=equals(operand1=$vp{, operand2="b")
  substack:
    - set variable vtr, value="1"
    - repeat times="180"
      substack:
        - set variable vq;, value=data_itemoflist(lde, index=$vtr)
        - repeat times=data_itemoflist(ldf, index=$vtr)
          substack:
            - call } %s
            - change variable by vq;, value="1"
        - change variable by vtr, value="1"
  substack2:
    - set variable vts, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc7), num2="1"), num2="1")
      substack:
        - set variable vq;, value=data_itemoflist(lc+, index=$vts)
        - repeat times=data_itemoflist(lc,, index=$vts)
          substack:
            - call } %s
            - change variable by vq;, value="1"
        - change variable by vts, value="1"
- replace list item lbp, index=$vqj, item=subtract(num1=add(num1=data_lengthoflist(lbv), num2="1"), num2=data_itemoflist(lbo, index=$vqj))
- if condition=not(operand=equals(operand1=data_itemoflist(lbb, index=$vqj), operand2=""))
  substack:
    - set variable vtt, value=data_itemnumoflist(l?, item=data_itemoflist(lbb, index=$vqj))
    - set variable vy5, value=data_itemoflist(l[, index=$vtt)
    - set variable vy6, value=$vtn
    - if condition=less than(operand1=$vy5, operand2=$vy6)
      substack:
        - set variable vy6, value=$vy5
    - set variable vtn, value=$vy6
    - set variable vy5, value=data_itemoflist(l], index=$vtt)
    - set variable vy6, value=$vto
    - if condition=less than(operand1=$vy5, operand2=$vy6)
      substack:
        - set variable vy6, value=$vy5
    - set variable vto, value=$vy6
    - set variable vy5, value=data_itemoflist(l^, index=$vtt)
    - set variable vy6, value=$vtp
    - if condition=greater than(operand1=$vy5, operand2=$vy6)
      substack:
        - set variable vy6, value=$vy5
    - set variable vtp, value=$vy6
    - set variable vy5, value=data_itemoflist(l_, index=$vtt)
    - set variable vy6, value=$vtq
    - if condition=greater than(operand1=$vy5, operand2=$vy6)
      substack:
        - set variable vy6, value=$vy5
    - set variable vtq, value=$vy6
- if condition=greater than(operand1=$vtn, operand2=$vtp)
  substack:
    - set variable vtn, value="-1"
    - set variable vtp, value="1"
    - set variable vto, value="-1"
    - set variable vtq, value="1"
- replace list item lbq, index=$vqj, item=$vtn
- replace list item lbr, index=$vqj, item=$vto
- replace list item lbs, index=$vqj, item=$vtp
- replace list item lbt, index=$vqj, item=$vtq
- call ~

### define ] %s — `brM`
- define ] %s
- set variable vxL, value=argument_reporter_string_number(None)
- delete all of list ldo
- set variable vtl, value=data_itemoflist(ldm, index=$vxL)
- repeat times=subtract(num1=add(num1=data_itemoflist(ldm, index=$vxL), num2=data_itemoflist(ldn, index=$vxL)), num2=data_itemoflist(ldm, index=$vxL))
  substack:
    - add to list ldo, item=data_itemoflist(ldl, index=$vtl)
    - change variable by vtl, value="1"
- call @

### define ^ — `brP`
- define ^
- if condition=greater than(operand1=$vqK, operand2="1")
  substack:
    - change variable by vqK, value="-1"
    - call ] %s

### define _ — `brR`
- define _
- if condition=less than(operand1=$vqK, operand2=data_lengthoflist(ldm))
  substack:
    - change variable by vqK, value="1"
    - call ] %s

### define ` — `brU`
- define `
- call [
- call |
- call $

### define { — `brX`
- define {
- if condition=equals(operand1=$vp{, operand2="3")
  substack:
    - call b{
    - stop None
- call ?
- call |

### define [ — `brz`
- define [
- call ?
- repeat until condition=not(operand=greater than(operand1=data_lengthoflist(ldm), operand2=$vqK))
  substack:
    - delete item from list ldm, index=data_lengthoflist(ldm)
    - delete item from list ldn, index=data_lengthoflist(ldn)
- if condition=greater than(operand1=data_lengthoflist(ldl), operand2="110000")
  substack:
    - delete all of list ldl
    - delete all of list ldm
    - delete all of list ldn
- add to list ldm, item=add(num1=data_lengthoflist(ldl), num2="1")
- add to list ldn, item=data_lengthoflist(ldo)
- set variable vtk, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(ldo), num2="1"), num2="1")
  substack:
    - add to list ldl, item=data_itemoflist(ldo, index=$vtk)
    - change variable by vtk, value="1"
- set variable vqK, value=data_lengthoflist(ldm)

### define ba %s — `bs/`
- define ba %s
- set variable vqj, value=argument_reporter_string_number(None)
- set variable vqi, value=data_itemoflist(lbk, index=argument_reporter_string_number(None))
- delete all of list ldo
- set variable vtx, value=data_itemoflist(lbm, index=argument_reporter_string_number(None))
- repeat times=subtract(num1=add(num1=data_itemoflist(lbm, index=argument_reporter_string_number(None)), num2=data_itemoflist(lbn, index=argument_reporter_string_number(None))), num2=data_itemoflist(lbm, index=argument_reporter_string_number(None)))
  substack:
    - add to list ldo, item=data_itemoflist(lbu, index=$vtx)
    - change variable by vtx, value="1"
- call @
- call bb
- delete all of list ldl
- delete all of list ldm
- delete all of list ldn
- set variable vqK, value="0"
- call [
- if / else condition=equals(operand1=$vp{, operand2="3")
  substack:
    - call b_ %s
  substack2:
    - call b`
- set variable vty, value=data_itemnumoflist(lz, item=$vqk)
- if condition=greater than(operand1=$vty, operand2="0")
  substack:
    - call b( %s %s
    - set variable vy$, value=$vw*
    - replace list item lG, index=$vty, item=$vy$

### define } %s — `bsk`
- define } %s
- set variable vxM, value=argument_reporter_string_number(None)
- add to list lbv, item=data_itemoflist(lc?, index=$vxM)
- add to list lbw, item=data_itemoflist(lc@, index=$vxM)
- add to list lbx, item=data_itemoflist(lc[, index=$vxM)
- add to list lby, item=data_itemoflist(lc], index=$vxM)
- add to list lbz, item=data_itemoflist(lc^, index=$vxM)
- add to list lbA, item=data_itemoflist(lc_, index=$vxM)
- add to list lbB, item=data_itemoflist(lc`, index=$vxM)
- set variable vy8, value=data_itemoflist(lc^, index=$vxM)
- set variable vy9, value=data_itemoflist(lc[, index=$vxM)
- if condition=less than(operand1=$vy8, operand2=$vy9)
  substack:
    - set variable vy9, value=$vy8
- set variable vy7, value=$vy9
- set variable vy!, value=$vtn
- if condition=less than(operand1=$vy7, operand2=$vy!)
  substack:
    - set variable vy!, value=$vy7
- set variable vtn, value=$vy!
- set variable vy8, value=data_itemoflist(lc^, index=$vxM)
- set variable vy9, value=data_itemoflist(lc[, index=$vxM)
- if condition=greater than(operand1=$vy8, operand2=$vy9)
  substack:
    - set variable vy9, value=$vy8
- set variable vy7, value=$vy9
- set variable vy!, value=$vtp
- if condition=greater than(operand1=$vy7, operand2=$vy!)
  substack:
    - set variable vy!, value=$vy7
- set variable vtp, value=$vy!
- set variable vy8, value=data_itemoflist(lc_, index=$vxM)
- set variable vy9, value=data_itemoflist(lc], index=$vxM)
- if condition=less than(operand1=$vy8, operand2=$vy9)
  substack:
    - set variable vy9, value=$vy8
- set variable vy7, value=$vy9
- set variable vy!, value=$vto
- if condition=less than(operand1=$vy7, operand2=$vy!)
  substack:
    - set variable vy!, value=$vy7
- set variable vto, value=$vy!
- set variable vy8, value=data_itemoflist(lc_, index=$vxM)
- set variable vy9, value=data_itemoflist(lc], index=$vxM)
- if condition=greater than(operand1=$vy8, operand2=$vy9)
  substack:
    - set variable vy9, value=$vy8
- set variable vy7, value=$vy9
- set variable vy!, value=$vtq
- if condition=greater than(operand1=$vy7, operand2=$vy!)
  substack:
    - set variable vy!, value=$vy7
- set variable vtq, value=$vy!

### define ~ — `bsx`
- define ~
- if condition=or(operand1=greater than(operand1=data_lengthoflist(lbu), operand2="120000"), operand2=greater than(operand1=data_lengthoflist(lbv), operand2="100000"))
  substack:
    - delete all of list ldB
    - set variable vtu, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lbm), num2="1"), num2="1")
      substack:
        - set variable vtw, value=add(num1=data_lengthoflist(ldB), num2="1")
        - set variable vtv, value=data_itemoflist(lbm, index=$vtu)
        - repeat times=subtract(num1=add(num1=data_itemoflist(lbm, index=$vtu), num2=data_itemoflist(lbn, index=$vtu)), num2=data_itemoflist(lbm, index=$vtu))
          substack:
            - add to list ldB, item=data_itemoflist(lbu, index=$vtv)
            - change variable by vtv, value="1"
        - replace list item lbm, index=$vtu, item=$vtw
        - change variable by vtu, value="1"
    - delete all of list lbu
    - set variable vtv, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(ldB), num2="1"), num2="1")
      substack:
        - add to list lbu, item=data_itemoflist(ldB, index=$vtv)
        - change variable by vtv, value="1"
    - delete all of list ldB
    - delete all of list ldC
    - delete all of list ldD
    - delete all of list ldE
    - delete all of list ldF
    - delete all of list ldG
    - delete all of list ldH
    - delete all of list ldI
    - set variable vtu, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lbo), num2="1"), num2="1")
      substack:
        - set variable vtw, value=add(num1=data_lengthoflist(ldC), num2="1")
        - set variable vtv, value=data_itemoflist(lbo, index=$vtu)
        - call b^ %s
        - set variable vy#, value=$vw,
        - repeat times=subtract(num1=add(num1=data_itemoflist(lbo, index=$vtu), num2=$vy#), num2=data_itemoflist(lbo, index=$vtu))
          substack:
            - add to list ldC, item=data_itemoflist(lbv, index=$vtv)
            - add to list ldD, item=data_itemoflist(lbw, index=$vtv)
            - add to list ldE, item=data_itemoflist(lbx, index=$vtv)
            - add to list ldF, item=data_itemoflist(lby, index=$vtv)
            - add to list ldG, item=data_itemoflist(lbz, index=$vtv)
            - add to list ldH, item=data_itemoflist(lbA, index=$vtv)
            - add to list ldI, item=data_itemoflist(lbB, index=$vtv)
            - change variable by vtv, value="1"
        - replace list item lbo, index=$vtu, item=$vtw
        - change variable by vtu, value="1"
    - delete all of list lbv
    - delete all of list lbw
    - delete all of list lbx
    - delete all of list lby
    - delete all of list lbz
    - delete all of list lbA
    - delete all of list lbB
    - set variable vtv, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(ldC), num2="1"), num2="1")
      substack:
        - add to list lbv, item=data_itemoflist(ldC, index=$vtv)
        - add to list lbw, item=data_itemoflist(ldD, index=$vtv)
        - add to list lbx, item=data_itemoflist(ldE, index=$vtv)
        - add to list lby, item=data_itemoflist(ldF, index=$vtv)
        - add to list lbz, item=data_itemoflist(ldG, index=$vtv)
        - add to list lbA, item=data_itemoflist(ldH, index=$vtv)
        - add to list lbB, item=data_itemoflist(ldI, index=$vtv)
        - change variable by vtv, value="1"

### define bg — `bt-`
- define bg
- call {
- set variable vtK, value=$vqj
- call bd %s
- set variable vy*, value=$vw6
- call bc %s %s
- set variable vy+, value=$vw5
- set variable vtL, value=$vy+
- replace list item lbm, index=$vtL, item=data_itemoflist(lbm, index=$vtK)
- replace list item lbn, index=$vtL, item=data_itemoflist(lbn, index=$vtK)
- replace list item lbo, index=$vtL, item=data_itemoflist(lbo, index=$vtK)
- replace list item lbp, index=$vtL, item=data_itemoflist(lbp, index=$vtK)
- replace list item lbq, index=$vtL, item=data_itemoflist(lbq, index=$vtK)
- replace list item lbr, index=$vtL, item=data_itemoflist(lbr, index=$vtK)
- replace list item lbs, index=$vtL, item=data_itemoflist(lbs, index=$vtK)
- replace list item lbt, index=$vtL, item=data_itemoflist(lbt, index=$vtK)
- replace list item lbb, index=$vtL, item=data_itemoflist(lbb, index=$vtK)
- set variable vtM, value=add(num1=$vtK, num2="1")
- call bh %s %s
- call ba %s
- call $

### define be %s — `btN`
- define be %s
- call {
- call ba %s
- call $

### define bf — `btQ`
- define bf
- call {
- call -
- set variable vtG, value=add(num1=data_lengthoflist(ldA), num2="1")
- set variable vtH, value="costume"
- if condition=equals(operand1=$vqk, operand2="0")
  substack:
    - set variable vtH, value="backdrop"
- call b$ %s
- set variable vy(, value=$vw)
- set variable vtI, value=$vy(
- repeat until condition=not(operand=equals(operand1=$vtI, operand2="1"))
  substack:
    - change variable by vtG, value="1"
    - call b$ %s
    - set variable vy(, value=$vw)
    - set variable vtI, value=$vy(
- call bc %s %s
- set variable vy(, value=$vw5
- set variable vtJ, value=$vy(
- call ba %s
- call -
- set variable vy(, value=multiply(num1=subtract(num1=data_lengthoflist(ldA), num2="5"), num2="58")
- set variable vy), value="0"
- if condition=greater than(operand1=$vy(, operand2=$vy))
  substack:
    - set variable vy), value=$vy(
- set variable vql, value=$vy)
- call $

### define bh %s %s — `bt[`
- define bh %s %s
- set variable vxO, value=argument_reporter_string_number(None)
- set variable vxP, value=argument_reporter_string_number(None)
- set variable vtN, value=data_itemoflist(lbj, index=$vxO)
- delete item from list lbj, index=$vxO
- insert into list lbj, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbk, index=$vxO)
- delete item from list lbk, index=$vxO
- insert into list lbk, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbl, index=$vxO)
- delete item from list lbl, index=$vxO
- insert into list lbl, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbm, index=$vxO)
- delete item from list lbm, index=$vxO
- insert into list lbm, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbn, index=$vxO)
- delete item from list lbn, index=$vxO
- insert into list lbn, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbo, index=$vxO)
- delete item from list lbo, index=$vxO
- insert into list lbo, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbp, index=$vxO)
- delete item from list lbp, index=$vxO
- insert into list lbp, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbq, index=$vxO)
- delete item from list lbq, index=$vxO
- insert into list lbq, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbr, index=$vxO)
- delete item from list lbr, index=$vxO
- insert into list lbr, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbs, index=$vxO)
- delete item from list lbs, index=$vxO
- insert into list lbs, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbt, index=$vxO)
- delete item from list lbt, index=$vxO
- insert into list lbt, index=$vxP, item=$vtN
- set variable vtN, value=data_itemoflist(lbb, index=$vxO)
- delete item from list lbb, index=$vxO
- insert into list lbb, index=$vxP, item=$vtN

### define bb — `btb`
- define bb
- if / else condition=equals(operand1=$vp{, operand2="v")
  substack:
    - if condition=not(operand=data_listcontainsitem(lc3, item=$vp`))
      substack:
        - set variable vp`, value="select"
  substack2:
    - if condition=not(operand=data_listcontainsitem(lc4, item=$vp`))
      substack:
        - set variable vp`, value="brush"

### define bc %s %s — `bte`
- define bc %s %s
- add to list lbj, item=$vqk
- add to list lbk, item=argument_reporter_string_number(None)
- add to list lbl, item=argument_reporter_string_number(None)
- add to list lbm, item=add(num1=data_lengthoflist(lbu), num2="1")
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="B")
  substack:
    - add to list lbn, item="181"
    - add to list lbu, item="B"
    - repeat times="180"
      substack:
        - add to list lbu, item="0"
  substack2:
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
- set variable vw5, value=data_lengthoflist(lbj)
- stop None

### define bd %s — `btu`
- define bd %s
- set variable vxN, value=argument_reporter_string_number(None)
- set variable vtz, value=$vxN
- set variable vtA, value=$vxN
- set variable vtB, value="2"
- call b$ %s
- set variable vy%, value=$vw)
- set variable vtC, value=$vy%
- if condition=equals(operand1=$vtC, operand2="1")
  substack:
    - set variable vtD, value=""
    - set variable vtE, value=text length(string=$vxN)
    - repeat until condition=not(operand=and(operand1=greater than(operand1=$vtE, operand2="1"), operand2=contains(string1="0123456789", string2=letter of text(letter=$vtE, string=$vxN))))
      substack:
        - change variable by vtE, value="-1"
    - set variable vtF, value="1"
    - repeat times=subtract(num1=add(num1=$vtE, num2="1"), num2="1")
      substack:
        - set variable vtD, value=join text(string1=$vtD, string2=letter of text(letter=$vtF, string=$vxN))
        - change variable by vtF, value="1"
    - set variable vtA, value=$vtD
- repeat until condition=not(operand=equals(operand1=$vtC, operand2="1"))
  substack:
    - set variable vtz, value=join text(string1=$vtA, string2=$vtB)
    - change variable by vtB, value="1"
    - call b$ %s
    - set variable vy%, value=$vw)
    - set variable vtC, value=$vy%
- set variable vw6, value=$vtz
- stop None

### define bn — `bu.`
- define bn
- call bk %s %s %s %s
- set variable vtR, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lcY), num2="1"), num2="1")
  substack:
    - set variable vtS, value=add(num1="30", num2=multiply(num1=operator_mod(num1=subtract(num1=$vtR, num2="1"), num2="4"), num2="33"))
    - set variable vtT, value=subtract(num1="96", num2=multiply(num1=math function(None, num=divide(num1=subtract(num1=$vtR, num2="1"), num2="4")), num2="33"))
    - if condition=equals(operand1=data_itemoflist(lcY, index=$vtR), operand2=$vqf)
      substack:
        - call H %s %s %s %s %s %s
    - call , %s %s %s %s
    - change variable by vtR, value="1"

### define bl — `buA`
- define bl
- set variable vtP, value="-170"
- if condition=equals(operand1=$vqh, operand2="stroke")
  substack:
    - set variable vtP, value="-88"
- call bk %s %s %s %s
- call bm %s %s %s %s %s
- call bm %s %s %s %s %s
- call bm %s %s %s %s %s
- call H %s %s %s %s %s %s
- call H %s %s %s %s %s %s
- pen setPenColorToColor color="15158332"
- pen setPenSizeTo size="2"
- go to x/y x=add(num1=$vtP, num2="14"), y="9"
- pen down
- go to x/y x=add(num1=$vtP, num2="26"), y="19"
- pen up
- if condition=equals(operand1=$vqR, operand2="1")
  substack:
    - pen setPenColorToColor color="8740054"
    - pen setPenSizeTo size="1.5"
    - call G %s %s %s %s
- call K %s %s %s %s %s

### define bm %s %s %s %s %s — `buJ`
- define bm %s %s %s %s %s
- set variable vxU, value=argument_reporter_string_number(None)
- set variable vxV, value=argument_reporter_string_number(None)
- set variable vxW, value=argument_reporter_string_number(None)
- call K %s %s %s %s %s
- call L %s %s
- set variable vy., value=$vwX
- call K %s %s %s %s %s
- pen setPenSizeTo size="9"
- set variable vtQ, value="0"
- repeat times="30"
  substack:
    - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="0")
      substack:
        - set variable vy., value=$vqP
        - if condition=greater than(operand1="30", operand2=$vy.)
          substack:
            - set variable vy., value="30"
        - set variable vy/, value=$vqQ
        - if condition=greater than(operand1="40", operand2=$vy/)
          substack:
            - set variable vy/, value="40"
        - call b %s %s %s
        - set variable vy:, value=$vwT
        - pen setPenColorToColor color=$vy:
      substack2:
        - if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="1")
          substack:
            - set variable vy., value=$vqQ
            - if condition=greater than(operand1="30", operand2=$vy.)
              substack:
                - set variable vy., value="30"
            - call b %s %s %s
            - set variable vy/, value=$vwT
            - pen setPenColorToColor color=$vy/
          substack2:
            - call b %s %s %s
            - set variable vy., value=$vwT
            - pen setPenColorToColor color=$vy.
    - go to x/y x=add(num1=add(num1=$vxU, num2="4"), num2=multiply(num1=$vtQ, num2="5")), y=$vxV
    - pen down
    - go to x/y x=add(num1=add(num1=add(num1=$vxU, num2="4"), num2=multiply(num1=$vtQ, num2="5")), num2="5"), y=$vxV
    - pen up
    - change variable by vtQ, value="1"
- pen setPenColorToColor color="14277081"
- pen setPenSizeTo size="13"
- go to x/y x=add(num1=add(num1=$vxU, num2="4"), num2=multiply(num1=$vxW, num2="1.5")), y=$vxV
- pen down
- pen up
- pen setPenColorToColor color="16777215"
- pen setPenSizeTo size="10"
- pen down
- pen up

### define bi %s — `bup`
- define bi %s
- call -
- if condition=less than(operand1=data_lengthoflist(ldA), operand2="2")
  substack:
    - stop None
- set variable vtO, value=data_itemnumoflist(ldA, item=argument_reporter_string_number(None))
- delete item from list lbj, index=argument_reporter_string_number(None)
- delete item from list lbk, index=argument_reporter_string_number(None)
- delete item from list lbl, index=argument_reporter_string_number(None)
- delete item from list lbm, index=argument_reporter_string_number(None)
- delete item from list lbn, index=argument_reporter_string_number(None)
- delete item from list lbo, index=argument_reporter_string_number(None)
- delete item from list lbp, index=argument_reporter_string_number(None)
- delete item from list lbq, index=argument_reporter_string_number(None)
- delete item from list lbr, index=argument_reporter_string_number(None)
- delete item from list lbs, index=argument_reporter_string_number(None)
- delete item from list lbt, index=argument_reporter_string_number(None)
- delete item from list lbb, index=argument_reporter_string_number(None)
- call -
- set variable vy,, value=subtract(num1=$vtO, num2="1")
- set variable vy-, value="1"
- if condition=greater than(operand1=$vy,, operand2=$vy-)
  substack:
    - set variable vy-, value=$vy,
- call ba %s
- call $

### define bj — `buw`
- define bj
- if / else condition=or(operand1=equals(operand1=$vqh, operand2="fill"), operand2=equals(operand1=$vqh, operand2="stroke"))
  substack:
    - call bl
  substack2:
    - if / else condition=equals(operand1=$vqh, operand2="shapes")
      substack:
        - call bn
      substack2:
        - if / else condition=equals(operand1=$vqh, operand2="font")
          substack:
            - call bo
          substack2:
            - if / else condition=equals(operand1=$vqh, operand2=set variable(vyb, value=argument_reporter_string_number(None)))
              substack:
                - call bp
              substack2:
                - if condition=equals(operand1=$vqh, operand2="cosmenu")
                  substack:
                    - call bk %s %s %s %s
                    - call K %s %s %s %s %s
                    - call K %s %s %s %s %s

### define bk %s %s %s %s — `buy`
- define bk %s %s %s %s
- set variable vxQ, value=argument_reporter_string_number(None)
- set variable vxR, value=argument_reporter_string_number(None)
- set variable vxS, value=argument_reporter_string_number(None)
- set variable vxT, value=argument_reporter_string_number(None)
- call H %s %s %s %s %s %s
- call H %s %s %s %s %s %s
- call H %s %s %s %s %s %s

### define bo — `bu|`
- define bo
- call bk %s %s %s %s
- set variable vtU, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lcX), num2="1"), num2="1")
  substack:
    - set variable vsR, value=subtract(num1="113", num2=multiply(num1=$vtU, num2="20"))
    - if condition=equals(operand1=$vtU, operand2=$vqe)
      substack:
        - call H %s %s %s %s %s %s
    - call K %s %s %s %s %s
    - change variable by vtU, value="1"

### define bv %s — `bv-`
- define bv %s
- set variable vw7, value=less than(operand1=math function(None, num=subtract(num1=$vqG, num2=argument_reporter_string_number(None))), operand2="11")
- stop None

### define bw — `bv=`
- define bw
- if condition=less than(operand1=$vqG, operand2="-110")
  substack:
    - ask and wait question="Costume name"
    - if condition=not(operand=equals(operand1=sensing_answer, operand2=""))
      substack:
        - set variable vqi, value=sensing_answer
        - replace list item lbk, index=$vqj, item=sensing_answer
        - call $
    - stop None
- call bv %s
- set variable vy@, value=$vw7
- if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
  substack:
    - if condition=equals(operand1=$vp{, operand2="b")
      substack:
        - call 4
    - call ^
    - call {
    - call $
    - stop None
  substack2:
    - call bv %s
    - set variable vy@, value=$vw7
    - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
      substack:
        - call _
        - call {
        - call $
        - stop None
      substack2:
        - if / else condition=equals(operand1=$vp{, operand2="v")
          substack:
            - call bv %s
            - set variable vy@, value=$vw7
            - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
              substack:
                - call bV
              substack2:
                - call bv %s
                - set variable vy@, value=$vw7
                - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                  substack:
                    - call bW
                  substack2:
                    - call bv %s
                    - set variable vy@, value=$vw7
                    - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                      substack:
                        - call bX
                      substack2:
                        - call bv %s
                        - set variable vy@, value=$vw7
                        - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                          substack:
                            - call bY
                          substack2:
                            - call bv %s
                            - set variable vy@, value=$vw7
                            - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                              substack:
                                - call bZ
                              substack2:
                                - call bv %s
                                - set variable vy@, value=$vw7
                                - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                                  substack:
                                    - call b0
                                  substack2:
                                    - call bv %s
                                    - set variable vy@, value=$vw7
                                    - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                                      substack:
                                        - call b1
                                      substack2:
                                        - call bv %s
                                        - set variable vy@, value=$vw7
                                        - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                                          substack:
                                            - call b2
                                          substack2:
                                            - call bv %s
                                            - set variable vy@, value=$vw7
                                            - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                                              substack:
                                                - call b3
                                              substack2:
                                                - call bv %s
                                                - set variable vy@, value=$vw7
                                                - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                                                  substack:
                                                    - call b4 %s
                                                  substack2:
                                                    - call bv %s
                                                    - set variable vy@, value=$vw7
                                                    - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                                                      substack:
                                                        - call b4 %s
                                                      substack2:
                                                        - stop None
            - call [
          substack2:
            - call bv %s
            - set variable vy@, value=$vw7
            - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
              substack:
                - call b5
              substack2:
                - call bv %s
                - set variable vy@, value=$vw7
                - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                  substack:
                    - call b6
                  substack2:
                    - call bv %s
                    - set variable vy@, value=$vw7
                    - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                      substack:
                        - call b7
                      substack2:
                        - call bv %s
                        - set variable vy@, value=$vw7
                        - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                          substack:
                            - call b8 %s
                          substack2:
                            - call bv %s
                            - set variable vy@, value=$vw7
                            - if / else condition=or(operand1=equals(operand1=$vy@, operand2="true"), operand2=equals(operand1=$vy@, operand2="1"))
                              substack:
                                - call b8 %s
                              substack2:
                                - stop None
            - call [
- call (

### define br — `bvA`
- define br
- call b %s %s %s
- set variable vy;, value=$vwT
- set variable vtW, value=$vy;
- if condition=equals(operand1=$vqR, operand2="1")
  substack:
    - set variable vtW, value="-1"
- if / else condition=equals(operand1=$vqh, operand2="fill")
  substack:
    - set variable vqa, value=$vtW
  substack2:
    - set variable vqb, value=$vtW
- if condition=equals(operand1=$vp{, operand2="v")
  substack:
    - set variable vtX, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
      substack:
        - if condition=equals(operand1=data_itemoflist(lc*, index=$vtX), operand2="1")
          substack:
            - if / else condition=equals(operand1=$vqh, operand2="fill")
              substack:
                - if / else condition=equals(operand1=data_itemoflist(lc7, index=$vtX), operand2="line")
                  substack:
                    - if condition=not(operand=equals(operand1=$vtW, operand2="-1"))
                      substack:
                        - replace list item lc9, index=$vtX, item=$vtW
                  substack2:
                    - replace list item lc8, index=$vtX, item=$vtW
              substack2:
                - if condition=equals(operand1=data_itemoflist(lc7, index=$vtX), operand2="poly")
                  substack:
                    - replace list item lc9, index=$vtX, item=$vtW
            - call m %s
        - change variable by vtX, value="1"
    - call p

### define bs — `bvL`
- define bs
- set variable vqG, value=mouse x
- set variable vqH, value=mouse y
- set variable vqI, value=divide(num1=subtract(num1=$vqG, num2=$vp}), num2=$vp|)
- set variable vqJ, value=divide(num1=subtract(num1=$vqH, num2=$vp~), num2=$vp|)

### define bt — `bvP`
- define bt
- call bs
- if condition=not(operand=equals(operand1=$vqh, operand2=""))
  substack:
    - call bC
    - stop None
- if condition=equals(operand1=$vp{, operand2="3")
  substack:
    - if / else condition=less than(operand1=$vqG, operand2="-188")
      substack:
        - call bB
      substack2:
        - if / else condition=and(operand1=greater than(operand1=$vqH, operand2="137"), operand2=less than(operand1=$vqG, operand2="-110"))
          substack:
            - call bw
          substack2:
            - if condition=and(operand1=less than(operand1=$vqH, operand2="-150"), operand2=less than(operand1=$vqG, operand2="20"))
              substack:
                - call bz
    - stop None
- if / else condition=less than(operand1=$vqG, operand2="-188")
  substack:
    - call bB
  substack2:
    - if / else condition=and(operand1=greater than(operand1=$vqH, operand2="110"), operand2=less than(operand1=$vqH, operand2="162"))
      substack:
        - if / else condition=greater than(operand1=$vqH, operand2="137")
          substack:
            - call bw
          substack2:
            - call bx
      substack2:
        - call !
        - set variable vy=, value=$vw2
        - if / else condition=and(operand1=and(operand1=less than(operand1=$vqG, operand2="-151"), operand2=less than(operand1=$vqH, operand2="108")), operand2=greater than(operand1=$vqH, operand2=subtract(num1="113", num2=multiply(num1="26", num2=$vy=))))
          substack:
            - call bu
          substack2:
            - if / else condition=and(operand1=less than(operand1=$vqH, operand2="-150"), operand2=or(operand1=less than(operand1=$vqG, operand2="-3"), operand2=greater than(operand1=$vqG, operand2="168")))
              substack:
                - call bz
              substack2:
                - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vqG, operand2="-188"), operand2=less than(operand1=$vqG, operand2="240")), operand2=greater than(operand1=$vqH, operand2="-180")), operand2=less than(operand1=$vqH, operand2="160"))
                  substack:
                    - call bD

### define bu — `bvX`
- define bu
- set variable vra, value=add(num1=round(num=divide(num1=subtract(num1="101", num2=$vqH), num2="26")), num2="1")
- call !
- set variable vy?, value=$vw2
- if condition=and(operand1=not(operand=less than(operand1=$vra, operand2="1")), operand2=not(operand=greater than(operand1=$vra, operand2=$vy?)))
  substack:
    - if condition=and(operand1=equals(operand1=$vp{, operand2="b"), operand2=equals(operand1=$vp`, operand2="select"))
      substack:
        - call 4
    - call 9 %s
    - set variable vy?, value=$vw1
    - set variable vp`, value=$vy?
    - if condition=equals(operand1=$vp`, operand2="shapes")
      substack:
        - set variable vqh, value="shapes"
    - call (

### define bp — `bvf`
- define bp
- call bk %s %s %s %s
- call K %s %s %s %s %s
- call K %s %s %s %s %s
- call K %s %s %s %s %s
- call K %s %s %s %s %s
- call K %s %s %s %s %s
- call K %s %s %s %s %s
- call J %s %s %s %s
- call J %s %s %s %s
- call J %s %s %s %s
- call J %s %s %s %s
- call J %s %s %s %s
- call J %s %s %s %s

### define bq %s — `bvs`
- define bq %s
- set variable vqh, value=argument_reporter_string_number(None)
- if / else condition=equals(operand1=argument_reporter_string_number(None), operand2="fill")
  substack:
    - set variable vtV, value=$vqa
  substack2:
    - set variable vtV, value=$vqb
- set variable vqR, value="0"
- if condition=equals(operand1=$vtV, operand2="-1")
  substack:
    - set variable vqR, value="1"
    - set variable vtV, value="10053375"
- call c %s
- set variable vqO, value=$vq9
- set variable vqP, value=$vq8
- set variable vqQ, value=$vq7

### define bz — `bw+`
- define bz
- if condition=equals(operand1=$vp{, operand2="3")
  substack:
    - if condition=and(operand1=less than(operand1=$vqG, operand2="-90"), operand2=greater than(operand1=$vqG, operand2="-186"))
      substack:
        - call b}
    - stop None
- if condition=and(operand1=less than(operand1=$vqG, operand2="-90"), operand2=greater than(operand1=$vqG, operand2="-186"))
  substack:
    - call bA
    - stop None
- if condition=and(operand1=greater than(operand1=$vqG, operand2="-84"), operand2=less than(operand1=$vqG, operand2="-4"))
  substack:
    - call cg
    - stop None
- call bv %s
- set variable vy_, value=$vw7
- if / else condition=or(operand1=equals(operand1=$vy_, operand2="true"), operand2=equals(operand1=$vy_, operand2="1"))
  substack:
    - set variable vy_, value=divide(num1=$vp|, num2="1.25")
    - set variable vy`, value="0.25"
    - if condition=greater than(operand1=$vy_, operand2=$vy`)
      substack:
        - set variable vy`, value=$vy_
    - set variable vp|, value=$vy`
  substack2:
    - call bv %s
    - set variable vy{, value=$vw7
    - if / else condition=or(operand1=equals(operand1=$vy{, operand2="true"), operand2=equals(operand1=$vy{, operand2="1"))
      substack:
        - set variable vp|, value="0.75"
        - set variable vp}, value="44"
        - set variable vp~, value="-23"
      substack2:
        - call bv %s
        - set variable vy_, value=$vw7
        - if condition=or(operand1=equals(operand1=$vy_, operand2="true"), operand2=equals(operand1=$vy_, operand2="1"))
          substack:
            - set variable vy_, value=multiply(num1=$vp|, num2="1.25")
            - set variable vy`, value="4"
            - if condition=less than(operand1=$vy_, operand2=$vy`)
              substack:
                - set variable vy`, value=$vy_
            - set variable vp|, value=$vy`
- call (

### define bx — `bwI`
- define bx
- if / else condition=and(operand1=greater than(operand1=$vqG, operand2="-160"), operand2=less than(operand1=$vqG, operand2="-126"))
  substack:
    - call bq %s
  substack2:
    - if / else condition=and(operand1=greater than(operand1=$vqG, operand2="-80"), operand2=less than(operand1=$vqG, operand2="-50"))
      substack:
        - call bq %s
      substack2:
        - call bv %s
        - set variable vy[, value=$vw7
        - if / else condition=or(operand1=equals(operand1=$vy[, operand2="true"), operand2=equals(operand1=$vy[, operand2="1"))
          substack:
            - set variable vy[, value=subtract(num1=$vqc, num2="1")
            - set variable vy], value="0"
            - if condition=greater than(operand1=$vy[, operand2=$vy])
              substack:
                - set variable vy], value=$vy[
            - set variable vqc, value=$vy]
            - call by
          substack2:
            - call bv %s
            - set variable vy[, value=$vw7
            - if / else condition=or(operand1=equals(operand1=$vy[, operand2="true"), operand2=equals(operand1=$vy[, operand2="1"))
              substack:
                - set variable vy[, value=add(num1=$vqc, num2="1")
                - set variable vy], value="100"
                - if condition=less than(operand1=$vy[, operand2=$vy])
                  substack:
                    - set variable vy], value=$vy[
                - set variable vqc, value=$vy]
                - call by
              substack2:
                - call bv %s
                - set variable vy[, value=$vw7
                - if / else condition=and(operand1=or(operand1=equals(operand1=$vp`, operand2="brush"), operand2=equals(operand1=$vp`, operand2="eraser")), operand2=or(operand1=equals(operand1=$vy[, operand2="true"), operand2=equals(operand1=$vy[, operand2="1")))
                  substack:
                    - set variable vy[, value=subtract(num1=$vqd, num2="2")
                    - set variable vy], value="1"
                    - if condition=greater than(operand1=$vy[, operand2=$vy])
                      substack:
                        - set variable vy], value=$vy[
                    - set variable vqd, value=$vy]
                  substack2:
                    - call bv %s
                    - set variable vy^, value=$vw7
                    - if / else condition=and(operand1=or(operand1=equals(operand1=$vp`, operand2="brush"), operand2=equals(operand1=$vp`, operand2="eraser")), operand2=or(operand1=equals(operand1=$vy^, operand2="true"), operand2=equals(operand1=$vy^, operand2="1")))
                      substack:
                        - set variable vy[, value=add(num1=$vqd, num2="2")
                        - set variable vy], value="100"
                        - if condition=less than(operand1=$vy[, operand2=$vy])
                          substack:
                            - set variable vy], value=$vy[
                        - set variable vqd, value=$vy]
                      substack2:
                        - if / else condition=and(operand1=and(operand1=equals(operand1=$vp`, operand2="text"), operand2=greater than(operand1=$vqG, operand2="14")), operand2=less than(operand1=$vqG, operand2="112"))
                          substack:
                            - set variable vqh, value="font"
                          substack2:
                            - if / else condition=and(operand1=and(operand1=and(operand1=equals(operand1=$vp{, operand2="b"), operand2=or(operand1=equals(operand1=$vp`, operand2="rect"), operand2=equals(operand1=$vp`, operand2="circle"))), operand2=greater than(operand1=$vqG, operand2="14")), operand2=less than(operand1=$vqG, operand2="58"))
                              substack:
                                - set variable vqg, value="0"
                                - if condition=less than(operand1=$vqG, operand2="36")
                                  substack:
                                    - set variable vqg, value="1"
                              substack2:
                                - if condition=and(operand1=and(operand1=and(operand1=equals(operand1=$vp{, operand2="v"), operand2=equals(operand1=$vp`, operand2="shapes")), operand2=greater than(operand1=$vqG, operand2="14")), operand2=less than(operand1=$vqG, operand2="60"))
                                  substack:
                                    - set variable vqh, value="shapes"
- call (

### define by — `bwY`
- define by
- if condition=equals(operand1=$vp{, operand2="v")
  substack:
    - set variable vtY, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
      substack:
        - if condition=and(operand1=equals(operand1=data_itemoflist(lc*, index=$vtY), operand2="1"), operand2=not(operand=equals(operand1=data_itemoflist(lc7, index=$vtY), operand2="text")))
          substack:
            - replace list item lc!, index=$vtY, item=$vqc
            - call m %s
        - change variable by vtY, value="1"
    - call [

### define bA — `bw_`
- define bA
- if / else condition=equals(operand1=$vp{, operand2="v")
  substack:
    - call v
    - set variable vtZ, value=data_lengthoflist(lc?)
    - call M
    - set variable vt0, value="1"
    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc7), num2="1"), num2="1")
      substack:
        - if / else condition=equals(operand1=data_itemoflist(lc7, index=$vt0), operand2="text")
          substack:
            - call 2 %s
          substack2:
            - call 1 %s %s
        - change variable by vt0, value="1"
    - set variable vp{, value="b"
    - call o
    - set variable vp`, value="brush"
  substack2:
    - call 4
    - call =
    - set variable vt1, value=add(num1=data_lengthoflist(ldk), num2="1")
    - add to list ldk, item="180"
    - set variable vt2, value="2"
    - repeat times="180"
      substack:
        - set variable vtZ, value=data_itemoflist(ldo, index=$vt2)
        - add to list ldk, item=$vtZ
        - change variable by vt2, value="1"
        - repeat times=multiply(num1=$vtZ, num2="3")
          substack:
            - add to list ldk, item=data_itemoflist(ldo, index=$vt2)
            - change variable by vt2, value="1"
    - set variable vp{, value="v"
    - delete all of list lc7
    - delete all of list lc8
    - delete all of list lc9
    - delete all of list lc!
    - delete all of list lc#
    - delete all of list lc$
    - delete all of list lc%
    - delete all of list lc(
    - delete all of list lc)
    - delete all of list lc*
    - delete all of list lc+
    - delete all of list lc,
    - delete all of list lc-
    - delete all of list lc.
    - delete all of list lc/
    - delete all of list lc:
    - delete all of list lc;
    - delete all of list lc=
    - call q %s %s %s %s
    - call r %s %s
    - call r %s %s
    - call r %s %s
    - replace list item lc(, index="1", item=$vt1
    - call o
    - set variable vp`, value="select"
- call [
- call (

### define bB — `bxK`
- define bB
- if condition=less than(operand1=$vqH, operand2="-150")
  substack:
    - set variable vqh, value=set variable(vyb, value=argument_reporter_string_number(None))
    - call (
    - stop None
- call -
- set variable vt3, value=add(num1=math function(None, num=divide(num1=subtract(num1=add(num1="154", num2=$vql), num2=$vqH), num2="58")), num2="1")
- if condition=and(operand1=not(operand=less than(operand1=$vt3, operand2="1")), operand2=not(operand=greater than(operand1=$vt3, operand2=data_lengthoflist(ldA))))
  substack:
    - set variable vt4, value=data_itemoflist(ldA, index=$vt3)
    - call . %s
    - set variable vy|, value=$vw4
    - if condition=and(operand1=and(operand1=and(operand1=equals(operand1=$vt4, operand2=$vqj), operand2=greater than(operand1=$vqG, operand2="-200")), operand2=greater than(operand1=$vqH, operand2=subtract(num1=$vy|, num2="9"))), operand2=greater than(operand1=data_lengthoflist(ldA), operand2="1"))
      substack:
        - call bi %s
        - stop None
    - set variable vt5, value=$vqH
    - set variable vt6, value=$vql
    - set variable vt7, value="0"
    - repeat until condition=not(operand=mouse down?)
      substack:
        - if condition=greater than(operand1=math function(None, num=subtract(num1=mouse y, num2=$vt5)), operand2="4")
          substack:
            - set variable vt7, value="1"
            - set variable vy}, value=subtract(num1=$vt6, num2=subtract(num1=$vt5, num2=mouse y))
            - set variable vza, value=subtract(num1=data_lengthoflist(ldA), num2="5")
            - set variable vzb, value="0"
            - if condition=greater than(operand1=$vza, operand2=$vzb)
              substack:
                - set variable vzb, value=$vza
            - set variable vy~, value=multiply(num1=$vzb, num2="58")
            - if condition=less than(operand1=$vy}, operand2=$vy~)
              substack:
                - set variable vy~, value=$vy}
            - set variable vy|, value=$vy~
            - set variable vzc, value="0"
            - if condition=greater than(operand1=$vy|, operand2=$vzc)
              substack:
                - set variable vzc, value=$vy|
            - set variable vql, value=$vzc
            - call $
    - if / else condition=and(operand1=equals(operand1=$vt7, operand2="0"), operand2=not(operand=equals(operand1=$vt4, operand2=$vqj)))
      substack:
        - call be %s
      substack2:
        - if condition=and(operand1=equals(operand1=$vt7, operand2="0"), operand2=less than(operand1=subtract(num1=timer, num2=$vqE), operand2="1.1"))
          substack:
            - set variable vqh, value="cosmenu"
            - call . %s
            - set variable vy}, value=$vw4
            - set variable vy|, value=subtract(num1=$vy}, num2="4")
            - set variable vy~, value="140"
            - if condition=less than(operand1=$vy|, operand2=$vy~)
              substack:
                - set variable vy~, value=$vy|
            - set variable vqF, value=$vy~
            - call (
    - set variable vqE, value=timer

### define bC — `bx~`
- define bC
- set variable vt8, value=$vqh
- if condition=equals(operand1=$vqh, operand2="cosmenu")
  substack:
    - set variable vqh, value=""
    - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vqG, operand2="-186"), operand2=less than(operand1=$vqG, operand2="-100")), operand2=less than(operand1=$vqH, operand2=$vqF)), operand2=greater than(operand1=$vqH, operand2=subtract(num1=$vqF, num2="46")))
      substack:
        - if / else condition=greater than(operand1=$vqH, operand2=subtract(num1=$vqF, num2="23"))
          substack:
            - call bg
          substack2:
            - if condition=greater than(operand1=data_lengthoflist(ldA), operand2="1")
              substack:
                - call bi %s
    - call $
    - stop None
- if / else condition=or(operand1=equals(operand1=$vqh, operand2="fill"), operand2=equals(operand1=$vqh, operand2="stroke"))
  substack:
    - set variable vt9, value="-170"
    - if condition=equals(operand1=$vqh, operand2="stroke")
      substack:
        - set variable vt9, value="-88"
    - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vqG, operand2=$vt9), operand2=less than(operand1=$vqG, operand2=add(num1=$vt9, num2="172"))), operand2=greater than(operand1=$vqH, operand2="2")), operand2=less than(operand1=$vqH, operand2="113"))
      substack:
        - if condition=and(operand1=less than(operand1=$vqH, operand2="24"), operand2=less than(operand1=$vqG, operand2=add(num1=$vt9, num2="70")))
          substack:
            - set variable vqR, value=subtract(num1="1", num2=$vqR)
            - call br
            - call [
            - call (
            - stop None
        - set variable vt!, value="-1"
        - if condition=less than(operand1=math function(None, num=subtract(num1=$vqH, num2="92")), operand2="9")
          substack:
            - set variable vt!, value="0"
        - if condition=less than(operand1=math function(None, num=subtract(num1=$vqH, num2="62")), operand2="9")
          substack:
            - set variable vt!, value="1"
        - if condition=less than(operand1=math function(None, num=subtract(num1=$vqH, num2="32")), operand2="9")
          substack:
            - set variable vt!, value="2"
        - if condition=greater than(operand1=$vt!, operand2="-1")
          substack:
            - set variable vqR, value="0"
            - repeat until condition=not(operand=mouse down?)
              substack:
                - set variable vze, value=divide(num1=subtract(num1=subtract(num1=mouse x, num2=$vt9), num2="14"), num2="1.5")
                - set variable vzf, value="100"
                - if condition=less than(operand1=$vze, operand2=$vzf)
                  substack:
                    - set variable vzf, value=$vze
                - set variable vzd, value=$vzf
                - set variable vzg, value="0"
                - if condition=greater than(operand1=$vzd, operand2=$vzg)
                  substack:
                    - set variable vzg, value=$vzd
                - set variable vt(, value=$vzg
                - if / else condition=equals(operand1=$vt!, operand2="0")
                  substack:
                    - set variable vqO, value=$vt(
                  substack2:
                    - if / else condition=equals(operand1=$vt!, operand2="1")
                      substack:
                        - set variable vqP, value=$vt(
                      substack2:
                        - set variable vqQ, value=$vt(
                - call br
                - call (
            - call [
        - stop None
  substack2:
    - if / else condition=equals(operand1=$vqh, operand2="shapes")
      substack:
        - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vqG, operand2="10"), operand2=less than(operand1=$vqG, operand2="150")), operand2=greater than(operand1=$vqH, operand2="-40")), operand2=less than(operand1=$vqH, operand2="113"))
          substack:
            - set variable vt#, value=math function(None, num=divide(num1=subtract(num1=$vqG, num2="14"), num2="33"))
            - set variable vt$, value=math function(None, num=divide(num1=subtract(num1="112", num2=$vqH), num2="33"))
            - set variable vt%, value=add(num1=add(num1=multiply(num1=$vt$, num2="4"), num2=$vt#), num2="1")
            - if condition=and(operand1=and(operand1=and(operand1=not(operand=less than(operand1=$vt#, operand2="0")), operand2=less than(operand1=$vt#, operand2="4")), operand2=not(operand=less than(operand1=$vt%, operand2="1"))), operand2=not(operand=greater than(operand1=$vt%, operand2=data_lengthoflist(lcY))))
              substack:
                - set variable vqf, value=data_itemoflist(lcY, index=$vt%)
                - set variable vp`, value="shapes"
      substack2:
        - if / else condition=equals(operand1=$vqh, operand2="font")
          substack:
            - if condition=and(operand1=greater than(operand1=$vqG, operand2="14"), operand2=less than(operand1=$vqG, operand2="120"))
              substack:
                - set variable vt), value=add(num1=math function(None, num=divide(num1=subtract(num1="113", num2=$vqH), num2="20")), num2="1")
                - if condition=and(operand1=not(operand=less than(operand1=$vt), operand2="1")), operand2=not(operand=greater than(operand1=$vt), operand2=data_lengthoflist(lcX))))
                  substack:
                    - set variable vqe, value=$vt)
                    - set variable vt*, value="1"
                    - repeat times=subtract(num1=add(num1=data_lengthoflist(lc*), num2="1"), num2="1")
                      substack:
                        - if condition=and(operand1=equals(operand1=data_itemoflist(lc*, index=$vt*), operand2="1"), operand2=equals(operand1=data_itemoflist(lc7, index=$vt*), operand2="text"))
                          substack:
                            - replace list item lc), index=$vt*, item=$vqe
                            - call m %s
                        - change variable by vt*, value="1"
                    - call [
          substack2:
            - if condition=equals(operand1=$vqh, operand2=set variable(vyb, value=argument_reporter_string_number(None)))
              substack:
                - set variable vqh, value=""
                - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vqG, operand2="-186"), operand2=less than(operand1=$vqG, operand2="-80")), operand2=greater than(operand1=$vqH, operand2="-150")), operand2=less than(operand1=$vqH, operand2="-4"))
                  substack:
                    - set variable vtX, value=math function(None, num=divide(num1=subtract(num1="-6", num2=$vqH), num2="22"))
                    - if / else condition=equals(operand1=$vtX, operand2="0")
                      substack:
                        - call cj %s
                      substack2:
                        - if / else condition=equals(operand1=$vtX, operand2="1")
                          substack:
                            - call cj %s
                          substack2:
                            - if / else condition=equals(operand1=$vtX, operand2="2")
                              substack:
                                - call b| %s %s
                              substack2:
                                - if / else condition=equals(operand1=$vtX, operand2="3")
                                  substack:
                                    - call bf
                                  substack2:
                                    - if / else condition=equals(operand1=$vtX, operand2="4")
                                      substack:
                                        - call bg
                                      substack2:
                                        - call bf
                                        - call bA
                                        - call $
                    - stop None
- set variable vqh, value=""
- if / else condition=equals(operand1=$vt8, operand2=set variable(vyb, value=argument_reporter_string_number(None)))
  substack:
    - call $
  substack2:
    - call (

### define bD — `by+`
- define bD
- if condition=equals(operand1=$vp{, operand2="b")
  substack:
    - call b9
    - stop None
- if / else condition=equals(operand1=$vp`, operand2="select")
  substack:
    - call bL
  substack2:
    - if / else condition=equals(operand1=$vp`, operand2="reshape")
      substack:
        - call bP
      substack2:
        - if / else condition=equals(operand1=$vp`, operand2="brush")
          substack:
            - call bQ
          substack2:
            - if / else condition=equals(operand1=$vp`, operand2="eraser")
              substack:
                - call bR
              substack2:
                - if / else condition=equals(operand1=$vp`, operand2="fill")
                  substack:
                    - call bH %s %s
                    - set variable vzh, value=$vw#
                    - set variable vt+, value=$vzh
                    - if condition=greater than(operand1=$vt+, operand2="0")
                      substack:
                        - if / else condition=equals(operand1=data_itemoflist(lc7, index=$vt+), operand2="line")
                          substack:
                            - replace list item lc9, index=$vt+, item=$vqa
                          substack2:
                            - replace list item lc8, index=$vt+, item=$vqa
                        - call m %s
                        - call `
                  substack2:
                    - if / else condition=equals(operand1=$vp`, operand2="text")
                      substack:
                        - call bS
                      substack2:
                        - call bT

### define bE %s %s %s %s %s %s — `by=`
- define bE %s %s %s %s %s %s
- set variable vxX, value=argument_reporter_string_number(None)
- set variable vxY, value=argument_reporter_string_number(None)
- set variable vt,, value=subtract(num1=argument_reporter_string_number(None), num2=$vxX)
- set variable vt-, value=subtract(num1=argument_reporter_string_number(None), num2=$vxY)
- set variable vt., value=add(num1=multiply(num1=$vt,, num2=$vt,), num2=multiply(num1=$vt-, num2=$vt-))
- set variable vt/, value="0"
- if condition=greater than(operand1=$vt., operand2="0")
  substack:
    - set variable vzj, value=divide(num1=add(num1=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vxX), num2=$vt,), num2=multiply(num1=subtract(num1=argument_reporter_string_number(None), num2=$vxY), num2=$vt-)), num2=$vt.)
    - set variable vzk, value="1"
    - if condition=less than(operand1=$vzj, operand2=$vzk)
      substack:
        - set variable vzk, value=$vzj
    - set variable vzi, value=$vzk
    - set variable vzl, value="0"
    - if condition=greater than(operand1=$vzi, operand2=$vzl)
      substack:
        - set variable vzl, value=$vzi
    - set variable vt/, value=$vzl
- set variable vt:, value=subtract(num1=add(num1=$vxX, num2=multiply(num1=$vt/, num2=$vt,)), num2=argument_reporter_string_number(None))
- set variable vt;, value=subtract(num1=add(num1=$vxY, num2=multiply(num1=$vt/, num2=$vt-)), num2=argument_reporter_string_number(None))
- set variable vw8, value=math function(None, num=add(num1=multiply(num1=$vt:, num2=$vt:), num2=multiply(num1=$vt;, num2=$vt;)))
- stop None

### define bI %s %s %s — `bz*`
- define bI %s %s %s
- set variable vx6, value=argument_reporter_string_number(None)
- set variable vx7, value=argument_reporter_string_number(None)
- if condition=equals(operand1=data_itemoflist(lc7, index=$vx6), operand2="text")
  substack:
    - set variable vw$, value="1"
    - stop None
- if condition=equals(operand1=data_itemoflist(lc7, index=$vx6), operand2="img")
  substack:
    - set variable vw$, value="0"
    - stop None
- set variable vt^, value="0"
- set variable vt_, value=data_itemoflist(lc#, index=$vx6)
- set variable vs2, value=data_itemoflist(lc#, index=$vx6)
- set variable vt`, value=subtract(num1=add(num1=data_itemoflist(lc#, index=$vx6), num2=data_itemoflist(lc$, index=$vx6)), num2="1")
- repeat until condition=not(operand=not(operand=greater than(operand1=$vs2, operand2=$vt`)))
  substack:
    - if condition=or(operand1=equals(operand1=data_itemoflist(lc;, index=$vs2), operand2="B"), operand2=equals(operand1=$vs2, operand2=$vt`))
      substack:
        - set variable vt{, value=subtract(num1=$vs2, num2="1")
        - if condition=and(operand1=equals(operand1=$vs2, operand2=$vt`), operand2=not(operand=equals(operand1=data_itemoflist(lc;, index=$vs2), operand2="B")))
          substack:
            - set variable vt{, value=$vs2
        - set variable vt|, value=$vt_
        - repeat times=subtract(num1=add(num1=$vt{, num2="1"), num2=$vt_)
          substack:
            - set variable vs5, value=add(num1=$vt|, num2="1")
            - if condition=greater than(operand1=$vs5, operand2=$vt{)
              substack:
                - set variable vs5, value=$vt_
            - set variable vt}, value=data_itemoflist(lc=, index=$vt|)
            - set variable vt~, value=data_itemoflist(lc=, index=$vs5)
            - if condition=or(operand1=and(operand1=greater than(operand1=$vt}, operand2=$vx7), operand2=not(operand=greater than(operand1=$vt~, operand2=$vx7))), operand2=and(operand1=greater than(operand1=$vt~, operand2=$vx7), operand2=not(operand=greater than(operand1=$vt}, operand2=$vx7))))
              substack:
                - if condition=less than(operand1=argument_reporter_string_number(None), operand2=add(num1=data_itemoflist(lc;, index=$vt|), num2=divide(num1=multiply(num1=subtract(num1=$vx7, num2=$vt}), num2=subtract(num1=data_itemoflist(lc;, index=$vs5), num2=data_itemoflist(lc;, index=$vt|))), num2=subtract(num1=$vt~, num2=$vt}))))
                  substack:
                    - set variable vt^, value=subtract(num1="1", num2=$vt^)
            - change variable by vt|, value="1"
        - set variable vt_, value=add(num1=$vs2, num2="1")
    - change variable by vs2, value="1"
- set variable vw$, value=$vt^
- stop None

### define bH %s %s — `bzM`
- define bH %s %s
- set variable vx4, value=argument_reporter_string_number(None)
- set variable vx5, value=argument_reporter_string_number(None)
- set variable vt[, value=divide(num1="4", num2=$vp|)
- set variable vt], value=data_lengthoflist(lc7)
- repeat until condition=not(operand=greater than(operand1=$vt], operand2="0"))
  substack:
    - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vx4, operand2=subtract(num1=data_itemoflist(lc-, index=$vt]), num2=$vt[)), operand2=less than(operand1=$vx4, operand2=add(num1=data_itemoflist(lc/, index=$vt]), num2=$vt[))), operand2=greater than(operand1=$vx5, operand2=subtract(num1=data_itemoflist(lc., index=$vt]), num2=$vt[))), operand2=less than(operand1=$vx5, operand2=add(num1=data_itemoflist(lc:, index=$vt]), num2=$vt[)))
      substack:
        - if condition=or(operand1=equals(operand1=data_itemoflist(lc7, index=$vt]), operand2="poly"), operand2=equals(operand1=data_itemoflist(lc7, index=$vt]), operand2="text"))
          substack:
            - call bI %s %s %s
            - set variable vzo, value=$vw$
            - if condition=equals(operand1=$vzo, operand2="1")
              substack:
                - set variable vw#, value=$vt]
                - stop None
        - call bF %s %s %s %s
        - set variable vzo, value=$vw9
        - if condition=equals(operand1=$vzo, operand2="1")
          substack:
            - set variable vw#, value=$vt]
            - stop None
    - change variable by vt], value="-1"
- set variable vw#, value="0"
- stop None

### define bF %s %s %s %s — `bzd`
- define bF %s %s %s %s
- set variable vxZ, value=argument_reporter_string_number(None)
- set variable vx0, value=argument_reporter_string_number(None)
- set variable vx1, value=argument_reporter_string_number(None)
- set variable vt=, value=data_itemoflist(lc+, index=$vxZ)
- repeat times=subtract(num1=add(num1=data_itemoflist(lc+, index=$vxZ), num2=data_itemoflist(lc,, index=$vxZ)), num2=data_itemoflist(lc+, index=$vxZ))
  substack:
    - if / else condition=equals(operand1=data_itemoflist(lc?, index=$vt=), operand2="2")
      substack:
        - call bE %s %s %s %s %s %s
        - set variable vzm, value=$vw8
        - if condition=less than(operand1=$vzm, operand2=add(num1=divide(num1=data_itemoflist(lc`, index=$vt=), num2="2"), num2=$vx1))
          substack:
            - set variable vw9, value="1"
            - stop None
      substack2:
        - if condition=less than(operand1=math function(None, num=subtract(num1=data_itemoflist(lc], index=$vt=), num2=argument_reporter_string_number(None))), operand2=add(num1=divide(num1=data_itemoflist(lc`, index=$vt=), num2="2"), num2="0.5"))
          substack:
            - if condition=and(operand1=not(operand=less than(operand1=$vx0, operand2=subtract(num1=data_itemoflist(lc[, index=$vt=), num2=$vx1))), operand2=not(operand=greater than(operand1=$vx0, operand2=add(num1=data_itemoflist(lc^, index=$vt=), num2=$vx1))))
              substack:
                - set variable vw9, value="1"
                - stop None
    - change variable by vt=, value="1"
- set variable vw9, value="0"
- stop None

### define bG %s %s — `bzv`
- define bG %s %s
- set variable vx2, value=argument_reporter_string_number(None)
- set variable vx3, value=argument_reporter_string_number(None)
- set variable vt?, value=divide(num1="4", num2=$vp|)
- set variable vt@, value=data_lengthoflist(lc7)
- repeat until condition=not(operand=greater than(operand1=$vt@, operand2="0"))
  substack:
    - if condition=and(operand1=and(operand1=and(operand1=greater than(operand1=$vx2, operand2=subtract(num1=data_itemoflist(lc-, index=$vt@), num2=$vt?)), operand2=less than(operand1=$vx2, operand2=add(num1=data_itemoflist(lc/, index=$vt@), num2=$vt?))), operand2=greater than(operand1=$vx3, operand2=subtract(num1=data_itemoflist(lc., index=$vt@), num2=$vt?))), operand2=less than(operand1=$vx3, operand2=add(num1=data_itemoflist(lc:, index=$vt@), num2=$vt?)))
      substack:
        - if condition=or(operand1=equals(operand1=data_itemoflist(lc7, index=$vt@), operand2="text"), operand2=equals(operand1=data_itemoflist(lc7, index=$vt@), operand2="img"))
          substack:
            - set variable vw!, value=$vt@
            - stop None
        - call bF %s %s %s %s
        - set variable vzn, value=$vw9
        - if condition=equals(operand1=$vzn, operand2="1")
          substack:
            - set variable vw!, value=$vt@
            - stop None
    - change variable by vt@, value="-1"
- set variable vw!, value="0"
- stop None

### define bJ — `bz~`
- define bJ
- call u
- set variable vzp, value=$vwU
- if condition=equals(operand1=$vzp, operand2="0")
  substack:
    - set variable vw%, value="0"
    - stop None
- call x
- set variable vua, value=subtract(num1=add(num1=$vp}, num2=multiply(num1=$vry, num2=$vp|)), num2="3")
- set variable vub, value=subtract(num1=add(num1=$vp~, num2=multiply(num1=$vrz, num2=$vp|)), num2="3")
- set variable vuc, value=add(num1=add(num1=$vp}, num2=multiply(num1=$vrA, num2=$vp|)), num2="3")
- set variable vud, value=add(num1=add(num1=$vp~, num2=multiply(num1=$vrB, num2=$vp|)), num2="3")
- set variable vue, value=divide(num1=add(num1=$vua, num2=$vuc), num2="2")
- set variable vuf, value=divide(num1=add(num1=$vub, num2=$vud), num2="2")
- call bK %s %s
- set variable vzp, value=$vw(
- if condition=or(operand1=equals(operand1=$vzp, operand2="true"), operand2=equals(operand1=$vzp, operand2="1"))
  substack:
    - set variable vw%, value="9"
    - stop None
- call bK %s %s
- set variable vzp, value=$vw(
- if condition=or(operand1=equals(operand1=$vzp, operand2="true"), operand2=equals(operand1=$vzp, operand2="1"))
  substack:
    - set variable vw%, value="1"
    - stop None
- call bK %s %s
- set variable vzp, value=$vw(
- if condition=or(operand1=equals(operand1=$vzp, operand2="true"), operand2=equals(operand1=$vzp, operand2="1"))
  substack:
    - set variable vw%, value="2"
    - stop None
- call bK %s %s
- set variable vzp, value=$vw(
- if condition=or(operand1=equals(operand1=$vzp, operand2="true"), operand2=equals(operand1=$vzp, operand2="1"))
  substack:
    - set variable vw%, value="3"
    - stop None
- call bK %s %s
- set variable vzp, value=$vw(
- if condition=or(operand1=equals(operand1=$vzp, operand2="true"), operand2=equals(operand1=$vzp, operand2="1"))
  substack:
    - set variable vw%, value="4"
    - stop None
- call bK %s %s
- set variable vzp, value=$vw(
- if condition=or(operand1=equals(operand1=$vzp, operand2="true"), operand2=equals(operand1=$vzp, operand2="1"))
  substack:
    - set variable vw%, value="5"
    - stop None
- call bK %s %s
- set variable vzp, value=$vw(
- if condition=or(operand1=equals(operand1=$vzp, operand2="true"), operand2=equals(operand1=$vzp, operand2="1"))
  substack:
    - set variable vw%, value="6"
    - stop None
- call bK %s %s
- set variable vzp, value=$vw(
- if condition=or(operand1=equals(operand1=$vzp, operand2="true"), operand2=equals(operand1=$vzp, operand2="1"))
  substack:
    - set variable vw%, value="7"
    - stop None
- call bK %s %s
- set variable vzp, value=$vw(
- if condition=or(operand1=equals(operand1=$vzp, operand2="true"), operand2=equals(operand1=$vzp, operand2="1"))
  substack:
    - set variable vw%, value="8"
    - stop None
- set variable vw%, value="0"
- stop None

### when I receive mX — `dCh`
- when I receive mX
- stop None
- hide

### when I receive m1 — `ds``
- when I receive m1
- set variable vqk, value=$vbo
- set variable vu], value="costume"
- if condition=equals(operand1=$vqk, operand2="0")
  substack:
    - set variable vu], value="backdrop"
- set variable vu^, value="1"
- call b$ %s
- set variable vzK, value=$vw)
- set variable vu_, value=$vzK
- repeat until condition=not(operand=equals(operand1=$vu_, operand2="1"))
  substack:
    - change variable by vu^, value="1"
    - call b$ %s
    - set variable vzK, value=$vw)
    - set variable vu_, value=$vzK
- call bc %s %s
- set variable vu`, value=data_itemnumoflist(lz, item=$vqk)
- if condition=greater than(operand1=$vu`, operand2="0")
  substack:
    - call b( %s %s
    - set variable vzK, value=$vw*
    - replace list item lG, index=$vu`, item=$vzK

### when I receive mY — `dsu`
- when I receive mY
- hide
- motion setrotationstyle None
- point in direction direction="90"
- if condition=equals(operand1=$vqD, operand2="0")
  substack:
    - call b!
- call b)
- call $
- forever
  substack:
    - if / else condition=mouse down?
      substack:
        - call bt
        - wait until condition=not(operand=mouse down?)
      substack2:
        - if condition=not(operand=equals(operand1=$vp{, operand2="3"))
          substack:
            - call b#

### when I receive m3 — `dtD`
- when I receive m3
- set variable vqD, value="0"
- set variable vp{, value="v"

### when I receive m4 — `dtF`
- when I receive m4
- if condition=equals(operand1=$vqD, operand2="0")
  substack:
    - call b!
- delete all of list lbv
- delete all of list lbw
- delete all of list lbx
- delete all of list lby
- delete all of list lbz
- delete all of list lbA
- delete all of list lbB
- delete all of list lbo
- delete all of list lbp
- delete all of list lbq
- delete all of list lbr
- delete all of list lbs
- delete all of list lbt
- repeat times=data_lengthoflist(lbj)
  substack:
    - add to list lbo, item="1"
    - add to list lbp, item="0"
    - add to list lbq, item="-1"
    - add to list lbr, item="-1"
    - add to list lbs, item="1"
    - add to list lbt, item="1"
- set variable vva, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lbj), num2="1"), num2="1")
  substack:
    - set variable vqj, value=$vva
    - set variable vqk, value=data_itemoflist(lbj, index=$vva)
    - delete all of list ldo
    - set variable vvb, value=data_itemoflist(lbm, index=$vva)
    - repeat times=subtract(num1=add(num1=data_itemoflist(lbm, index=$vva), num2=data_itemoflist(lbn, index=$vva)), num2=data_itemoflist(lbm, index=$vva))
      substack:
        - add to list ldo, item=data_itemoflist(lbu, index=$vvb)
        - change variable by vvb, value="1"
    - call @
    - if / else condition=equals(operand1=$vp{, operand2="3")
      substack:
        - call b] %s %s
      substack2:
        - call |
    - change variable by vva, value="1"

### when I receive m2 — `dth`
- when I receive m2
- if condition=equals(operand1=$vqD, operand2="0")
  substack:
    - call b!
- set variable vu{, value="1"
- set variable vu|, value="0"
- repeat until condition=not(operand=not(operand=greater than(operand1=$vu{, operand2=data_lengthoflist(lc6))))
  substack:
    - if / else condition=equals(operand1=data_itemoflist(lc6, index=$vu{), operand2=procedures_prototype(adz=argument_reporter_string_number(None), ada=argument_reporter_string_number(None), adb=argument_reporter_string_number(None), adc=argument_reporter_string_number(None), add=argument_reporter_string_number(None), ade=argument_reporter_string_number(None), adf=argument_reporter_string_number(None)))
      substack:
        - if condition=equals(operand1=$vu|, operand2="1")
          substack:
            - call {
        - set variable vqk, value=data_itemoflist(lc6, index=add(num1=$vu{, num2="1"))
        - call bc %s %s
        - set variable vzK, value=$vw5
        - call ba %s
        - set variable vu|, value="1"
        - change variable by vu{, value="3"
      substack2:
        - call q %s %s %s %s
        - set variable vu~, value=data_itemoflist(lc6, index=add(num1=$vu{, num2="4"))
        - change variable by vu{, value="5"
        - repeat times=$vu~
          substack:
            - call r %s %s
            - change variable by vu{, value="2"
        - call m %s
- if condition=equals(operand1=$vu|, operand2="1")
  substack:
    - call {
- set variable vu}, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(lG), num2="1"), num2="1")
  substack:
    - replace list item lG, index=$vu}, item="1"
    - change variable by vu}, value="1"

### when I receive m9 — `dyJ`
- when I receive m9
- show
- pen up
- call /
- call J %s %s %s %s
- call K %s %s %s %s %s
- call bj
- hide

### when I receive m! — `dyL`
- when I receive m!
- if condition=and(operand1=equals(operand1=$vqD, operand2="1"), operand2=equals(operand1=$vp{, operand2="3"))
  substack:
    - call b{
    - call b`

### when I receive m5 — `dyq`
- when I receive m5
- call b] %s %s
