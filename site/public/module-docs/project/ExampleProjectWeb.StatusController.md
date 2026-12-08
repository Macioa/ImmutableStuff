# `ExampleProjectWeb.StatusController`

Reports the cluster: this node, the connected nodes and their count, as JSON.

## Examples

    get("/nodes", ExampleProjectWeb.StatusController, :index)
    # GET /nodes => {"current_node": "a@localhost", "connected_nodes": [], ...}

# `index`

Responds with this node, the connected nodes and their count as JSON.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
