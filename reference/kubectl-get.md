# kubectl get

Display Kubernetes resources.

## Syntax

```text
kubectl get TYPE [NAME] [FLAGS]
```

## Description

kubectl with authorized cluster access.

## Options and arguments

- `-n NAMESPACE` — Select namespace.
- `-A` — List across namespaces.
- `-o wide` — Display extra columns.
- `-o yaml` — Output resource YAML.

## Examples

```text
kubectl get pods -n default
```

List pods.

```text
kubectl get deployments -n default -o wide
```

Inspect deployments.

## Behavior and caveats

Confirm context before running commands. YAML output may expose sensitive configuration.

## See also

- [Official documentation](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_get/)
- [Kubernetes kubectl essentials](../guides/kubernetes.md)

[Web article](https://omkhalane.github.io/CLI-commands/reference/kubectl-get/)
