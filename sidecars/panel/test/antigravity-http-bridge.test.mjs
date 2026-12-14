import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isAllowedBridgeOrigin,
  isAntigravityMainPageTarget,
} from '../backend/window-bridge.mjs';

test('Antigravity 2.40.0+ http:// loopback main page target and origin are accepted while rejecting non-loopback and extension views', () => {
  // Antigravity 2.40.0+ main window (HTTP loopback)
  assert.equal(
    isAntigravityMainPageTarget({
      type: 'page',
      url: 'http://127.0.0.1:64446/c/d2bfe8da-8d7d-45cd-987c-63db032a580f?project=4c9850b5-5c8d-4a28-8ca7-af1365520e33',
      webSocketDebuggerUrl: 'ws://127.0.0.1:56123/devtools/page/E70A7765',
    }),
    true
  );

  // Legacy Antigravity 2.0 main window (HTTPS loopback)
  assert.equal(
    isAntigravityMainPageTarget({
      type: 'page',
      url: 'https://127.0.0.1:51234/c/12345678-1234-1234-1234-123456789abc',
      webSocketDebuggerUrl: 'ws://127.0.0.1:9222/devtools/page/main1',
    }),
    true
  );

  // Reject IDE extensionView sub-pages, data URLs, webviews, external hosts, non-loopback WS
  assert.equal(
    isAntigravityMainPageTarget({
      type: 'page',
      url: 'http://127.0.0.1:41362/c/12345678-1234-1234-1234-123456789abc?extensionView=true',
      webSocketDebuggerUrl: 'ws://127.0.0.1:9222/devtools/page/ext1',
    }),
    false
  );
  assert.equal(
    isAntigravityMainPageTarget({
      type: 'page',
      url: 'data:text/html,<html></html>',
      webSocketDebuggerUrl: 'ws://127.0.0.1:56123/devtools/page/splash',
    }),
    false
  );
  assert.equal(
    isAntigravityMainPageTarget({
      type: 'page',
      url: 'http://example.com:64446/c/12345678-1234-1234-1234-123456789abc',
      webSocketDebuggerUrl: 'ws://127.0.0.1:56123/devtools/page/ext',
    }),
    false
  );

  // Bridge CORS origins
  assert.equal(isAllowedBridgeOrigin('http://127.0.0.1:64446'), true);
  assert.equal(isAllowedBridgeOrigin('http://localhost:64446'), true);
  assert.equal(isAllowedBridgeOrigin('https://127.0.0.1:51234'), true);
  assert.equal(isAllowedBridgeOrigin('vscode-file://vscode-app'), true);
  assert.equal(isAllowedBridgeOrigin('http://evil.example.com:64446'), false);
  assert.equal(isAllowedBridgeOrigin('https://evil.example.com'), false);
  assert.equal(isAllowedBridgeOrigin(''), false);
});
