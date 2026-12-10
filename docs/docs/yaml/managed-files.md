---
title: Managed files
description: Keep an Occupied program in a YAML file in the Home Assistant configuration directory.
---

# Managed files

A managed file keeps the program in a YAML file, not in the storage of the panel. Use a managed file if you want to keep the program in version control. The panel cannot edit a managed program directly.

## Add a managed file

1. Put a full Occupied program in `/config/occupied/house.yaml` on the Home Assistant file system. The program has the [format of a program file](index.md#the-program-fields).
2. Add this to the `configuration.yaml` of Home Assistant:

   ```yaml
   occupied:
     config_file: occupied/house.yaml
   ```

3. Restart Home Assistant.

Occupied makes the controller automatically. You do not need to add it in the user interface.

## More than one managed file

For more than one managed controller, use `instances` in place of `config_file`:

```yaml
occupied:
  instances:
    - id: house
      config_file: occupied/house.yaml
    - id: garden
      config_file: occupied/garden.yaml
```

Each instance needs a unique `id` and a `config_file`. The `id` must match `[a-z][a-z0-9_]*`. These IDs are not step or random IDs, and they do not accept hyphens.

The `occupied:` wrapper goes only in `configuration.yaml`. Do not put it in the program file or in a YAML editor in the panel.

Each controller has its own permission and its own schedule.

## The file path

The path must:

- Be relative to the Home Assistant configuration directory.
- End in `.yaml` or `.yml`.
- Stay inside the configuration directory.

Occupied does not accept absolute paths, `..`, hidden path components, `secrets.yaml` or `secrets.yml`. This also applies through symbolic links.

## Change a managed program

Occupied reads the managed file, but it never writes to it.

1. Edit the file.
2. Call the `occupied.reload` action, or wait until Occupied finds the change.

If the new file is not valid, the controller keeps the last valid program. Home Assistant shows a repair issue with the error. If the first file is not valid, the controller status is **Error**.

You can also edit the program in the panel. The panel then saves your edits as a draft:

1. Make the edits in the panel.
2. Open **Settings** and select **Export YAML**.
3. Put the exported program in the managed file.
4. Reload the file.
