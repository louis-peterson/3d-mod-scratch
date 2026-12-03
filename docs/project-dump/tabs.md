# Tabs

- Stage: False
- Blocks: 178
- Variables: 11
- Lists: 0
- Costumes: 24
- Sounds: 0

Block names and values are kept as exported. This is a readable structural
dump, not executable JavaScript or a translated implementation.

## Scripts and custom blocks

### define b %s — `b##`
- define b %s
- if condition=equals(operand1=argument_reporter_string_number(None), operand2="3")
  substack:
    - set variable vB|, value="code"
    - stop None
- if condition=equals(operand1=argument_reporter_string_number(None), operand2="4")
  substack:
    - set variable vB|, value="costumes"
    - stop None
- set variable vB|, value="sprites"
- stop None

### define c — `b#-`
- define c
- set variable vB^, value=join text(string1=$vbh, string2=join text(string1="-", string2=$vB@))
- if condition=not(operand=equals(operand1=$vB[, operand2=$vB^))
  substack:
    - set variable vB[, value=$vB^
    - switch costume costume=looks_costume(None)

### define d — `b#=`
- define d
- broadcast and wait broadcast_input=broadcast("@save")
- hide variable vj
- hide list lx
- broadcast and wait broadcast_input=broadcast("@leave")

### define a — `b#M`
- define a
- if condition=less than(operand1=mouse y, operand2="160")
  substack:
    - set variable vB{, value="0"
    - stop None
- set variable vB], value=add(num1=mouse x, num2="240")
- if condition=and(operand1=not(operand=less than(operand1=$vB], operand2="350")), operand2=less than(operand1=$vB], operand2="371"))
  substack:
    - set variable vB{, value="1"
    - stop None
- if condition=and(operand1=not(operand=less than(operand1=$vB], operand2="372")), operand2=less than(operand1=$vB], operand2="393"))
  substack:
    - set variable vB{, value="2"
    - stop None
- if condition=not(operand=less than(operand1=$vB], operand2="420.9"))
  substack:
    - set variable vB}, value=add(num1="3", num2=math function(None, num=divide(num1=subtract(num1=$vB], num2="420.9"), num2="19.7")))
    - set variable vB~, value="5"
    - if condition=less than(operand1=$vB}, operand2=$vB~)
      substack:
        - set variable vB~, value=$vB}
    - set variable vB{, value=$vB~
    - stop None
- set variable vB{, value="0"
- stop None

### define e — `b#]`
- define e
- wait until condition=not(operand=mouse down?)
- clear pen
- looks switchbackdropto backdrop=looks_backdrops(None)
- set variable vB@, value="0"
- call c
- set variable vB_, value=$vbh
- if / else condition=equals(operand1=$vB_, operand2="code")
  substack:
    - broadcast broadcast_input=broadcast("code enter")
    - broadcast broadcast_input=broadcast("@chip show")
  substack2:
    - if / else condition=equals(operand1=$vB_, operand2="costumes")
      substack:
        - broadcast broadcast_input=broadcast("paint enter")
        - broadcast broadcast_input=broadcast("@chip show")
      substack2:
        - if condition=equals(operand1=$vB_, operand2="sprites")
          substack:
            - broadcast broadcast_input=broadcast("sprites enter")

### define f — `b%a`
- define f
- if condition=equals(operand1=$vbl, operand2="1")
  substack:
    - broadcast and wait broadcast_input=broadcast("@run stop")

### define g %s — `b%b`
- define g %s
- call f
- call d
- looks gotofrontback None
- set variable vbh, value=argument_reporter_string_number(None)
- call e

### when green flag clicked — `dN!`
- when green flag clicked
- looks gotofrontback None
- show
- call f
- set variable vbt, value="1"
- set variable vbu, value="1"
- if condition=equals(operand1=data_lengthoflist(lz), operand2="0")
  substack:
    - broadcast and wait broadcast_input=broadcast("@init project")
- set variable vbz, value="0"
- set variable vbA, value=""
- if condition=or(operand1=or(operand1=equals(operand1=$vbh, operand2=""), operand2=equals(operand1=$vbh, operand2="run")), operand2=equals(operand1=$vbh, operand2="3d"))
  substack:
    - set variable vbh, value="code"
- call d
- call e
- broadcast broadcast_input=broadcast("@hover loop")

### when I receive mZ — `dN-`
- when I receive mZ
- forever
  substack:
    - call a
    - set variable vCa, value=$vB{
    - set variable vB@, value=$vCa
    - call c

### when this sprite clicked — `dN/`
- when this sprite clicked
- call a
- set variable vCa, value=$vB{
- set variable vB`, value=$vCa
- if / else condition=equals(operand1=$vB`, operand2="1")
  substack:
    - broadcast broadcast_input=broadcast("@ui run")
  substack2:
    - if / else condition=equals(operand1=$vB`, operand2="2")
      substack:
        - broadcast broadcast_input=broadcast("@ui stop")
      substack2:
        - if condition=not(operand=less than(operand1=$vB`, operand2="3"))
          substack:
            - call b %s
            - set variable vCa, value=$vB|
            - if condition=not(operand=equals(operand1=$vbh, operand2=$vCa))
              substack:
                - call b %s
                - set variable vCa, value=$vB|
                - call g %s

### when I receive m# — `dN^`
- when I receive m#
- call g %s

### when I receive m) — `dN``
- when I receive m)
- call f
- if condition=not(operand=equals(operand1=$vbh, operand2="run"))
  substack:
    - set variable vbw, value=$vbh
- call d
- looks gotofrontback None
- set variable vbh, value="run"
- wait until condition=not(operand=mouse down?)
- clear pen
- looks switchbackdropto backdrop=looks_backdrops(None)
- call c
- broadcast broadcast_input=broadcast("@run start")

### when I receive m( — `dOb`
- when I receive m(
- call f
