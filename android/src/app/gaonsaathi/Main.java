package app.gaonsaathi;

import android.app.Activity;
import android.content.*;
import android.content.pm.*;
import android.net.Uri;
import android.os.*;
import android.widget.Toast;

/**
 * साइट को Chrome के अंदर पूरी स्क्रीन पर खोलता है (Trusted Web Activity), ताकि माइक और "सुनें" वैसे ही चलें।
 * साधारण WebView में ये दोनों नहीं चलते। पते की पट्टी तभी हटती है जब साइट की .well-known/assetlinks.json
 * में इसी APK की चाबी का निशान हो। कोई बाहरी लाइब्रेरी नहीं, इसलिए CustomTabs से सीधे Binder पर बात होती है।
 */
public class Main extends Activity implements ServiceConnection {
  static final String SITE = "https://gaon-saathi.gaonsaathi.workers.dev/";
  static final String ACTION = "android.support.customtabs.action.CustomTabsService";
  static final String SERVICE = "android.support.customtabs.ICustomTabsService";
  static final String CALLBACK = "android.support.customtabs.ICustomTabsCallback";
  static final int WARMUP = 2, NEW_SESSION = 3;

  final Binder session = new Binder() {
    { attachInterface(null, CALLBACK); }
    @Override protected boolean onTransact(int code, Parcel in, Parcel out, int flags) throws RemoteException {
      if (code == INTERFACE_TRANSACTION) return super.onTransact(code, in, out, flags);
      if (out != null) { out.writeNoException(); out.writeInt(0); }
      return true;
    }
  };
  final Handler later = new Handler(Looper.getMainLooper());
  String browser;
  boolean bound, opened, left;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    if (b != null && b.getBoolean("opened")) { finish(); return; }
    browser = browser();
    if (browser != null) {
      try { bound = bindService(new Intent(ACTION).setPackage(browser), this, BIND_AUTO_CREATE); } catch (SecurityException e) { bound = false; }
    }
    if (!bound) open(false);
    // ब्राउज़र जवाब न दे तो भी ऐप खुले
    else later.postDelayed(new Runnable() { public void run() { open(false); } }, 4000);
  }

  /** पहले फ़ोन का अपना चुना ब्राउज़र, फिर Chrome, फिर कोई और ब्राउज़र (जो हर https पता खोलता हो)। */
  String browser() {
    PackageManager pm = getPackageManager();
    ResolveInfo d = pm.resolveActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(SITE)).addCategory(Intent.CATEGORY_BROWSABLE), PackageManager.MATCH_DEFAULT_ONLY);
    String[] first = { d == null ? "" : d.activityInfo.packageName, "com.android.chrome" };
    for (String p : first)
      if (!p.isEmpty() && pm.resolveService(new Intent(ACTION).setPackage(p), 0) != null) return p;
    Intent any = new Intent(Intent.ACTION_VIEW, Uri.parse("https://example.com/")).addCategory(Intent.CATEGORY_BROWSABLE);
    for (ResolveInfo r : pm.queryIntentServices(new Intent(ACTION), 0)) {
      String p = r.serviceInfo.packageName;
      if (pm.resolveActivity(any.setPackage(p), 0) != null) return p;
    }
    return null;
  }

  @Override public void onServiceConnected(ComponentName n, IBinder s) {
    if (opened) return;
    boolean ok = false;
    try {
      Parcel in = Parcel.obtain(), out = Parcel.obtain();
      in.writeInterfaceToken(SERVICE); in.writeLong(0);
      s.transact(WARMUP, in, out, 0);
      in.recycle(); out.recycle();
      in = Parcel.obtain(); out = Parcel.obtain();
      in.writeInterfaceToken(SERVICE); in.writeStrongBinder(session);
      if (s.transact(NEW_SESSION, in, out, 0)) { out.readException(); ok = out.readInt() != 0; }
      in.recycle(); out.recycle();
    } catch (RemoteException | RuntimeException e) { ok = false; }
    open(ok);
  }
  @Override public void onServiceDisconnected(ComponentName n) {}

  void open(boolean full) {
    if (opened || isFinishing()) return;
    opened = true;
    later.removeCallbacksAndMessages(null);
    Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(SITE));
    if (browser != null) {
      Bundle x = new Bundle();
      x.putBinder("android.support.customtabs.extra.SESSION", full ? session : null);
      i.putExtras(x).setPackage(browser);
      i.putExtra("android.support.customtabs.extra.TOOLBAR_COLOR", 0xff17613f);
      if (full) i.putExtra("android.support.customtabs.extra.LAUNCH_AS_TRUSTED_WEB_ACTIVITY", true);
    }
    try { startActivity(i); }
    catch (ActivityNotFoundException e) {
      Toast.makeText(this, "गाँव साथी चलाने के लिए फ़ोन में Chrome चाहिए", Toast.LENGTH_LONG).show();
      finish();
    }
  }

  @Override protected void onStop() { super.onStop(); if (opened) left = true; }
  // साइट से "पीछे" दबाने पर खाली पर्दा न दिखे
  @Override protected void onRestart() { super.onRestart(); if (left) finish(); }
  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); b.putBoolean("opened", opened); }
  @Override protected void onDestroy() { later.removeCallbacksAndMessages(null); if (bound) unbindService(this); super.onDestroy(); }
}
