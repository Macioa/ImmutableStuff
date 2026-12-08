# `ExampleProject.Plugs.ListAsJSON`

A plug for controllers that allows lists to be sent as top-level JSON arrays
without needing to wrap them in an object. It detects the "_json" param and
elevates it to the top level.

## Examples

    plug(ExampleProject.Plugs.ListAsJSON)

# `call`

Replaces the params with a top-level JSON array sent as _json; other conns pass through.

# `init`

Returns the options unchanged.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
