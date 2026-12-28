# The resources section

Always the last section on the page, always under the heading «المصادر». He reads the page, then wants to know where to go next — so the list carries both what was cited and what is worth opening after.

## Shape

```html
<section class="s" id="src">
  <h2>المصادر</h2>
  <p class="zbd">كل رقم وتاريخ في الصفحة جاء من هذه الصفحات، وكلها فُتحت يوم DATE.</p>
  <ol class="src">
    <li id="src-1">
      <a href="URL">TITLE</a>
      <span class="src-what">ما يدعمه: …</span>
      <span class="src-when">فُتح: YYYY-MM-DD</span>
    </li>
  </ol>
</section>
```

## Rules

- Numbered, in the order they are first cited in the text. A citation in the body is `<sup class="cite"><a href="#src-3">[3]</a></sup>`.
- Every entry says in a few words what it supports, so he can tell which link to open for which claim.
- Every entry carries the date it was opened. Facts go stale; the date tells him when to re-check.
- The original beats the summary: the project's own docs, the standard, the paper, the law's text, the vendor's page. No content farms.
- A source that only confirms something already obvious does not earn a line.
- Every link is opened once before publishing. A link that does not load is removed, not left hopefully.
- Where sources disagreed, one line at the end of the section names the disagreement and which one the page followed.

## What this is not

Not a bibliography for show. Eight real links he can use beat thirty he will not open.
