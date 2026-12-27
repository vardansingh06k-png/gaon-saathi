package com.gaonsaathi.app;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.util.Log;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * गाँव साथी का Android ऐप: वेबसाइट को अपनी खिड़की में खोलता है, बिना पता-पट्टी और बिना Chrome के।
 * बाहर के लिंक (अप्लाई, नक्शा) फ़ोन के ब्राउज़र में खुलते हैं। lambda नहीं हैं, क्योंकि build.sh का dx उन्हें पुराने फ़ोन के लिए नहीं बदलता।
 */
public class MainActivity extends Activity {
    private static final String HOST = "gaon-saathi.gaonsaathi.workers.dev";
    private static final String HOME = "https://" + HOST + "/";
    private static final int WEBVIEW = 92; // app.js इससे पुराने WebView में नहीं चलती (??=, .at)
    private static final int MIC_WEB = 1, MIC_LISTEN = 2;
    private static final String[] LANGS = {"hi-IN", "en-IN", "as-IN", "bn-IN", "gu-IN", "kn-IN", "ml-IN", "mr-IN",
            "ne-NP", "or-IN", "pa-IN", "ta-IN", "te-IN", "ur-IN"};

    private FrameLayout root;
    private WebView web;
    private String bridge = "";
    private PermissionRequest asking;
    private TextToSpeech tts;
    private volatile boolean ttsReady;
    private volatile String voices = "[]";
    private SpeechRecognizer ear;
    private String earId, earLang;
    private int earMax;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        bridge = asset("pul.js");
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        root = new FrameLayout(this);
        root.setBackgroundColor(getResources().getColor(R.color.hara, getTheme()));
        // Android 15 से ऐप घड़ी और बटनों के नीचे तक फैलता है: उतनी जगह छोड़नी पड़ती है
        if (Build.VERSION.SDK_INT >= 35) root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View v, WindowInsets in) {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            }
        });
        setContentView(root);
        startVoice();
        openWeb();
    }

    private void openWeb() {
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.addJavascriptInterface(new Phone(), "GSPhone");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(PermissionRequest r) {
                boolean mic = false;
                for (String x : r.getResources()) mic |= PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(x);
                if (!mic || !HOST.equals(r.getOrigin().getHost())) { r.deny(); return; }
                if (hasMic()) { r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); return; }
                if (asking != null) asking.deny();
                asking = r;
                requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, MIC_WEB);
            }

            @Override
            public void onPermissionRequestCanceled(PermissionRequest r) {
                if (asking == r) asking = null;
            }
        });
        Matcher m = Pattern.compile("Chrome/(\\d+)").matcher(s.getUserAgentString());
        if (m.find() && Integer.parseInt(m.group(1)) < WEBVIEW) {
            PackageInfo p = Build.VERSION.SDK_INT >= 26 ? WebView.getCurrentWebViewPackage() : null;
            page("purana.html", "market://details?id=" + (p == null ? "com.android.chrome" : p.packageName));
        } else web.loadUrl(HOME);
    }

    /** ऐप के अंदर रखा पन्ना; LINK उसके बटन का पता है */
    private void page(String name, String link) {
        web.loadDataWithBaseURL(null, asset(name).replace("LINK", link), "text/html", "utf-8", null);
    }

    private class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!r.isForMainFrame() || HOST.equals(u.getHost())) return false;
            String k = String.valueOf(u.getScheme());
            if (k.equals("https") || k.equals("http") || k.equals("tel") || k.equals("mailto") || k.equals("market")) try {
                startActivity(new Intent(Intent.ACTION_VIEW, u));
            } catch (ActivityNotFoundException e) { /* खोलने वाला कोई ऐप नहीं */ }
            return true;
        }

        @Override
        public void onPageStarted(WebView v, String url, Bitmap icon) {
            if (url.startsWith(HOME)) v.evaluateJavascript(bridge, null);
        }

        @Override
        public void onPageFinished(WebView v, String url) {
            if (url.startsWith(HOME)) v.evaluateJavascript(bridge, null);
        }

        @Override
        public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
            // एक बार खुलने के बाद sw.js बिना इंटरनेट भी चलाता है; यह सिर्फ़ पहली बार के लिए है
            if (!r.isForMainFrame()) return;
            Log.w("GaonSaathi", e.getErrorCode() + " " + e.getDescription());
            page("net-nahi.html", HOME);
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            // कम मेमरी वाले फ़ोन में पन्ना बंद हो जाए तो ऐप बंद होने के बजाय दोबारा खुले
            root.removeView(v);
            v.destroy();
            openWeb();
            return true;
        }
    }

    // ---------- पन्ने से फ़ोन की सेवाएँ (assets/pul.js इन्हें बुलाता है) ----------
    private class Phone {
        @JavascriptInterface
        public String voices() { return voices; }

        @JavascriptInterface
        public void speak(String id, String text, String lang, float rate) {
            if (!ttsReady) { tell("spoke", id, "error", null); return; }
            tts.setLanguage(Locale.forLanguageTag(lang.isEmpty() ? "en-IN" : lang));
            tts.setSpeechRate(rate);
            if (tts.speak(text, TextToSpeech.QUEUE_ADD, null, id) != TextToSpeech.SUCCESS) tell("spoke", id, "error", null);
        }

        @JavascriptInterface
        public void hush() { if (ttsReady) tts.stop(); }

        @JavascriptInterface
        public void listen(final String id, final String lang, final int max) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    earId = id; earLang = lang; earMax = max;
                    if (hasMic()) startEar();
                    else requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, MIC_LISTEN);
                }
            });
        }

        @JavascriptInterface
        public void listenStop() {
            runOnUiThread(new Runnable() { @Override public void run() { if (ear != null) ear.stopListening(); } });
        }

        @JavascriptInterface
        public void listenAbort() {
            runOnUiThread(new Runnable() { @Override public void run() { closeEar(); } });
        }
    }

    /** पन्ने को ख़बर: gsPul.what(id, kind, data) */
    private void tell(String what, String id, String kind, Object data) {
        final String js = "window.gsPul&&gsPul." + what + "(" + JSONObject.quote(id) + "," + JSONObject.quote(kind) + ","
                + (data instanceof String ? JSONObject.quote((String) data) : String.valueOf(data)) + ")";
        run(js);
    }

    private void run(final String js) {
        runOnUiThread(new Runnable() { @Override public void run() { if (web != null) web.evaluateJavascript(js, null); } });
    }

    // ---------- बोलना ----------
    private void startVoice() {
        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                if (status != TextToSpeech.SUCCESS) return;
                ttsReady = true;
                findVoices();
            }
        });
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { tell("spoke", id, "start", null); }
            @Override public void onDone(String id) { tell("spoke", id, "end", null); }
            @Override public void onStop(String id, boolean cut) { tell("spoke", id, "end", null); }
            @Override public void onError(String id) { tell("spoke", id, "error", null); }
        });
    }

    private void findVoices() {
        if (!ttsReady) return;
        final TextToSpeech t = tts;
        new Thread() {
            @Override
            public void run() {
                JSONArray a = new JSONArray();
                try {
                    for (String l : LANGS) if (t.isLanguageAvailable(Locale.forLanguageTag(l)) >= TextToSpeech.LANG_AVAILABLE) a.put(l);
                } catch (RuntimeException e) { return; }
                voices = a.toString();
                MainActivity.this.run("window.gsPul&&gsPul.voices(" + voices + ")");
            }
        }.start();
    }

    // ---------- सुनना: सिर्फ़ तब, जब worker.js वाला तरीका न चले ----------
    private void startEar() {
        closeEar();
        final String id = earId;
        if (!SpeechRecognizer.isRecognitionAvailable(this)) { tell("heard", id, "error", "service-not-allowed"); return; }
        ear = SpeechRecognizer.createSpeechRecognizer(this);
        ear.setRecognitionListener(new RecognitionListener() {
            private void send(String kind, Bundle b) {
                List<String> l = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                tell("heard", id, kind, new JSONArray(l == null ? new ArrayList<String>() : l));
            }
            @Override public void onPartialResults(Bundle b) { send("partial", b); }
            @Override public void onResults(Bundle b) { send("final", b); }
            @Override public void onError(int e) { tell("heard", id, "error", earError(e)); }
            @Override public void onReadyForSpeech(Bundle b) { }
            @Override public void onBeginningOfSpeech() { }
            @Override public void onRmsChanged(float v) { }
            @Override public void onBufferReceived(byte[] b) { }
            @Override public void onEndOfSpeech() { }
            @Override public void onEvent(int t, Bundle b) { }
        });
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, earLang);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, earMax);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
        ear.startListening(i);
    }

    private static String earError(int e) {
        switch (e) {
            case SpeechRecognizer.ERROR_NO_MATCH:
            case SpeechRecognizer.ERROR_SPEECH_TIMEOUT: return "no-speech";
            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: return "not-allowed";
            case SpeechRecognizer.ERROR_NETWORK:
            case SpeechRecognizer.ERROR_NETWORK_TIMEOUT: return "network";
            case SpeechRecognizer.ERROR_AUDIO: return "audio-capture";
            case 12: case 13: return "language-not-supported"; // Android 12 से
            default: return "service-not-allowed";
        }
    }

    private void closeEar() {
        if (ear != null) { ear.destroy(); ear = null; }
    }

    // ---------- अनुमति और ऐप का चलना ----------
    private boolean hasMic() {
        return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] names, int[] got) {
        if (code == MIC_WEB && asking != null) {
            if (hasMic()) asking.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); else asking.deny();
            asking = null;
        } else if (code == MIC_LISTEN) {
            if (hasMic()) startEar(); else tell("heard", earId, "error", "not-allowed");
        }
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
        findVoices(); // इस बीच फ़ोन में नई आवाज़ डाली गई हो सकती है
    }

    @Override
    protected void onStop() {
        if (ttsReady) tts.stop();
        if (web != null) web.onPause();
        super.onStop();
    }

    @Override
    protected void onDestroy() {
        closeEar();
        if (tts != null) { ttsReady = false; tts.shutdown(); }
        if (web != null) { root.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }

    private String asset(String name) {
        try {
            InputStream in = getAssets().open(name);
            try {
                ByteArrayOutputStream out = new ByteArrayOutputStream();
                byte[] b = new byte[8192];
                for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n);
                return out.toString("UTF-8");
            } finally { in.close(); }
        } catch (IOException e) { return ""; }
    }
}
