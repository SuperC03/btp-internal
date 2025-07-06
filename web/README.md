# BTP Internal Web
Frontend for most services, written with NextJS

## Assets
[Beta Theta Pi](https://beta.org) assets come from [their website](https://www.beta.org/media-guides/), no ownership on the part of the developer is implied.

## Environmental Variables
### Authentication
- `AUTH_SECRET`: key used by AuthJS to encrypt session cookies, can be generated via `npx auth secret`
- `AUTH_OKTA_ID`: supplied by okta admin
- `AUTH_OKTA_SECRET`: supplied by okta admin
- `AUTH_OKTA_ISSUER`: supplied by okta admin

### Google Client
- `GOOGLE_KEY_PATH`: path to [Google service account](https://cloud.google.com/iam/docs/service-account-overview) keyfile

### Notification Board


## Config
### Users
Users able to log into the website should be listed in `config/users.yml`, in the format:
```yaml
users:
  - name: Bolin Blark
    email: bolblark@mit.edu
    officer: true
```

### Keys
Keys, which are useful for permanent setups or kiosks, for example, should be listed in `config/keys.yml`, in the format:
```yaml
keys:
  - name: Front door screen
    key: 689319e2-01e7-40bc-8d10-26766b6709b8 # ideally a uuid, not a guessable password
    exp: 31536000000 # session length, in milliseconds (eg. 1000 * 60 * 60 * 24 * 365)

```