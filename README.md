# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   yarn install
   ```

2. Start the app

   ```bash
   yarn run start
   ```

In the output, you'll find options to open the app in a
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Structure of the project

This project has the following high level structure:
- `app` - expo router file based routes
- `api` - api related functions
- `assets` - (can ignore) these are general project level assets such as app icons
- `components` - ui components
- `hooks` - some hooks used in the project (currently tanstack query related logic)
- `types` - types used in the project