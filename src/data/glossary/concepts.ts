import type { GlossaryEntry } from './types'

export const CONCEPTS: GlossaryEntry[] = [
  {
    id: 'concept.innerHTML',
    kind: 'concept',
    match: {
      langs: ['javascript', 'html'],
      tokens: ['innerHTML'],
      firstOnly: false,
    },
    term: { en: 'innerHTML' },
    short: {
      en: 'Assigning to `innerHTML` makes the browser parse the string as HTML. Tags and event handlers in that string can run as script, which is why it is a classic DOM XSS sink.',
    },
    partial: 'dom-sink',
    refs: [
      {
        title: 'MDN: Element.innerHTML',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML',
      },
      {
        title: 'PortSwigger: DOM-based XSS',
        url: 'https://portswigger.net/web-security/cross-site-scripting/dom-based',
      },
    ],
  },
  {
    id: 'concept.content-length',
    kind: 'concept',
    match: {
      langs: ['http', 'bash', 'python'],
      tokens: ['Content-Length'],
      firstOnly: false,
    },
    term: { en: 'Content-Length' },
    short: {
      en: '`Content-Length` is the body size in bytes. Front-end and back-end servers that disagree on this value can be tricked into HTTP request smuggling.',
    },
    refs: [
      {
        title: 'RFC 9110: Content-Length',
        url: 'https://www.rfc-editor.org/rfc/rfc9110.html#field.content-length',
      },
      {
        title: 'PortSwigger: HTTP request smuggling',
        url: 'https://portswigger.net/web-security/request-smuggling',
      },
    ],
  },
  {
    id: 'concept.transfer-encoding',
    kind: 'concept',
    match: {
      langs: ['http', 'bash', 'python'],
      tokens: ['Transfer-Encoding'],
      firstOnly: false,
    },
    term: { en: 'Transfer-Encoding' },
    short: {
      en: '`Transfer-Encoding` says how the body is framed on the wire, most often `chunked`. HTTP/1.1 can use this instead of `Content-Length`.',
    },
    refs: [
      {
        title: 'RFC 9112: Transfer-Encoding',
        url: 'https://www.rfc-editor.org/rfc/rfc9112.html#field.transfer-encoding',
      },
    ],
  },
  {
    id: 'concept.chunked-encoding',
    kind: 'concept',
    match: {
      langs: ['http', 'bash'],
      tokens: ['chunked'],
      firstOnly: false,
    },
    term: { en: 'Chunked transfer encoding' },
    short: {
      en: 'Chunked transfer coding sends the body in sized pieces, ending with a zero-length chunk. Each chunk starts with its size in hex, then the bytes.',
    },
    refs: [
      {
        title: 'RFC 9112: Chunked transfer coding',
        url: 'https://www.rfc-editor.org/rfc/rfc9112.html#chunked.encoding',
      },
    ],
  },
  {
    id: 'concept.jwt',
    kind: 'concept',
    match: {
      langs: ['javascript', 'python', 'bash', 'http'],
      tokens: ['JWT', 'jwt'],
      firstOnly: false,
    },
    term: { en: 'JWT' },
    short: {
      en: 'A JWT is three Base64URL parts (header, payload, signature) joined by dots. The signature is supposed to stop anyone from changing the claims.',
    },
    partial: 'whats-jwt',
    refs: [
      {
        title: 'RFC 7519: JSON Web Token',
        url: 'https://www.rfc-editor.org/rfc/rfc7519.html',
      },
      {
        title: 'PortSwigger: JWT attacks',
        url: 'https://portswigger.net/web-security/jwt',
      },
    ],
  },
  {
    id: 'concept.cl-te',
    kind: 'concept',
    term: { en: 'CL.TE desync' },
    short: {
      en: 'In a CL.TE desync, the front-end uses `Content-Length` and the back-end uses `Transfer-Encoding`. Hidden bytes after the CL body become the start of the next back-end request.',
    },
    partial: 'cl-te-differential-responses',
    refs: [
      {
        title: 'PortSwigger: Confirming CL.TE with differential responses',
        url: 'https://portswigger.net/web-security/request-smuggling/finding#confirming-clte-vulnerabilities-using-differential-responses',
      },
      {
        title: 'PortSwigger: HTTP request smuggling',
        url: 'https://portswigger.net/web-security/request-smuggling',
      },
    ],
  },
  {
    id: 'concept.http-request-smuggling',
    kind: 'concept',
    term: { en: 'HTTP request smuggling' },
    short: {
      en: 'HTTP request smuggling confuses a front-end and back-end about where one request ends. The attacker then prepends a hidden request that other users, or the back-end itself, will process.',
    },
    partial: 'http-request-smuggling',
    refs: [
      {
        title: 'PortSwigger: HTTP request smuggling',
        url: 'https://portswigger.net/web-security/request-smuggling',
      },
      {
        title: 'OWASP: HTTP Request Smuggling',
        url: 'https://owasp.org/www-community/attacks/HTTP_Request_Smuggling',
      },
    ],
  },
  {
    id: 'concept.dom-clobbering',
    kind: 'concept',
    term: { en: 'DOM clobbering' },
    short: {
      en: 'DOM clobbering uses HTML elements with `id` or `name` to overwrite JavaScript globals the page later reads. A crafted element can make `window.someConfig` look like a real object.',
    },
    partial: 'dom-clobbering',
    refs: [
      {
        title: 'PortSwigger: DOM clobbering',
        url: 'https://portswigger.net/web-security/dom-based/dom-clobbering',
      },
      {
        title: 'PortSwigger: DOM-based vulnerabilities',
        url: 'https://portswigger.net/web-security/dom-based',
      },
    ],
  },
  {
    id: 'concept.dom-sink',
    kind: 'concept',
    term: { en: 'DOM sink' },
    short: {
      en: 'A DOM sink is where client-side code hands data to a dangerous browser API. If attacker-controlled input reaches a sink such as `innerHTML` or `eval`, the result is DOM XSS.',
    },
    partial: 'dom-sink',
    refs: [
      {
        title: 'PortSwigger: DOM-based XSS',
        url: 'https://portswigger.net/web-security/cross-site-scripting/dom-based',
      },
      {
        title: 'MDN: Element.innerHTML',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML',
      },
    ],
  },
  {
    id: 'concept.dom',
    kind: 'concept',
    term: { en: 'DOM' },
    short: {
      en: 'The DOM is the browser\'s live tree of the page: elements, attributes, and text. JavaScript reads and changes that tree, not the original HTML source.',
    },
    partial: 'dom',
    refs: [
      {
        title: 'MDN: Document Object Model',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model',
      },
      {
        title: 'MDN: Introduction to the DOM',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction',
      },
    ],
  },
  {
    id: 'concept.xss',
    kind: 'concept',
    term: { en: 'Cross-site scripting (XSS)' },
    short: {
      en: 'Cross-site scripting injects script into a page that other users\' browsers will run. The attacker then acts in the victim\'s session: steal cookies, rewrite the DOM, or call APIs as that user.',
    },
    refs: [
      {
        title: 'PortSwigger: Cross-site scripting',
        url: 'https://portswigger.net/web-security/cross-site-scripting',
      },
      {
        title: 'OWASP: Cross Site Scripting (XSS)',
        url: 'https://owasp.org/www-community/attacks/xss/',
      },
    ],
  },
  {
    id: 'concept.ssrf',
    kind: 'concept',
    term: { en: 'Server-side request forgery (SSRF)' },
    short: {
      en: 'Server-side request forgery makes the application fetch a URL the attacker chooses. That often reaches internal hosts the attacker could not hit directly.',
    },
    partial: 'ssrf',
    refs: [
      {
        title: 'PortSwigger: Server-side request forgery',
        url: 'https://portswigger.net/web-security/ssrf',
      },
      {
        title: 'OWASP: Server Side Request Forgery',
        url: 'https://owasp.org/www-community/attacks/Server_Side_Request_Forgery',
      },
    ],
  },
  {
    id: 'concept.csrf',
    kind: 'concept',
    term: { en: 'Cross-site request forgery (CSRF)' },
    short: {
      en: 'Cross-site request forgery tricks a logged-in browser into sending a state-changing request the user did not mean to make. The site sees a real session cookie and treats the action as the user\'s.',
    },
    refs: [
      {
        title: 'PortSwigger: Cross-site request forgery',
        url: 'https://portswigger.net/web-security/csrf',
      },
      {
        title: 'OWASP: Cross Site Request Forgery (CSRF)',
        url: 'https://owasp.org/www-community/attacks/csrf',
      },
    ],
  },
  {
    id: 'concept.path-traversal',
    kind: 'concept',
    match: {
      langs: ['bash', 'http', 'python', 'javascript'],
      tokens: ['../', '..\\'],
      firstOnly: false,
    },
    term: { en: 'Path traversal' },
    short: {
      en: 'Path traversal uses `../` (or `..\\` on Windows) to climb out of an intended directory. If the application concatenates that into a file path, the attacker can read or write files elsewhere on the server.',
    },
    refs: [
      {
        title: 'PortSwigger: Directory traversal',
        url: 'https://portswigger.net/web-security/file-path-traversal',
      },
      {
        title: 'OWASP: Path Traversal',
        url: 'https://owasp.org/www-community/attacks/Path_Traversal',
      },
    ],
  },
  {
    id: 'concept.prototype-pollution',
    kind: 'concept',
    term: { en: 'Prototype pollution' },
    short: {
      en: 'Prototype pollution sets properties on a prototype that many objects inherit, often `Object.prototype`. Later checks like `obj.isAdmin` then see the attacker\'s value even on objects that never defined it.',
    },
    partial: 'prototype-pollution',
    refs: [
      {
        title: 'PortSwigger: Prototype pollution',
        url: 'https://portswigger.net/web-security/prototype-pollution',
      },
      {
        title: 'OWASP: Prototype Pollution Prevention',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Prototype_Pollution_Prevention_Cheat_Sheet.html',
      },
    ],
  },
  {
    id: 'concept.php-deserialization',
    kind: 'concept',
    match: {
      langs: ['php', 'bash'],
      tokens: ['unserialize'],
      firstOnly: false,
    },
    term: { en: 'PHP deserialization' },
    short: {
      en: 'PHP `unserialize` rebuilds objects from a string. If that string is attacker-controlled, magic methods on those objects can run with dangerous arguments (object injection).',
    },
    partial: 'php-serialization',
    refs: [
      {
        title: 'PortSwigger: Insecure deserialization',
        url: 'https://portswigger.net/web-security/deserialization',
      },
      {
        title: 'OWASP: PHP Object Injection',
        url: 'https://owasp.org/www-community/vulnerabilities/PHP_Object_Injection',
      },
      {
        title: 'PHP: unserialize',
        url: 'https://www.php.net/manual/en/function.unserialize.php',
      },
    ],
  },
  {
    id: 'concept.oauth',
    kind: 'concept',
    term: { en: 'OAuth 2.0' },
    short: {
      en: 'OAuth 2.0 lets an application obtain limited access to a user\'s account without the password. The dangerous part in labs is usually a redirect URI the provider does not lock down.',
    },
    partial: 'oauth-2-basics',
    refs: [
      {
        title: 'PortSwigger: OAuth 2.0 authentication',
        url: 'https://portswigger.net/web-security/oauth',
      },
      {
        title: 'RFC 6749: The OAuth 2.0 Authorization Framework',
        url: 'https://www.rfc-editor.org/rfc/rfc6749.html',
      },
    ],
  },
  {
    id: 'concept.dompurify',
    kind: 'concept',
    match: {
      langs: ['javascript'],
      tokens: ['DOMPurify'],
      firstOnly: false,
    },
    term: { en: 'DOMPurify' },
    short: {
      en: 'DOMPurify is a sanitizer that strips dangerous HTML before the browser parses it. It is widely used as a defense around sinks like `innerHTML`, but misconfiguration can still let markup through.',
    },
    refs: [
      {
        title: 'DOMPurify (cure53)',
        url: 'https://github.com/cure53/DOMPurify',
      },
      {
        title: 'PortSwigger: Preventing XSS',
        url: 'https://portswigger.net/web-security/cross-site-scripting/preventing',
      },
    ],
  },
  {
    id: 'concept.open-redirection',
    kind: 'concept',
    term: { en: 'Open redirection' },
    short: {
      en: 'Open redirection lets user input choose the `Location` (or JS equivalent) of a redirect. Attackers use it for phishing, and sometimes as a stepping stone to SSRF filter bypass.',
    },
    partial: 'open-redirection',
    refs: [
      {
        title: 'PortSwigger: DOM-based open redirection',
        url: 'https://portswigger.net/web-security/dom-based/open-redirection',
      },
      {
        title: 'OWASP: Unvalidated Redirects and Forwards',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html',
      },
    ],
  },
  {
    id: 'concept.algorithm-confusion',
    kind: 'concept',
    term: { en: 'JWT algorithm confusion' },
    short: {
      en: 'Algorithm confusion forges a JWT by switching `alg` from an asymmetric algorithm (RS256) to HMAC (HS256) and signing with the server\'s own public key. The server then verifies HMAC using that public key as the secret.',
    },
    partial: 'jwt-algorithm-confusion',
    refs: [
      {
        title: 'PortSwigger: JWT algorithm confusion',
        url: 'https://portswigger.net/web-security/jwt/algorithm-confusion',
      },
      {
        title: 'RFC 7519: JSON Web Token',
        url: 'https://www.rfc-editor.org/rfc/rfc7519.html',
      },
    ],
  },
  {
    id: 'concept.jwt-kid',
    kind: 'concept',
    term: { en: 'JWT kid path traversal' },
    short: {
      en: 'The JWT `kid` (key ID) tells the server which key to use for verification. If the server treats `kid` as a file path, `../` can point it at a file whose contents become the HMAC secret.',
    },
    partial: 'jwt-kid-path-traversal',
    refs: [
      {
        title: 'PortSwigger: Injecting JWTs via the kid parameter',
        url: 'https://portswigger.net/web-security/jwt#injecting-self-signed-jwts-via-the-kid-parameter',
      },
      {
        title: 'RFC 7515: kid (Key ID) Header Parameter',
        url: 'https://www.rfc-editor.org/rfc/rfc7515.html#section-4.1.4',
      },
    ],
  },
  {
    id: 'concept.jwt-unverified',
    kind: 'concept',
    term: { en: 'Unverified JWT signature' },
    short: {
      en: 'Some servers decode a JWT and trust the payload without checking the signature. Anyone can then change claims such as `sub` and the server will still accept the token.',
    },
    partial: 'jwt-unverified-signature',
    refs: [
      {
        title: 'PortSwigger: Flawed JWT signature verification',
        url: 'https://portswigger.net/web-security/jwt#flawed-jwt-signature-verification',
      },
      {
        title: 'RFC 7519: JSON Web Token',
        url: 'https://www.rfc-editor.org/rfc/rfc7519.html',
      },
    ],
  },
  {
    id: 'concept.business-logic',
    kind: 'concept',
    term: { en: 'Business logic flaw' },
    short: {
      en: 'A business logic flaw uses the application\'s own steps so the outcome hurts the business. The requests look legitimate, because a required step never runs or two features combine that were not meant to.',
    },
    partial: 'business-logic',
    refs: [
      {
        title: 'PortSwigger: Business logic vulnerabilities',
        url: 'https://portswigger.net/web-security/logic-flaws',
      },
      {
        title: 'OWASP: Business Logic Vulnerability',
        url: 'https://community.owasp.org/vulnerabilities/Business_logic_vulnerability',
      },
      {
        title: 'CWE-840: Business Logic Errors',
        url: 'https://cwe.mitre.org/data/definitions/840.html',
      },
    ],
  },
  {
    id: 'concept.broken-access-control',
    kind: 'concept',
    term: { en: 'Broken access control' },
    short: {
      en: 'Broken access control lets a person reach an action their role should have blocked. The check is missing, or it trusts a fact the attacker was able to change.',
    },
    refs: [
      {
        title: 'PortSwigger: Access control',
        url: 'https://portswigger.net/web-security/access-control',
      },
      {
        title: 'OWASP: A01:2021 Broken Access Control',
        url: 'https://top10.owasp.org/A01_2021-Broken_Access_Control/',
      },
      {
        title: 'CWE-284: Improper Access Control',
        url: 'https://cwe.mitre.org/data/definitions/284.html',
      },
    ],
  },
  {
    id: 'concept.vertical-privilege-escalation',
    kind: 'concept',
    term: { en: 'Vertical privilege escalation' },
    short: {
      en: 'Vertical privilege escalation is a normal user gaining a higher role, such as admin functionality. The account stays the same, and the authorization level changes.',
    },
    refs: [
      {
        title: 'PortSwigger: Vertical privilege escalation',
        url: 'https://portswigger.net/web-security/access-control#vertical-privilege-escalation',
      },
      {
        title: 'CWE-269: Improper Privilege Management',
        url: 'https://cwe.mitre.org/data/definitions/269.html',
      },
    ],
  },
  {
    id: 'concept.mass-assignment',
    kind: 'concept',
    term: { en: 'Mass assignment' },
    short: {
      en: 'Mass assignment copies request fields onto an object without an allowlist. A field the form never showed, such as `email` or `role`, can then be written by the client.',
    },
    refs: [
      {
        title: 'OWASP: Mass Assignment Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html',
      },
      {
        title: 'CWE-915: Mass assignment',
        url: 'https://cwe.mitre.org/data/definitions/915.html',
      },
    ],
  },
  {
    id: 'concept.mcp',
    kind: 'concept',
    term: { en: 'MCP (Model Context Protocol)' },
    short: {
      en: 'MCP is a published specification, so the exact request formats can be read before testing a server. It defines the messages only: authenticating callers, authorizing actions, and validating arguments are left to the code of each server.',
    },
    partial: 'mcp-tools',
    refs: [
      {
        title: 'PortSwigger: MCP server vulnerabilities',
        url: 'https://portswigger.net/web-security/mcp',
      },
      {
        title: 'MCP specification: 2025-06-18',
        url: 'https://modelcontextprotocol.io/specification/2025-06-18',
      },
    ],
  },
  {
    id: 'concept.mcp-server',
    kind: 'concept',
    term: { en: 'MCP server' },
    short: {
      en: 'The server sits between the AI client and the data or actions of a website. The AI client does not check requests for it, so the server has to verify both who is calling and what they send.',
    },
    partial: 'mcp-tools',
    refs: [
      {
        title: 'PortSwigger: MCP server vulnerabilities',
        url: 'https://portswigger.net/web-security/mcp',
      },
      {
        title: 'MCP specification: 2025-06-18',
        url: 'https://modelcontextprotocol.io/specification/2025-06-18',
      },
    ],
  },
  {
    id: 'concept.mcp-tool',
    kind: 'concept',
    match: {
      langs: ['json', 'bash'],
      tokens: ['tools/call', 'tools/list'],
      firstOnly: false,
    },
    term: { en: 'MCP tool' },
    short: {
      en: 'A tool runs backend code on request, such as a database lookup. It usually shares that code with the website itself, so a weakness in it can be reached through the tool even when no web page triggers it.',
    },
    partial: 'mcp-tools',
    refs: [
      {
        title: 'PortSwigger: Vulnerabilities in MCP tools',
        url: 'https://portswigger.net/web-security/mcp#vulnerabilities-in-mcp-tools',
      },
      {
        title: 'MCP specification: Tools',
        url: 'https://modelcontextprotocol.io/specification/2025-06-18/server/tools',
      },
    ],
  },
  {
    id: 'concept.json-rpc',
    kind: 'concept',
    match: {
      langs: ['json', 'bash'],
      tokens: ['jsonrpc'],
      firstOnly: false,
    },
    term: { en: 'JSON-RPC 2.0' },
    short: {
      en: 'JSON-RPC 2.0 is a general-purpose format from 2010 that MCP adopted rather than invented. Its error codes are standard as well: -32601 means the method does not exist, and -32602 means the parameters were invalid.',
    },
    partial: 'json-rpc-2',
    refs: [
      {
        title: 'JSON-RPC 2.0 specification',
        url: 'https://www.jsonrpc.org/specification',
      },
      {
        title: 'PortSwigger: How MCP servers work',
        url: 'https://portswigger.net/web-security/mcp#how-mcp-servers-work',
      },
    ],
  },
  {
    id: 'concept.mcp-server-vulnerabilities',
    kind: 'concept',
    term: { en: 'MCP server vulnerabilities' },
    short: {
      en: 'An MCP server vulnerability is any weakness that a directly sent request can reach, from injected tool arguments to weak authentication. The MCP Server Scanner extension for Burp Suite can enumerate a server and send requests to Repeater, and Burp Suite Professional can also scan the server for vulnerabilities.',
    },
    partial: 'mcp-server-vulnerabilities',
    refs: [
      {
        title: 'PortSwigger: MCP server vulnerabilities',
        url: 'https://portswigger.net/web-security/mcp',
      },
      {
        title: 'PortSwigger: Hidden tools are not restricted tools',
        url: 'https://portswigger.net/web-security/mcp#hidden-tools-are-not-restricted-tools',
      },
    ],
  },
  {
    id: 'concept.sql-injection',
    kind: 'concept',
    term: { en: 'SQL injection' },
    short: {
      en: 'SQL injection has been known since the 1990s and is still one of the most serious web vulnerabilities. Depending on the privileges of the database account, it can bypass a login, read or change any table, or delete records.',
    },
    partial: 'sql-injection-union',
    refs: [
      {
        title: 'PortSwigger: SQL injection',
        url: 'https://portswigger.net/web-security/sql-injection',
      },
      {
        title: 'OWASP: SQL Injection Prevention Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
      },
      {
        title: 'CWE-89: SQL Injection',
        url: 'https://cwe.mitre.org/data/definitions/89.html',
      },
    ],
  },
  {
    id: 'concept.sql-injection-union',
    kind: 'concept',
    term: { en: 'SQL injection UNION attack' },
    short: {
      en: 'A UNION attack works only when the response shows the rows returned by the query. If a single text column is available, several values can still be fetched at once by concatenating them, such as a username and a password joined into one string.',
    },
    partial: 'sql-injection-union',
    refs: [
      {
        title: 'PortSwigger: SQL injection UNION attacks',
        url: 'https://portswigger.net/web-security/sql-injection/union-attacks',
      },
      {
        title: 'PortSwigger: SQL injection',
        url: 'https://portswigger.net/web-security/sql-injection',
      },
    ],
  },
]
