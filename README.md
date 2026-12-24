# File-backed to-do store

A small Node.js exercise in synchronous file I/O. [index.js](index.js) exports five CommonJS functions and stores tasks in `db.txt` beside the module. There is no web server or external dependency.

## Interface

| Function | Return value |
|---|---|
| `createTodoSync(title)` | A task with a timestamp ID, completion flag and creation and update times |
| `getTodosSync()` | Raw file contents as a string, or an empty string when the file is absent |
| `getTodoSync(id)` | A formatted JSON string for a matching task, or `null` |
| `updateTodoSync(id, updates)` | The updated task object, or `null` when the ID is missing |
| `deleteTodoSync(id)` | A Boolean indicating whether the file contained that ID |

## Try a read without changing the bundled tasks

From the project root, use a disposable copy on macOS or Linux.

```sh
scratch=$(mktemp -d)
cp index.js "$scratch/"
(
  cd "$scratch" || exit 1
  node -e "const store = require('./index.js'); const item = store.createTodoSync('Read a file'); console.log(item); console.log(store.getTodosSync())"
)
```

## Known limitation

The writer pretty-prints each task over multiple lines. The reader assumes one complete JSON object per line and inserts commas between lines. After a fresh write, a lookup can therefore throw a JSON parse error. Reading the raw string works independently of that parser.

The next change should use one representation on both sides and test the complete create, reload, update and delete sequence. The `npm test` script is currently a placeholder.
