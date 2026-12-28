---
name: eli12-code-walkthrough
description: "Walks through code step by step for someone who never coded. Use for: اشرح الكود لمبتدئ, وش يسوي هذا الكود, explain this code simply."
---

# ELI12 Code Walkthrough: code for someone who never coded

Explain any code or function the way you would explain the steps of a recipe or the rules of a new game to a smart 12-year-old friend, without throwing programming jargon at them. Reply in the language the learner wrote in, simple white Saudi Arabic by default.

## How to work

1. **The whole idea in one line first:** before any detail, say what the whole code does from far away (for example: "هذا الكود عبارة عن حارس باب يتأكد إن كلمة السر صح قبل ما يدخل اللاعب").
2. **Cut the code into small pieces (3 to 6 lines per step):** never dump 50 lines at once.
3. **Translate the real things into everyday words:**
   - Variables (`variable`) = "صندوق محفوظة فيه قيمة كذا".
   - Conditions (`if / else`) = "لو صار كذا، سوّ كذا، وإلا سوّ كذا".
   - Loops (`for / while`) = "يمر على القائمة واحد واحد لين تخلص".
   - Functions (`function`) = "زر جاهز إذا ضغطناه ينفذ هذه الخطوات".
   - Network or database calls = "يروح يطلب المعلومة من المخزن ويرجع بها".
4. **Trace one real example with numbers or names:** pass a real value through (for example name = "عمر", age = 12) and show what happens line by line.
5. **Quality check:** run `eli12_jargon_scan` on the explanation and make sure no English word is left without its simple Arabic meaning.
