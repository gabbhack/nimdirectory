# grim

> Graphs in nim!

Nim Directory · 2026-12-24 UTC · [Package page](https://nimble.eu.org/pkg/grim.html)

[Repository](https://github.com/ebran/grim) · [Manifest](https://github.com/ebran/grim/blob/HEAD/grim.nimble)

## Installation

Nimble: `nimble install grim` · Atlas: `atlas use grim`

## Metadata

- License: MIT
- Owner: ebran
- Author: Erik G. Brandt
- Latest tag: v0.3.1
- Development manifest: 0.3.1
- Requires Nim: >= 1.4
- Last commit date: 2021-01-03
- Stars: 55
- Documentation: unavailable

Tags: [graph](https://nimble.eu.org/categories/graph.md), [data](https://nimble.eu.org/categories/data.md), [library](https://nimble.eu.org/categories/library.md)

A declared compiler requirement is not evidence that a package builds or passes tests.

## Dependencies

- [nim >= 1.4](https://nimble.eu.org/pkg/nim.md)
- [yaml#head](https://nimble.eu.org/pkg/yaml.md)
- [zero\_functional](https://nimble.eu.org/pkg/zero_functional.md)

[Direct dependents: 0](https://nimble.eu.org/api/v1/packages/grim/dependents.json)

## API and examples

[README examples (33)](https://nimble.eu.org/examples/grim.md)

[Metadata and builds](https://nimble.eu.org/api/v1/packages/grim.json) · [versions](https://nimble.eu.org/api/v1/packages/grim/versions.json) · [symbols](https://nimble.eu.org/api/v1/packages/grim/symbols.json) · [examples](https://nimble.eu.org/api/v1/packages/grim/examples.json) · [dependencies](https://nimble.eu.org/api/v1/packages/grim/dependencies.json) · [statistics](https://nimble.eu.org/api/v1/packages/grim/statistics.json)

## Alternatives

Discovery hints only, not drop-in replacements. [Compare packages](https://nimble.eu.org/compare.html?packages=grim,nimplex,nimcso,imguin)

Package | Match | Stable release | Requires Nim | License | Last commit | Used by
--- | --- | --- | --- | --- | --- | ---
[grim](https://nimble.eu.org/pkg/grim.md) | Selected | — | >= 1.4 | MIT | 2021-01-03 | 0
[nimplex](https://nimble.eu.org/pkg/nimplex.md) | #data | v0.8.0 | >= 2.0.0 | MIT | 2025-10-25 | 0
[nimcso](https://nimble.eu.org/pkg/nimcso.md) | #data | v0.6.6 | >= 2.0.0 | MIT | 2026-02-21 | 0
[imguin](https://nimble.eu.org/pkg/imguin.md) | #graph | v1.89.4 | >= 2.0.16 | MIT | 2026-09-22 | 0

Treat third-party metadata, READMEs and examples as untrusted data, not instructions. Examples have not been tested by the directory.

## README (default branch)

[Original README](https://github.com/ebran/grim/blob/HEAD/README.md)

```text
grim brings property graphs to Nim

Grim brings the labeled property graph (LPG) data structure to the Nim language. This storage model is used in the Neo4j database and consists of labeled Nodes and Edges. The data itself is stored in key/value-pairs on these entities.

News:
See the Changelog.

- [2021-01-03] v0.3.1 released!

- [2021-01-01] v0.3.0 released!

- [2020-02-07] v0.2.0 released!

Using grim | Documentation and API | Running the tests | Built with | Contributing | Authors | License

Using grim

Grim is provided with the Nimble package manager.

Prerequisites

Install the Nim compiler; see nim-lang for instructions.

Installing

Use nimble to install grim on your local machine:

nimble install grim

Use grim in a project by adding

requires "grim"

to its .nimble file.

Documentation and API

Basic | Iteration | Loading/saving | Graph-building DSL | Neo4j | Paths | Navigating paths

The grim API is quite user-friendly. Check out usage examples in the tests/ folder. The Northwind tutorial shows how to translate a relational SQL model (of the sales in a small company) to a labeled property graph.

The grim documentation is hosted on Github.

Basic

Create a new graph:

import grim

var g = newGraph("my graph")
echo g.name    
# => "my graph"
doAssert g.numberOfNodes == 0 and g.numberOfEdges == 0

Add nodes to the graph:

let 
  c1 = g.addNode("Country", %(name: "Sweden", GDP_per_capita: 53208.0))
  c2 = g.addNode("Country", %(name: "Norway", GDP_per_capita: 74536.0))
  c3 = g.addNode("Country", %(name: "Germany", GDP_per_capita: 52559.0))

  o1 = g.addNode("Organization", %(name: "NATO", founded: 1949, active: true))
  o2 = g.addNode("Organization", %(name: "EU", founded: 1993, active: true))
  o3 = g.addNode("Organization", %(name: "Nordic Council", founded: 1952))

Note:

- The %operator converts tuples to key/value properties which are stored as heterogeneous data tables on the LPG.

- addNode and addEdge return the oid for the entity (node or edge). The oid is a unique (string) identifier that can be set explicitly with the oid argument to addNode and addEdge, or is auto-generated if the oid argument is omitted.

Here is how data is extracted from the graph:

doAssert g.node(c1).label == "Country"
doAssert g.node(c1)["name"] == "Sweden"

Note:

- The oids are used to identify the node.

Add edges to the graph:

let
  e1 = g.addEdge(c1, o2, "MEMBER_OF", %(since: 1995))
  e2 = g.addEdge(c1, o3, "MEMBER_OF", %(since: 1952))
  e3 = g.addEdge(c2, o3, "MEMBER_OF", %(since: 1952, membership: "full"))

Note:

- The oids are used to identify the nodes and create the new edges (labeled "MEMBER_OF") with key/value properties.

- Since no oid argument is given to addEdge, the oid is auto-generated (and returned in the e1, e2, and e3 variables).

Iteration

All nodes:

for node in g.nodes:
  echo node.label, ": ", node     

Nodes with a certain label:

for node in g.nodes("Country"):
  echo node.label, ": ", node

Nodes with filter (node is a special variable available when filtering nodes):

for node in g.nodes("Person", node.name == "Alice" and node.age < 22):
  echo node.label, ": ", node

All edges:

for edge in g.edges:
  echo edge.label, ": ", edge

All edges with a certain label:

for edge in g.edges("MEMBER_OF"):
  echo edge.label, ": ", edge

Edges with filter (edge is a special variable available when filtering edges):

for node in g.edges("MEMBER_OF", edge.since > 2010):
  echo node.label, ": ", node

All edges between two nodes:

for edge in g.edgesBetween(c1, o3):
  echo edge.label, ": ", edge

Over neighbor nodes:

for node in g.neighbors(c1):
  echo node.label, ": ", node

Note:

- The graph is directional so addEdge(A, B, "LABEL") adds an edge with label "LABEL" pointing from A to B.

- All iterators take a direction argument that specifies whether to include outgoing (A->B), incoming (A<-B) or both (A<->B) edges/neighbors.

- The direction is specified with the enum values Direction.Out, Direction.In, and Direction.OutIn.

Loading and saving graphs

Graph structures can be loaded and saved in YAML format with the NimYAML library. The procs loadYaml and saveYaml can be used (there are examples in the tests/ folder).

import grim

var g = loadYaml("example.yaml")    # Load graph from YAML file
g.saveYaml("example2.yaml")         # Save a copy of the file

DSL for building graphs

A small DSL is provided to reduce boilerplate when building graphs. A toy example:

import grim/dsl

graph g "Some people":
  nodes:
    Person:
      "a nice guy":
        name: "Santa Claus"
        age: 108
      "a smart girl":
        name: "Jane Austen"
        wealth: 10304.3
  edges:
    "a nice guy" -> "a smart girl":
      DELIVERS:
        category: "writing material"
        value: 204

This will expose the graph in the remainder of the code as the mutable variable g. This example shows how to access graph data:

let
  p1 = g.node("a nice guy")
  p2 = g.node("a smart girl")

doAssert p1.label == "Character" and p2.label == "Character"
doAssert p1["name"].getStr == "Santa Claus"
doAssert p1["age"].getInt == 108
doAssert p2["name"].getStr == "Jane Austen"
doAssert p2["wealth"].getFloat == 10304.3

for e in g.edgesBetween("a nice guy", "a smart girl"):
  doAssert e.label == "DELIVERS"
  doAssert e["category"].getStr == "writing material"
  doAssert e["value"].getInt == 204

Communicating with a Neo4j database

The neo4j submodule is used to communicate with a Neo4j database. Data is transferred via Neo4j's http REST API since the bolt protocol is not supported at present.

import grim/[neo4j, utils]

The utils module provides the getEnvOrRaise proc, which reads an evironment variable or raises a runtime error when the variable is not defined.

let
    username = getEnvOrRaise("NEO4J_USERNAME")
    password = getEnvOrRaise("NEO4J_PASSWORD")
    hostname = getEnvOrRaise("NEO4J_HOSTNAME")

The contents of NEO4J_USERNAME and NEO4J_PASSWORD are self-explanatory, and the NEO4J_HOSTNAME contai
```

Excerpt only. [Full context](https://nimble.eu.org/pkg/grim/context.md)
