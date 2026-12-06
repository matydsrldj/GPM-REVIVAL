package com.revival.playmusica;

import android.Manifest;
import android.content.ContentUris;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Size;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.ByteArrayOutputStream;

@CapacitorPlugin(name = "MusicScanner", permissions = {
  @Permission(alias = "audio", strings = { Manifest.permission.READ_MEDIA_AUDIO }),
  @Permission(alias = "legacy", strings = { Manifest.permission.READ_EXTERNAL_STORAGE })
})
public class MusicScanner extends Plugin {
  private String al() { return Build.VERSION.SDK_INT >= 33 ? "audio" : "legacy"; }

  @PluginMethod
  public void scan(PluginCall call) {
    if (getPermissionState(al()) != PermissionState.GRANTED) { requestPermissionForAlias(al(), call, "afterPerm"); return; }
    run(call);
  }

  @PermissionCallback
  private void afterPerm(PluginCall call) {
    if (getPermissionState(al()) == PermissionState.GRANTED) run(call); else call.reject("denied");
  }

  private void run(PluginCall call) {
    JSArray out = new JSArray();
    String[] cols = { MediaStore.Audio.Media._ID, MediaStore.Audio.Media.TITLE, MediaStore.Audio.Media.ARTIST, MediaStore.Audio.Media.ALBUM, MediaStore.Audio.Media.YEAR, MediaStore.Audio.Media.DATA, MediaStore.Audio.Media.ALBUM_ID, MediaStore.Audio.Media.DATE_ADDED };
    String sel = "(" + MediaStore.Audio.Media.IS_MUSIC + "!=0 OR " + MediaStore.Audio.Media.DATA + " LIKE '%.mp3')";
    try (Cursor c = getContext().getContentResolver().query(MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, cols, sel, null, MediaStore.Audio.Media.TITLE + " COLLATE NOCASE ASC")) {
      while (c != null && c.moveToNext()) {
        JSObject o = new JSObject();
        o.put("id", c.getLong(0)); o.put("title", c.getString(1)); o.put("artist", c.getString(2)); o.put("album", c.getString(3));
        o.put("year", c.getInt(4)); o.put("path", c.getString(5)); o.put("aid", c.getLong(6)); o.put("added", c.getLong(7));
        out.put(o);
      }
    } catch (Exception e) { call.reject(String.valueOf(e.getMessage())); return; }
    JSObject r = new JSObject(); r.put("songs", out); call.resolve(r);
  }

  @PluginMethod
  public void art(PluginCall call) {
    JSObject r = new JSObject();
    try {
      if (Build.VERSION.SDK_INT >= 29) {
        Uri u = ContentUris.withAppendedId(MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, call.getLong("id"));
        Bitmap b = getContext().getContentResolver().loadThumbnail(u, new Size(256, 256), null);
        ByteArrayOutputStream s = new ByteArrayOutputStream();
        b.compress(Bitmap.CompressFormat.JPEG, 80, s);
        r.put("data", "data:image/jpeg;base64," + Base64.encodeToString(s.toByteArray(), Base64.NO_WRAP));
      }
    } catch (Exception e) { }
    call.resolve(r);
  }
}
