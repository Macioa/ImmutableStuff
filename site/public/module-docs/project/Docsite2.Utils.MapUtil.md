# `Docsite2.Utils.MapUtil`

Map helpers for params that may use atom or string keys.

## Examples

    Docsite2.Utils.MapUtil.get(%{"id" => 1}, :id)
    # => 1
    Docsite2.Utils.MapUtil.id_list_from([%{id: "a"}, "b"])
    # => ["a", "b"]

# `get`

# `id_list_from`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
