---
id: UC-014
name: setSiteLimits
title: Set the limits of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Set the limits of the site — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/setSiteLimits/README.md) | [Analysis](../../../analysis/use-cases/setSiteLimits/README.md) | **Design** | [Implementation](../../../implementation/use-cases/setSiteLimits/README.md) | [Tests](../../../implementation/use-cases/setSiteLimits/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/setSiteLimits/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `settings.php` | page | `settings.php:39` |
| `manager::get_delegation_limit_error` | method | `classes/manager.php:1494` |
| `manager::get_bulk_operation_error` | method | `classes/manager.php:1543` |
| `manager::protect_privileged_targets` | method | `classes/manager.php:507` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `settings.php` | values of the settings | saved settings | not a number |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `config_plugins` | update |
