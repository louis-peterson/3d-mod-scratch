# Parser

- Stage: False
- Blocks: 421
- Variables: 23
- Lists: 2
- Costumes: 1
- Sounds: 0

Block names and values are kept as exported. This is a readable structural
dump, not executable JavaScript or a translated implementation.

## Scripts and custom blocks

### define d %n %s — `ai-`
- define d %n %s
- set variable vb7, value=argument_reporter_string_number(None)
- add to list lbC, item=$vbL
- set variable vbM, value="1"
- set variable vbN, value=""
- set variable vbP, value="0"
- set variable vbQ, value="0"
- set variable vbR, value=add(num1=argument_reporter_string_number(None), num2="6")
- repeat times=text length(string=$vb7)
  substack:
    - set variable vbO, value=letter of text(letter=$vbM, string=$vb7)
    - if / else condition=or(operand1=or(operand1=equals(operand1=$vbO, operand2="("), operand2=equals(operand1=$vbO, operand2="[")), operand2=and(operand1=equals(operand1=$vbO, operand2="<"), operand2=not(operand=equals(operand1=letter of text(letter=add(num1=$vbM, num2="1"), string=$vb7), operand2=" "))))
      substack:
        - set variable vbP, value=$vbO
        - if condition=greater than(operand1=$vbN, operand2="")
          substack:
            - call f %s %s
            - set variable vbN, value=""
            - set variable vbQ, value="0"
            - replace list item lf, index=$vbR, item=$vbL
            - set variable vbR, value=add(num1=$vbL, num2="9")
      substack2:
        - if / else condition=or(operand1=or(operand1=equals(operand1=$vbO, operand2=")"), operand2=equals(operand1=$vbO, operand2="]")), operand2=or(operand1=and(operand1=equals(operand1=$vbO, operand2=">"), operand2=greater than(operand1=$vbP, operand2="")), operand2=equals(operand1=$vbO, operand2=".")))
          substack:
            - if / else condition=equals(operand1=$vbP, operand2=".")
              substack:
                - replace list item lf, index=add(num1=$vbR, num2="1"), item=$vbN
                - set variable vbP, value=""
                - if condition=equals(operand1=$vbN, operand2="va")
                  substack:
                    - replace list item lf, index=subtract(num1=$vbR, num2="4"), item=sensing_of(None, object=sensing_of_object_menu(None))
                - if condition=equals(operand1=$vbN, operand2="ls")
                  substack:
                    - replace list item lf, index=subtract(num1=$vbR, num2="4"), item=sensing_of(None, object=sensing_of_object_menu(None))
                - if condition=equals(operand1=$vbN, operand2="ev")
                  substack:
                    - replace list item lf, index=subtract(num1=$vbR, num2="4"), item=sensing_of(None, object=sensing_of_object_menu(None))
              substack2:
                - if / else condition=equals(operand1=$vbP, operand2="(")
                  substack:
                    - call f %s %s
                  substack2:
                    - if / else condition=equals(operand1=$vbP, operand2="[")
                      substack:
                        - call f %s %s
                      substack2:
                        - call f %s %s
                - replace list item lf, index=$vbR, item=$vbL
                - set variable vbR, value=add(num1=$vbL, num2="9")
                - if / else condition=equals(operand1=$vbO, operand2=".")
                  substack:
                    - set variable vbP, value="."
                  substack2:
                    - set variable vbP, value=""
            - set variable vbN, value=""
            - set variable vbQ, value="0"
          substack2:
            - if / else condition=equals(operand1=$vbO, operand2=" ")
              substack:
                - if condition=greater than(operand1=$vbN, operand2="")
                  substack:
                    - set variable vbQ, value="1"
              substack2:
                - if / else condition=greater than(operand1=$vbQ, operand2="0")
                  substack:
                    - set variable vbN, value=join text(string1=$vbN, string2=join text(string1=" ", string2=$vbO))
                    - set variable vbQ, value="0"
                  substack2:
                    - set variable vbN, value=join text(string1=$vbN, string2=$vbO)
    - change variable by vbM, value="1"
- if condition=greater than(operand1=$vbN, operand2="")
  substack:
    - call f %s %s
    - replace list item lf, index=$vbR, item=$vbL
- call e

### define a %n — `aiA`
- define a %n
- if condition=greater than(operand1=argument_reporter_string_number(None), operand2="0")
  substack:
    - call a %n
    - call a %n
    - call a %n
    - call a %n
    - replace list item lf, index=add(num1=argument_reporter_string_number(None), num2="9"), item=$vm
    - set variable vm, value=argument_reporter_string_number(None)

