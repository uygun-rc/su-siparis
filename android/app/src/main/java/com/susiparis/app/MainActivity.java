package com.susiparis.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.Bundle;
import android.telephony.TelephonyManager;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private CallReceiver callReceiver;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        
        // Telefon çaldığında dinleyecek olan alıcıyı başlatıyoruz
        callReceiver = new CallReceiver();
        IntentFilter filter = new IntentFilter(TelephonyManager.ACTION_PHONE_STATE_CHANGED);
        registerReceiver(callReceiver, filter);
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        // Uygulama kapanınca dinlemeyi bırak
        if (callReceiver != null) {
            unregisterReceiver(callReceiver);
        }
    }

    // Gelen çağrıyı yakalayan asıl sınıf
    class CallReceiver extends BroadcastReceiver {
        @Override
        public void onReceive(Context context, Intent intent) {
            String state = intent.getStringExtra(TelephonyManager.EXTRA_STATE);
            
            // Eğer telefon şu an çalıyorsa (RINGING)
            if (TelephonyManager.EXTRA_STATE_RINGING.equals(state)) {
                String incomingNumber = intent.getStringExtra(TelephonyManager.EXTRA_INCOMING_NUMBER);
                
                if (incomingNumber != null && bridge != null && bridge.getWebView() != null) {
                    // Yakalanan numarayı direkt olarak React'e (JavaScript) gönderiyoruz!
                    String jsCode = "window.dispatchEvent(new CustomEvent('incomingCall', { detail: { number: '" + incomingNumber + "' } }));";
                    
                    bridge.getWebView().post(() -> {
                        bridge.getWebView().evaluateJavascript(jsCode, null);
                    });
                }
            }
        }
    }
}