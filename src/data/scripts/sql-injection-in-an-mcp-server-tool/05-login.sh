curl -i "https://<lab-url>/login"

# Copy the session cookie and hidden csrf token from the login response.
curl -i "https://<lab-url>/login" \
  -H "Cookie: session=<session-cookie>" \
  --data-urlencode "csrf=<csrf-token>" \
  --data-urlencode "username=administrator" \
  --data-urlencode "password=<administrator-password>"
