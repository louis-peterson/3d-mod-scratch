# Chip

- Stage: False
- Blocks: 87
- Variables: 5
- Lists: 1
- Costumes: 98
- Sounds: 0

Block names and values are kept as exported. This is a readable structural
dump, not executable JavaScript or a translated implementation.

## Scripts and custom blocks

### control start as clone — `dOF`
- control start as clone
- looks gotofrontback None
- show

### when this sprite clicked — `dOH`
- when this sprite clicked
- if condition=equals(operand1=$vCb, operand2="1")
  substack:
    - set variable vbv, value="sprites"
    - broadcast broadcast_input=broadcast("@ui tab")

### when I receive m? — `dOK`
- when I receive m?
- if condition=equals(operand1=$vCb, operand2="1")
  substack:
    - delete this clone

### when I receive mX — `dON`
- when I receive mX
- if condition=equals(operand1=$vCb, operand2="1")
  substack:
    - delete this clone

### when I receive m= — `dOd`
- when I receive m=
- broadcast and wait broadcast_input=broadcast("@chip clear")
- hide
- set variable vCd, value="Stage"
- set variable vCe, value=data_itemnumoflist(lz, item=$vbo)
- if condition=and(operand1=greater than(operand1=$vCe, operand2="0"), operand2=greater than(operand1=$vbo, operand2="0"))
  substack:
    - set variable vCd, value=data_itemoflist(lA, index=$vCe)
- if condition=greater than(operand1=text length(string=$vCd), operand2="12")
  substack:
    - set variable vCd, value=join text(string1=join text(string1=join text(string1=join text(string1=letter of text(letter="1", string=$vCd), string2=letter of text(letter="2", string=$vCd)), string2=join text(string1=letter of text(letter="3", string=$vCd), string2=letter of text(letter="4", string=$vCd))), string2=join text(string1=join text(string1=letter of text(letter="5", string=$vCd), string2=letter of text(letter="6", string=$vCd)), string2=join text(string1=letter of text(letter="7", string=$vCd), string2=letter of text(letter="8", string=$vCd)))), string2=join text(string1=letter of text(letter="9", string=$vCd), string2=".."))
- set variable vCb, value="1"
- set size size="100"
- switch costume costume=looks_costume(None)
- go to x/y x="48", y="169"
- create clone of clone_option=control_create_clone_of_menu(None)
- set variable vCc, value="16"
- switch costume costume=looks_costume(None)
- go to x/y x=subtract(num1=$vCc, num2="9"), y="169"
- create clone of clone_option=control_create_clone_of_menu(None)
- set size size="26"
- set variable vCf, value="1"
- repeat times=subtract(num1=add(num1=text length(string=$vCd), num2="1"), num2="1")
  substack:
    - switch costume costume=looks_costume(None)
    - switch costume costume=letter of text(letter=$vCf, string=$vCd)
    - go to x/y x=$vCc, y="165"
    - create clone of clone_option=control_create_clone_of_menu(None)
    - change variable by vCc, value=divide(num1=multiply(num1=data_itemoflist(ld9, index=subtract(num1=looks_costumenumbername(None), num2="1")), num2="26"), num2="100")
    - change variable by vCf, value="1"
- set variable vCb, value="0"
- set size size="100"
