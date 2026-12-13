## Alternatives Considered

> **BLUF:** Recommended: option B — remember the criteria marks before an instant close and restore them on reopen, plus an "Отменить" button in the toast. It fixes the silent data loss without bringing back the dialog the team just removed. Trade-off: one extra field per task in the data file.

Problem: a task now closes on a single checkbox click, and the site marks all its acceptance criteria as done in the same request. Reopening keeps those marks. One accidental click therefore turns the real criteria state (for example 2 of 4 done) into 4 of 4. The team can't see it, because criteria are hidden on the site. Claude reads them as done.

### A. Undo toast only

After an instant close, show the toast «Задача закрыта · Отменить» for about 6 seconds. «Отменить» sends the reopen request plus the previous `checks`.

- Plus: small change, client only (`public/app.js`).
- Minus: after the toast disappears, the loss is permanent again. The reopen dialog still keeps the forced marks.

### B. Remember the previous marks on the server and restore them on reopen (recommended)

When `updateTask` closes a task with `checks`, store the earlier marks in the task (for example `checksBeforeClose`). On reopen (`done: false`), return them. Add the undo toast from option A on top.

- Plus: no data loss on any path (site, undo, later reopen). The behaviour works the same for REST and MCP.
- Minus: touches `src/store.js` (schema and `normalize`), a new test, and the reopen dialog text.

### C. Stop marking criteria on close

Allow closing with unmarked criteria and drop the `checks` the site sends.

- Plus: no mutation of criteria at all.
- Minus: breaks the server rule «закрывается, только когда отмечены все критерии». Claude via MCP then sees «done» tasks with open criteria. That is a bigger product change than the user asked for.
