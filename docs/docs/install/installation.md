---
title: Installation
description: Install Occupied with HACS or by hand, and add a controller.
---

# Installation

You can install Occupied with HACS or by hand. We recommend HACS, because HACS also installs updates.

## Install with HACS

1. Open [HACS](https://hacs.xyz/).
2. Open the menu with three dots and select **Custom repositories**.
3. Add `https://github.com/etnoy/occupied` with the category **Integration**.
4. Find Occupied in HACS and download it.
5. Restart Home Assistant.

## Install by hand

1. Download `occupied.zip` from the [release that you want](https://github.com/etnoy/occupied/releases).
2. In your Home Assistant configuration directory, make the directory `custom_components/occupied`. The configuration directory is the directory that contains `configuration.yaml`.
3. Extract the contents of the ZIP file into `custom_components/occupied`.
4. Make sure that the file `custom_components/occupied/manifest.json` exists. The directory `frontend/dist` must be in the same directory as `manifest.json`.
5. Restart Home Assistant.

The ZIP file does not contain an `occupied` directory. Extract the files directly into `custom_components/occupied`.

### Update an installation that you did by hand

1. Replace the files in `custom_components/occupied` with the contents of the new ZIP file.
2. Restart Home Assistant.

Home Assistant keeps the settings and programs of your controllers. If you use managed YAML files, Occupied does not change them.

## Add a controller

A controller is one schedule with its own settings. You need one controller to start.

1. Go to **Settings → Devices & services → Add integration**.
2. Select **Occupied**.
3. Give the controller a name. Each controller must have a different name.
4. Select **Configure** on the integration to open the Occupied panel.

You can import a YAML program in the **Settings** tab of the panel. If you keep the program in a file, read [Managed files](../yaml/managed-files.md). A managed file does not need these steps.

Next, [create your first step](../usage/steps.md).
