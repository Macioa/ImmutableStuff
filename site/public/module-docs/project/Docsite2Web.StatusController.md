# `Docsite2Web.StatusController`

Reports the cluster: this node, the connected nodes and their count, as JSON.

## Examples

    get("/nodes", Docsite2Web.StatusController, :index)
    # GET /nodes => {"current_node": "a@localhost", "connected_nodes": [], ...}

# `index`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
