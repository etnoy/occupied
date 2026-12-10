---
title: Compatibility test environments
description: How the CI tests 18 monthly Home Assistant releases and keeps their old dependencies safe.
---

# Compatibility test environments

The CI matrix keeps 18 consecutive monthly releases of Home Assistant. The Python tests run on each release. The full browser tests run on the oldest release, on each sixth release after it, and on the newest release.

## Security repairs in old releases

The Python environments of old releases keep the official Home Assistant constraints. The matrix policy records each security override that we apply.

- The compiler removes only the constraints that an override affects, and makes new pins with hashes for them.
- The dependency check permits only the declared differences from the Home Assistant requirements. Other conflicts still fail.
- Official ranged constraints get the same recorded security repairs. An example is the older `urllib3<2` constraint.

TLS repairs also need a compatible chain of cloud, ACME and josepy dependencies. The older cloud package pins an ACME release. That ACME release uses a josepy version that calls OpenSSL APIs. Newer pyOpenSSL releases with security fixes removed those APIs. Where it is necessary, the matrix moves the cloud dependency forward. It does not permit dependency ranges that do not work.

## A known Home Assistant advisory that stays

[GHSA-mq77-rv97-285m](https://github.com/advisories/GHSA-mq77-rv97-285m) is a stored cross-site scripting (XSS) problem in the Energy dashboard of Home Assistant. Home Assistant 2025.10.2 corrects it.

The packages from May to September 2025 stay in the CI environments, so that the tests use those real releases. An upgrade would remove that test coverage. Thus, the dependency review has an exception for this advisory ID.

These Home Assistant packages are test dependencies only. The release ZIP and the wheel of Occupied do not contain them. Keep Home Assistant up to date to get its security fixes. Occupied does not give security fixes to old Home Assistant releases.
