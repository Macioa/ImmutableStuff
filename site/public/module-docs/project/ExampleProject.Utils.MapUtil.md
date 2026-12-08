# `ExampleProject.Utils.MapUtil`

Map helpers for params that may use atom or string keys.

## Examples

    ExampleProject.Utils.MapUtil.get(%{"id" => 1}, :id)
    # => 1
    ExampleProject.Utils.MapUtil.id_list_from([%{id: "a"}, "b"])
    # => ["a", "b"]

# `get`

Gets an atom key, falling back to its string key, then default.

# `id_list_from`

Turns a list of ids or maps with an id into a list of ids.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
