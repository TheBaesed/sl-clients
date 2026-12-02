# Salt & Light client sites

One folder per client. Each folder is a finished static site that Cloudflare publishes
from the client's own Cloudflare account. Pushing to `main` puts changes live.

| Folder | Client | Domain | Cloudflare project |
|---|---|---|---|
| waxbox | The Wax Box | thewaxbox.org | sl-clients (set up by hand, Dec 2, 2026) |

## Adding a client
1. Client: free Cloudflare account, buys the domain there on their card, invites cttl89@gmail.com as Administrator.
2. Us: copy `_template/` to `<slug>/`, fill in CLIENT-SLUG and CLIENT-DOMAIN, put the built site in `<slug>/public`, push.
3. Chris, in the client's account: Workers & Pages -> Create -> Import a repository -> sl-clients,
   project name `<slug>`, root directory `<slug>` -> Deploy. Domain, www, DNS and HTTPS are handled by the config.

Sources and build scripts live in the saltandlightweb repo under `kit/clients/`.