### define b %s %n %n %b — `aiM`
- define b %s %n %n %b
- delete item from list lbC, index="all"
- call f %s %s
- if / else condition=argument_reporter_boolean(None)
  substack:
    - add to list ll, item=$vbL
  substack2:
    - add to list lg, item=$vbL
- replace list item lf, index=add(num1=$vbL, num2="1"), item=argument_reporter_string_number(None)
- replace list item lf, index=add(num1=$vbL, num2="2"), item=argument_reporter_string_number(None)
- call d %n %s

### define c %n — `aiu`
- define c %n
- set variable vbU, value="1"
- set variable vbT, value="1"
- repeat until condition=equals(operand1=$vbU, operand2=$vo)
  substack:
    - if condition=equals(operand1=data_itemoflist(lbD, index=$vbT), operand2="---")
      substack:
        - change variable by vbU, value="1"
    - change variable by vbT, value="1"
- set variable vbU, value=data_itemoflist(lbD, index=$vbT)
- set variable vbS, value="0"
- repeat until condition=equals(operand1=$vbU, operand2="---")
  substack:
    - if / else condition=greater than(operand1=$vbU, operand2="")
      substack:
        - if condition=greater than(operand1=data_itemoflist(lk, index=add(num1=$vbU, num2=multiply(num1="3", num2=$vn))), operand2="")
          substack:
            - set variable vbS, value="1"
            - if / else condition=equals(operand1=$vbU, operand2="197")
              substack:
                - call g
              substack2:
                - if / else condition=equals(operand1=$vbU, operand2="99")
                  substack:
                    - call b %s %n %n %b
                    - replace list item lf, index=add(num1=$vbL, num2="10"), item="12"
                    - set variable vbL, value=data_itemoflist(lf, index=add(num1=$vbL, num2="6"))
                    - replace list item lf, index=$vbL, item="bt"
                    - set variable vbX, value="1"
                    - repeat times=divide(num1=data_lengthoflist(ln), num2="2")
                      substack:
                        - call b %s %n %n %b
                        - set variable vbL, value=data_itemoflist(lf, index=add(num1=$vbL, num2="6"))
                        - replace list item lf, index=add(num1=$vbL, num2="5"), item=data_itemoflist(ln, index=$vbX)
                        - change variable by vbX, value="2"
                  substack2:
                    - if / else condition=equals(operand1=$vbU, operand2="33")
                      substack:
                        - call b %s %n %n %b
                        - replace list item lf, index=add(num1=$vbL, num2="10"), item="12"
                        - set variable vbL, value=data_itemoflist(lf, index=add(num1=$vbL, num2="6"))
                        - replace list item lf, index=$vbL, item="bt"
                        - set variable vbX, value="2"
                        - repeat times=divide(num1=subtract(num1=data_itemoflist(lm, index="1"), num2="2"), num2="4")
                          substack:
                            - call b %s %n %n %b
                            - set variable vbL, value=data_itemoflist(lf, index=add(num1=$vbL, num2="6"))
                            - replace list item lf, index=add(num1=$vbL, num2="5"), item=data_itemoflist(lm, index=$vbX)
                            - change variable by vbX, value="4"
                      substack2:
                        - call b %s %n %n %b
      substack2:
        - if condition=greater than(operand1=$vbS, operand2="0")
          substack:
            - call b %s %n %n %b
            - set variable vbS, value="0"
    - change variable by vbT, value="1"
    - set variable vbU, value=data_itemoflist(lbD, index=$vbT)

### define g — `ajP`
- define g
- call b %s %n %n %b
- replace list item lf, index=add(num1=$vbL, num2="10"), item="12"
- replace list item lf, index=data_itemoflist(lf, index=add(num1=$vbL, num2="6")), item="bt"
- set variable vbZ, value="1"
- repeat times=subtract(num1=add(num1=data_lengthoflist(l;), num2="1"), num2="1")
  substack:
    - if condition=equals(operand1=data_itemoflist(l=, index=$vbZ), operand2=$vbo)
      substack:
        - call b %s %n %n %b
        - call d %n %s
        - set variable vb0, value=data_itemoflist(l;, index=$vbZ)
        - set variable vb1, value=""
        - set variable vb2, value="0"
        - set variable vb3, value="1"
        - repeat times=subtract(num1=add(num1=text length(string=$vb0), num2="1"), num2="1")
          substack:
            - set variable vb4, value=letter of text(letter=$vb3, string=$vb0)
            - if / else condition=or(operand1=equals(operand1=$vb4, operand2="("), operand2=equals(operand1=$vb4, operand2="["))
              substack:
                - set variable vb2, value="1"
                - set variable vb1, value=""
              substack2:
                - if / else condition=or(operand1=equals(operand1=$vb4, operand2=")"), operand2=equals(operand1=$vb4, operand2="]"))
                  substack:
                    - if condition=and(operand1=equals(operand1=$vb2, operand2="1"), operand2=not(operand=equals(operand1=$vb1, operand2="")))
                      substack:
                        - call b %s %n %n %b
                        - replace list item lf, index=add(num1=data_itemoflist(lf, index=add(num1=$vbL, num2="6")), num2="5"), item=$vb1
                    - set variable vb2, value="0"
                  substack2:
                    - if condition=equals(operand1=$vb2, operand2="1")
                      substack:
                        - set variable vb1, value=join text(string1=$vb1, string2=$vb4)
            - change variable by vb3, value="1"
    - change variable by vbZ, value="1"

