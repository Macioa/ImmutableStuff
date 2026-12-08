# `ExampleProject.Utils.Paginate`

Pagination through Scrivener: runs a query a page at a time and returns the entries with the
page details.

## Examples

    {:ok, posts, page} = ExampleProject.Utils.Paginate.apply(Post, Repo, %{page: 2, page_size: 20})

# `apply`

Utility functions for pagination with Scriniver Lib.

# `default`

Merges opts over the defaults: page 1, page_size 100, max_page_size 1000.

# `split_page_opts`

Splits params into {other params, paging/filter/select/sort params}.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
