(function (name, context, definition) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = definition();
  } else if (typeof define === 'function' && define.amd) {
    define(definition);
  } else {
    context[name] = definition();
  }
})('Fingerprint', this, function () {
  'use strict';

  var Fingerprint = function (options) {
    var nativeForEach = Array.prototype.forEach;
    var nativeMap = Array.prototype.map;

    this.each = function (obj, iterator, context) {
      if (obj === null || obj === undefined) return;

      if (nativeForEach && obj.forEach === nativeForEach) {
        obj.forEach(iterator, context);
      } else if (obj.length === +obj.length) {
        for (var i = 0, l = obj.length; i < l; i++) {
          if (iterator.call(context, obj[i], i, obj) === false) return;
        }
      } else {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) {
            if (iterator.call(context, obj[key], key, obj) === false) return;
          }
        }
      }
    };

    this.map = function (obj, iterator, context) {
      var results = [];
      if (obj == null) return results;
      if (nativeMap && obj.map === nativeMap) return obj.map(iterator, context);

      this.each(obj, function (value, index, list) {
        results[results.length] = iterator.call(context, value, index, list);
      });
      return results;
    };

    if (typeof options === 'object') {
      this.hasher = options.hasher;
      this.screen_resolution = options.screen_resolution;
      this.screen_orientation = options.screen_orientation;
      this.canvas = options.canvas;
      this.ie_activex = options.ie_activex;
    } else if (typeof options === 'function') {
      this.hasher = options;
    }
  };

  Fingerprint.prototype = {
    get: function () {
      // ✅ SSR safety
      if (typeof window === 'undefined') return '';

      var keys = [];
      keys.push(navigator.userAgent);
      keys.push(navigator.language);
      keys.push(screen.colorDepth);

      if (this.screen_resolution) {
        var resolution = this.getScreenResolution();
        if (resolution) keys.push(resolution.join('x'));
      }

      keys.push(new Date().getTimezoneOffset());
      keys.push(this.hasSessionStorage());
      keys.push(this.hasLocalStorage());
      keys.push(!!window.indexedDB);
      keys.push(document.body ? typeof document.body.addBehavior : 'undefined');
      keys.push(typeof window.openDatabase);
      keys.push(navigator.cpuClass);
      keys.push(navigator.platform);
      keys.push(navigator.doNotTrack);
      keys.push(this.getPluginsString());

      if (this.canvas && this.isCanvasSupported()) {
        keys.push(this.getCanvasFingerprint());
      }

      var fingerprint = keys.join('###');
      return this.hasher
        ? this.hasher(fingerprint, 31)
        : this.murmurhash3_32_gc(fingerprint, 31);
    },

    murmurhash3_32_gc: function (key, seed) {
      var remainder = key.length & 3;
      var bytes = key.length - remainder;
      var h1 = seed;
      var c1 = 0xcc9e2d51;
      var c2 = 0x1b873593;
      var i = 0;
      var k1;

      while (i < bytes) {
        k1 =
          (key.charCodeAt(i) & 0xff) |
          ((key.charCodeAt(++i) & 0xff) << 8) |
          ((key.charCodeAt(++i) & 0xff) << 16) |
          ((key.charCodeAt(++i) & 0xff) << 24);
        ++i;

        k1 = (((k1 & 0xffff) * c1) + ((((k1 >>> 16) * c1) & 0xffff) << 16)) & 0xffffffff;
        k1 = (k1 << 15) | (k1 >>> 17);
        k1 = (((k1 & 0xffff) * c2) + ((((k1 >>> 16) * c2) & 0xffff) << 16)) & 0xffffffff;

        h1 ^= k1;
        h1 = (h1 << 13) | (h1 >>> 19);
        h1 = (((h1 & 0xffff) * 5) + ((((h1 >>> 16) * 5) & 0xffff) << 16)) & 0xffffffff;
      }

      k1 = 0;
      if (remainder === 3) k1 ^= (key.charCodeAt(i + 2) & 0xff) << 16;
      if (remainder >= 2) k1 ^= (key.charCodeAt(i + 1) & 0xff) << 8;
      if (remainder >= 1) {
        k1 ^= key.charCodeAt(i) & 0xff;
        k1 = (((k1 & 0xffff) * c1) + ((((k1 >>> 16) * c1) & 0xffff) << 16)) & 0xffffffff;
        k1 = (k1 << 15) | (k1 >>> 17);
        k1 = (((k1 & 0xffff) * c2) + ((((k1 >>> 16) * c2) & 0xffff) << 16)) & 0xffffffff;
        h1 ^= k1;
      }

      h1 ^= key.length;
      h1 ^= h1 >>> 16;
      h1 = (((h1 & 0xffff) * 0x85ebca6b) + ((((h1 >>> 16) * 0x85ebca6b) & 0xffff) << 16)) & 0xffffffff;
      h1 ^= h1 >>> 13;
      h1 = (((h1 & 0xffff) * 0xc2b2ae35) + ((((h1 >>> 16) * 0xc2b2ae35) & 0xffff) << 16)) & 0xffffffff;
      h1 ^= h1 >>> 16;

      return h1 >>> 0;
    },

    hasLocalStorage: function () {
      try { return !!window.localStorage; } catch (e) { return true; }
    },

    hasSessionStorage: function () {
      try { return !!window.sessionStorage; } catch (e) { return true; }
    },

    isCanvasSupported: function () {
      var elem = document.createElement('canvas');
      return !!(elem.getContext && elem.getContext('2d'));
    },

    isIE: function () {
      return navigator.appName === 'Microsoft Internet Explorer' ||
        (navigator.appName === 'Netscape' && /Trident/.test(navigator.userAgent));
    },

    getPluginsString: function () {
      return this.isIE() && this.ie_activex
        ? this.getIEPluginsString()
        : this.getRegularPluginsString();
    },

    getRegularPluginsString: function () {
      return this.map(navigator.plugins, function (p) {
        var mimeTypes = this.map(p, function (mt) {
          return mt.type + '~' + mt.suffixes;
        }).join(',');
        return p.name + '::' + p.description + '::' + mimeTypes;
      }, this).join(';');
    },

    getIEPluginsString: function () {
      if (!window.ActiveXObject) return '';
      var names = [
        'ShockwaveFlash.ShockwaveFlash',
        'AcroPDF.PDF',
        'PDF.PdfCtrl',
        'QuickTime.QuickTime',
        'WMPlayer.OCX',
        'AgControl.AgControl'
      ];
      return this.map(names, function (name) {
        try { new ActiveXObject(name); return name; } catch (e) { return null; }
      }).join(';');
    },

    getScreenResolution: function () {
      return this.screen_orientation && screen.height > screen.width
        ? [screen.height, screen.width]
        : [screen.width, screen.height];
    },

    getCanvasFingerprint: function () {
      var canvas = document.createElement('canvas');
      var ctx = canvas.getContext('2d');
      var txt = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+-={}|[]:"<>?;,.';      
      ctx.textBaseline = 'top';
      ctx.font = "14px 'Arial'";
      ctx.fillStyle = '#f60';
      ctx.fillRect(125, 1, 62, 20);
      ctx.fillStyle = '#069';
      ctx.fillText(txt, 2, 15);
      ctx.fillStyle = 'rgba(102, 204, 0, 0.7)';
      ctx.fillText(txt, 4, 17);
      return canvas.toDataURL();
    }
  };

  return Fingerprint;
});

/**************************************************/

// ✅ Client-only execution (Next.js safe)
if (typeof window !== 'undefined') {
  var fp = new Fingerprint({
    canvas: true,
    ie_activex: true,
    screen_resolution: true
  });

  window.deviceID = fp.get();
}