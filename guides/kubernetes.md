# Kubernetes kubectl essentials

Inspect contexts, workloads, logs and rollout status using kubectl.

**Topic:** DevOps · **Level:** Intermediate

## Overview

kubectl reads your kubeconfig and talks to a cluster API. Namespaces scope most workloads; deployments manage replicas and pods execute containers.

## Before you begin

Use a test cluster and confirm your current context and namespace before making changes.

## Command reference

```text
kubectl config current-context
```

Print the selected cluster context.

```text
kubectl get namespaces
```

List namespaces.

```text
kubectl get pods -n default
```

List pods in the default namespace.

```text
kubectl describe pod POD -n default
```

Inspect pod details and events.

```text
kubectl logs POD -n default --tail=50
```

Read recent pod logs.

```text
kubectl get deployments -n default
```

List deployments.

```text
kubectl rollout status deployment/APP -n default
```

Watch deployment rollout status.

```text
kubectl diff -f manifest.yaml
```

Preview differences against a manifest.

## Examples

Confirm context and namespace before inspecting pods. Use describe for events and logs for application output.

```text
kubectl config current-context
kubectl get pods -n default
kubectl get events -n default
```

## Troubleshooting

Pending, CrashLoopBackOff and ImagePullBackOff describe different problems. Inspect events before changing configuration.

## Safety and portability

Avoid applying manifests from unknown sources. Check contexts and RBAC; logs and manifests may contain secrets. kubectl diff returns 1 when differences exist.

## See also

- [Official documentation](https://kubernetes.io/docs/reference/kubectl/)
- [SSH and secure file transfer](ssh.md)
- [Docker containers and images](docker.md)
- [Reading and troubleshooting logs](logs.md)
- [Docker Compose applications](containers-compose.md)
- [kubectl get reference](../reference/kubectl-get.md)

[Web article](https://omkhalane.github.io/CLI-commands/guides/kubernetes/)
