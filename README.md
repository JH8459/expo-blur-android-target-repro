# expo-blur 58.0.7: weak blur on Android until `intensity` changes

`App.tsx` puts a `BlurView` with a `blurTarget` and `intensity={60}` over the top half of the screen.

| 58.0.6 | 58.0.7 | 58.0.7 after tapping the button |
| --- | --- | --- |
| ![58.0.6](screenshots/58.0.6.png) | ![58.0.7](screenshots/58.0.7.png) | ![58.0.7 after tap](screenshots/58.0.7-after-tap.png) |

## Run

```sh
npm install
npx expo run:android --variant release
```

It needs a native build, because Expo Go ships its own copy of `expo-blur`. Use Android 12 or later.

The text in the top half is readable. Tap the button once (`intensity` goes from 60 to 59) and it gets blurred properly.

To compare with 58.0.6:

```sh
npm install --save-exact expo-blur@58.0.6
npx expo run:android --variant release
```
