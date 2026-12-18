# Spark specs

This folder holds the decision trees. The rules of Spark are in [`dsds/`](../dsds). The code and the [`leboncoin/spark-tokens`](https://github.com/leboncoin/spark-tokens) repository hold the values.

[`decision-tree/`](decision-tree) holds the decision trees for the web, iOS and Android, and the tools that build them. The DSDS entry [`decision-tree`](../dsds/decisions/decision-tree.dsds.yaml) shows them.

The trees are generated files. Do not edit one by hand. Change a tree with the `spark-decision-tree-update` skill, and rebuild all trees with `sh script/decision-tree-build.sh`.