### define e — `ajh`
- define e
- set variable vbL, value=data_itemoflist(lbC, index="last")
- delete item from list lbC, index="last"

### define f %s %s — `ajs`
- define f %s %s
- set variable vb6, value=argument_reporter_string_number(None)
- if / else condition=greater than(operand1=$vm, operand2="0")
  substack:
    - set variable vbL, value=$vm
    - set variable vm, value=data_itemoflist(lf, index=add(num1=$vm, num2="9"))
    - replace list item lf, index=add(num1=$vbL, num2="1"), item=""
    - replace list item lf, index=add(num1=$vbL, num2="2"), item=""
    - replace list item lf, index=add(num1=$vbL, num2="3"), item=""
    - replace list item lf, index=add(num1=$vbL, num2="4"), item=""
    - replace list item lf, index=add(num1=$vbL, num2="5"), item=argument_reporter_string_number(None)
    - replace list item lf, index=add(num1=$vbL, num2="6"), item="0"
    - replace list item lf, index=add(num1=$vbL, num2="7"), item="0"
    - replace list item lf, index=add(num1=$vbL, num2="8"), item="0"
    - replace list item lf, index=add(num1=$vbL, num2="9"), item="0"
    - replace list item lf, index=add(num1=$vbL, num2="11"), item=""
  substack2:
    - add to list lf, item=""
    - set variable vbL, value=data_lengthoflist(lf)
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
- if / else condition=equals(operand1=round(num=$vb6), operand2=$vb6)
  substack:
    - replace list item lf, index=$vbL, item=data_itemoflist(lk, index=add(num1=$vb6, num2=multiply(num1=$vn, num2="2")))
    - replace list item lf, index=add(num1=$vbL, num2="10"), item=data_itemoflist(lk, index=add(num1=$vb6, num2=multiply(num1=$vn, num2="3")))
    - replace list item lf, index=add(num1=$vbL, num2="11"), item=$vb6
  substack2:
    - replace list item lf, index=$vbL, item=$vb6
    - replace list item lf, index=add(num1=$vbL, num2="10"), item=""
    - replace list item lf, index=add(num1=$vbL, num2="11"), item=""

### when I receive mT — `b)O`
- when I receive mT
- broadcast broadcast_input=broadcast("draw")

### when I receive mX — `b)Q`
- when I receive mX
- stop None
- hide

### when I receive m/ — `b)]`
- when I receive m/
- ask and wait question="Name the block. Use (name) for a number input, [name] for a text input. Example: jump (height)"
- set variable vb5, value=sensing_answer
- if condition=equals(operand1=$vb5, operand2="")
  substack:
    - stop None
- add to list l;, item=$vb5
- add to list l=, item=$vbo
- call b %s %n %n %b
- call d %n %s
- broadcast and wait broadcast_input=broadcast("change palette")

### when I receive mo — `b)e`
- when I receive mo
- repeat times=data_lengthoflist(ll)
  substack:
    - call a %n
    - delete item from list ll, index="last"
- call c %n
- broadcast and wait broadcast_input=broadcast("palette changed")

### when I receive mS — `b)j`
- when I receive mS
- hide
- set variable vn, value="1"
- repeat until condition=equals(operand1=data_itemoflist(lk, index=$vn), operand2=".")
  substack:
    - change variable by vn, value="1"
- set variable vbW, value=add(num1=sensing_current(None), num2=add(num1="60", num2=sensing_current(None)))
- broadcast and wait broadcast_input=broadcast("reset last var list")
- if / else condition=greater than(operand1=math function(None, num=subtract(num1=$vbW, num2=$vq)), operand2="1")
  substack:
    - broadcast and wait broadcast_input=broadcast("change palette")
    - broadcast broadcast_input=broadcast("draw")
  substack2:
    - broadcast and wait broadcast_input=broadcast("execute")
    - broadcast broadcast_input=broadcast("draw")
