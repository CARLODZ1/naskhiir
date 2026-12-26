1. console.firebase.google.com: أنشئ مشروع.
2. Authentication > Sign-in method: فعّل Anonymous.
3. Firestore Database: أنشئ القاعدة، وفي Rules الصق محتوى firestore.rules ثم Publish.
4. Project settings > Add app > Web: انسخ الإعدادات إلى www/firebase-config.js
5. في الحاسوب (Node.js 18+ و Android Studio):
   npm install
   npx cap add android
   npx cap sync
   npx cap open android
6. في Android Studio: Build > Build APK(s)

صور الولايات: حط الصورة في www/wilayas/ باسم رقم الولاية (مثلا 16.jpg للجزائر، 31.jpg لوهران) ثم npx cap sync


GPS: بعد npx cap add android، زيد هذي السطور في android/app/src/main/AndroidManifest.xml (داخل <manifest>):
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />

مهم: انشر firestore.rules الجديدة في Firebase (فيها حقل الجنس).


=== الدخول بـ Google ===
1. Firebase > Authentication > Sign-in method: فعّل Google و خلي Anonymous مفعل.
2. Project settings > Add app > Android: الاسم dz.naskhir.app، وزيد بصمة SHA-1 (في SHA1.txt).
3. نزّل google-services.json وحطو في جذر المشروع.
4. انشر firestore.rules الجديدة.
(في البناء بالحاسوب: انسخ google-services.json إلى android/app/، وزيد rgcfaIncludeGoogle = true في android/variables.gradle، وانسخ debug.keystore إلى ~/.android/)
