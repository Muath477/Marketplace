---
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill, Write]
---

بسّط لي هالكود بدون ما يتغير شغله، حاسه طويل ومعقد:

```python
def process_data(data):
    # loop over the orders
    result = []
    for i in range(len(data)):
        if data[i] is not None:
            if data[i].get("status") is not None:
                if data[i]["status"] == "late":
                    if data[i].get("amount", 0) > 0:
                        result.append(data[i]["id"])
    return result
```
