---
title: "Arch Linux CN 仓库维护者代码片段"
date: 2026-12-29 13:53:00 +0800
category: archlinux
---

> 一些我在维护 Arch Linux CN 仓库时常用或不常用的代码片段。

## `lilac.yaml` 模板

```yaml
maintainers:
  - github: GITHUB_USER
pre_build_script: aur_pre_build(maintainers=['AUR_MAINTAINER'])
post_build: aur_post_build
# pre_build_script: update_pkgver_and_pkgrel(_G.newver)
# post_build_script: |
#   git_pkgbuild_commit()
#   update_aur_repo()
update_on:
  - source: aur
#     aur: OPTIONAL_AUR_PACKAGE_NAME
#   - source: github
#     github: GITHUB_USER/REPO_NAME
#     use_latest_release: true
#     prefix: v
#   - alias: python
#   - alias: libssl
#   - alias: libcrypto
# repo_depends:
#   - PACKAGE_IN_ARCHLINUXCN
```

## 修改 AUR 的 PKGBUILD

```yaml
pre_build_script: |
  aur_pre_build(maintainers=['AUR_MAINTAINER'])
  for line in edit_file('PKGBUILD'):
    print(line.replace("'openssl'", "'openssl-3'")
              .replace("depends=('libsasl' 'zlib' 'zstd')",
                       "depends=('libsasl' 'zlib' 'zstd' 'openssl-3')"))
    if '-DWITH_SSL=system' in line:
      print('    -DOPENSSL_INCLUDE_DIR=/usr/include/openssl-3 \\')
      print('    -DOPENSSL_SSL_LIBRARY=/usr/lib/openssl-3/libssl.so \\')
      print('    -DOPENSSL_CRYPTO_LIBRARY=/usr/lib/openssl-3/libcrypto.so \\')
```

## 参考

- [Arch Linux 中文社区 维护者 Wiki](https://wiki.archlinuxcn.org/maint/%E9%A6%96%E9%A1%B5)
- [打包 - Arch Linux 中文社区 维护者 Wiki](https://wiki.archlinuxcn.org/maint/%E6%89%93%E5%8C%85)
- [lilac.py - Arch Linux 中文社区 维护者 Wiki](https://wiki.archlinuxcn.org/maint/Lilac.py)
- [lilac2.api — The lilac.py API — lilac documentation](https://lilac.readthedocs.io/en/latest/api.html)
- [lilac/lilac2/aliases.yaml at master · archlinuxcn/lilac](https://github.com/archlinuxcn/lilac/blob/master/lilac2/aliases.yaml)
- [repo/archlinuxcn/mysql/lilac.yaml at master · archlinuxcn/repo](https://github.com/archlinuxcn/repo/blob/master/archlinuxcn/mysql/lilac.yaml)
