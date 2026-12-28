# Part B+: Beginner-readable code

Muath describes his programming level as weak to good, so he wants code a beginner can follow: a developer who knows variables, conditions, loops, functions, lists and dictionaries, classes and modules reads a file once, top to bottom, and can explain it back. The code is still correct, idiomatic and complete; it just never shows off.

## The line

| Use freely | Use only when the plain way is wrong or far longer | Avoid |
|---|---|---|
| if/else, early return, for and while loops | list or dict comprehensions longer than one short line | nested comprehensions, nested ternaries |
| named intermediate variables | `map`/`filter` with a named function | chained `map().filter().reduce()` one-liners |
| small functions with domain names | classes, when there is state plus behaviour that belong together | inheritance deeper than one level, mixins, abstract base classes for one implementation |
| standard library, the framework's usual way | one well-known library that saves real code | metaprogramming, reflection, monkey patching, custom decorators or DSLs |
| plain data: dict, list, dataclass, interface, record | generics with one type parameter | generic type gymnastics, conditional or mapped types for show |
| async/await in a straight line | `Promise.all` or `asyncio.gather` for independent calls | hand-rolled event loops, callbacks mixed with await |
| try/except around a call that can really fail | a custom error type that the caller handles | catch-all handlers, error handling copied into every function |

When an item from the middle column is used, the reply explains it in one line (never a code comment).

## Python: too clever, then plain

```python
def top_customers(orders, n=3):
    return [c for c, _ in sorted(__import__("collections").Counter(o["customer"] for o in orders if o["status"] == "paid").items(), key=lambda kv: -kv[1])[:n]]
```

```python
from collections import Counter


def top_paying_customers(orders, how_many=3):
    paid_orders = [order for order in orders if order["status"] == "paid"]
    orders_per_customer = Counter(order["customer"] for order in paid_orders)
    return [customer for customer, _ in orders_per_customer.most_common(how_many)]
```

## JavaScript: too clever, then plain

```javascript
const totals = (carts) => carts.reduce((acc, { id, items }) => ({ ...acc, [id]: items.reduce((s, { price, quantity }) => s + price * quantity, 0) }), {});
```

```javascript
function calculateCartTotal(cart) {
  let total = 0;
  for (const item of cart.items) {
    total += item.price * item.quantity;
  }
  return total;
}

function calculateCartTotals(carts) {
  const totalsByCartId = {};
  for (const cart of carts) {
    totalsByCartId[cart.id] = calculateCartTotal(cart);
  }
  return totalsByCartId;
}
```

## Organized layout: one file per page

A small web app:

```
src/
  pages/
    home.html        home.js
    login.html       login.js
    orders.html      orders.js
  shared/
    api_client.js
    format_price.js
  styles/
    main.css
tests/
  login.test.js
  orders.test.js
```

A Telegram bot:

```
bot/
  main.py
  commands/
    start.py
    download.py
    help.py
  shared/
    youtube_links.py
tests/
  test_download.py
```

Rules behind the layouts: each page or command has one home file named after it; `shared/` holds only code used by two or more pages, each file named after what it does; tests mirror the page they test; no `utils`, `helpers`, `common`, `misc` or `manager` files.

## Quick self-test

Before handing code over, answer yes to all five:
1. Could a developer who knows the basics explain each function after one read?
2. Does every function name say what it does in this project's words?
3. Is every page in its own file, and is every shared file used by at least two pages?
4. Is there nothing the task did not ask for: no extra option, layer, class or file?
5. Did it run, and did the tests pass, in this session?
