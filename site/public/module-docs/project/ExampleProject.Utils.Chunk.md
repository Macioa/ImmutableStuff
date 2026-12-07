# `ExampleProject.Utils.Chunk`

Runs work over a list in chunks (1000 by default) and merges chunked results, so batch
inserts and updates stay under the database's parameter limits.

## Examples

    ExampleProject.Utils.Chunk.apply(changesets, &Repo.insert_all(Post, &1))

# `apply`

Applies a function to a list in chunks with specified or default chunk size.

# `flat_reduce`

Given a chunked list of :ok, :partial_success, or :error tuples, in
{:status, succeeded_list, failed_list} or
{:status, success_count, fail_count} format,
reduce the result lists, counts, and status to summarize the entire operation.

# `prep`

Given a list of records, prep the chunk for bulk db edits

---

*Consult [api-reference.md](api-reference.md) for complete listing*
