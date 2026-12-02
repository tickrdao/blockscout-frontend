# Deploy the Tickr testnet explorer

<!-- cspell:words Tickr Onest Aliyun aliyuncs KUBECONFIG napi linuxmusl -->

Serve the Tickr Blockscout frontend at **https://explorer.testnet.tickr.co** from the `testnet` namespace in the `tickr-nonprod` ACK cluster. Gateway continues to host the Blockscout API, stats service, explorer WebSocket and its own UI. **Build the image and verify the new Service before changing the existing explorer DNS record.**

| What uses it | Destination |
| --- | --- |
| Browser, frontend assets and canonical links | `https://explorer.testnet.tickr.co` → Cloudflare → public ALB → `blockscout-frontend` |
| Explorer API and stats | `https://blockscout.tickr-testnet.dev.eu-north-3.gateway.fm/api/v2/` and `/stats-service/api/v1/` on the same host |
| Explorer live updates | `wss://blockscout.tickr-testnet.dev.eu-north-3.gateway.fm/socket/v2/websocket?vsn=2.0.0` |
| Wallet RPC | `https://rpc.testnet.tickr.co` and `wss://rpc.testnet.tickr.co/ws`, chain ID `84257` |

**Handoff on December 1, 2026.** Gateway already allows the new explorer origin on stats GETs and OPTIONS preflights. Its core API serves data and the explorer socket accepts a heartbeat from that origin. Both wallet RPC transports work. The explorer CNAME still points at Gateway, which fails TLS for that name. Tickr owns the remaining deploy and DNS work. Gateway requires no change or redirect.

The platform reference is [nonprod-gitops at `274f91d`](https://github.com/tickrdao/nonprod-gitops/tree/274f91d28cdc261c112541d24d78ac01a2e76935). The frontend branch `tickr-restyle` is based on upstream `v2.7.2`, the version Gateway operates with backend `10.2.6`. Gateway reports stats service `2.15.0`.

## 1. Prepare the frontend release

Use adjacent checkouts named `blockscout-frontend` and `nonprod-gitops`. Start in the frontend repo on a branch containing the reviewed restyle. The fork's default branch is `main`; the reviewed restyle lives on `tickr-restyle`. The deployment workflow and the `develop` and `testnet` branches were absent at handoff.

1. In the [Dockerfile](https://github.com/tickrdao/blockscout-frontend/blob/2653d70755691b5d35a9040d8aefece084b3398c/Dockerfile), add this line to the **`deps` stage**, immediately after the existing `COPY toolkit/components/forms/validators/url.ts ...` and before the first `RUN yarn --frozen-lockfile`:

   ```dockerfile
   COPY ui/shared/layout/utils.ts ./ui/shared/layout/utils.ts
   ```

   A clean build of the restyle fails at this step with `Could not resolve "ui/shared/layout/utils"`. Yarn runs Chakra type generation during install, and the restyled theme imports these layout constants. Copying the file before install resolves the import.

2. In [the Tickr preset](https://github.com/tickrdao/blockscout-frontend/blob/2653d70755691b5d35a9040d8aefece084b3398c/configs/envs/.env.tickr_testnet), replace the three entries below. Keep the API host, stats host, stats base path and local `file:///app/public/static/tickr/brand/...` logo paths in the preset. The two font URLs point at files served by this image. Keep the Next.js API proxy at its default (off in production).

   ```dotenv
   NEXT_PUBLIC_FONT_FAMILY_HEADING={'name':'Tickr Onest','url':'https://explorer.testnet.tickr.co/static/tickr/fonts/fonts.css'}
   NEXT_PUBLIC_FONT_FAMILY_BODY={'name':'Tickr Onest','url':'https://explorer.testnet.tickr.co/static/tickr/fonts/fonts.css'}
   NEXT_PUBLIC_NETWORK_RPC_URL=https://rpc.testnet.tickr.co
   ```

   The [entrypoint](https://github.com/tickrdao/blockscout-frontend/blob/2653d70755691b5d35a9040d8aefece084b3398c/deploy/scripts/entrypoint.sh) exports preset values over same-named pod variables. It skips app protocol, host, port, environment and API WebSocket protocol. Set those five in the Helm values below. Setting just the font or wallet URLs in Helm leaves the old preset values active.

3. Copy the platform build workflow into the frontend repo.

   ```sh
   cp ../nonprod-gitops/templates/github/build-nonprod.yml .github/workflows/build-nonprod.yml
   ```

   Replace the existing top-level `env.BUILD_ARGS` entry with the following mapping. Leave `BUILD_TARGET` empty to build the final `runner` stage.

   ```yaml
   BUILD_ARGS: |
     ENVS_PRESET=tickr_testnet
     GIT_TAG=v2.7.2
     GIT_COMMIT_SHA=${{ github.sha }}
   ```

4. Have the org owner enable Actions for the build repo and grant it access to the `tickr-nonprod` runner group. The frontend fork is public. Use a private build repo if public repos cannot use that group. If the owner enables the public fork, restrict runner access to the reviewed build workflow on the protected branches. Review the inherited upstream workflows before enabling Actions. Grant access in the runner group settings. The GitHub App installation stays scoped to GitOps.
5. Make the template's four Actions secrets available to the build repo: `ALIYUN_ROLE_ARN_DEV`, `ALIYUN_ROLE_ARN_TESTNET`, `ALIYUN_OIDC_PROVIDER_ARN` and `ACR_NONPROD_INSTANCE_ID`. Verify that the branch OIDC subjects for the chosen repo can assume the corresponding RAM roles. Use the image name `blockscout-frontend`. If the build repo has another name, set the repository Actions variable `SERVICE=blockscout-frontend`.
6. For first-time branch setup, create `develop` and `testnet` from the common upstream base `tickr-main` (`v2.7.2`) and protect them. Merge the reviewed restyle, Dockerfile, preset and workflow into `develop` by PR, then promote `develop` → `testnet` by PR. On later releases, use the same promotion path. Record the full **testnet workflow commit SHA** from the successful build.

The build runs inside the VPC and publishes `tickr-nonprod-registry-vpc.ap-northeast-1.cr.aliyuncs.com/tickr-testnet/blockscout-frontend:testnet-<40-character SHA>`. The CI job summary identifies the tag. `GIT_TAG=v2.7.2` records the upstream base in the frontend. Admission and Image Updater use the ACR image and the SHA tag.

## 2. Add the testnet Helm values

The platform owner opens a PR in `nonprod-gitops` adding **`app/testnet/blockscout-frontend/values.yaml`** with the following contents. The chart creates the Deployment, Service and Ingress. The frontend needs no runtime Secret.

```yaml
replicas: 1
containerPort: 3000
podSecurityContext:
  runAsUser: 1001
  runAsGroup: 1001
  fsGroup: 1001
securityContext:
  readOnlyRootFilesystem: false
probes:
  path: /api/healthz
writableDirs:
  - /app/.next/cache
resources:
  requests: {cpu: 200m, memory: 512Mi}
  limits: {memory: 1Gi}
env:
  - {name: HOSTNAME, value: "0.0.0.0"}
  - {name: NEXT_PUBLIC_APP_PROTOCOL, value: "https"}
  - {name: NEXT_PUBLIC_APP_HOST, value: "explorer.testnet.tickr.co"}
  - {name: NEXT_PUBLIC_APP_PORT, value: "443"}
  - {name: NEXT_PUBLIC_APP_ENV, value: "production"}
  - {name: NEXT_PUBLIC_API_WEBSOCKET_PROTOCOL, value: "wss"}
ingress:
  enabled: true
  hosts: [explorer.testnet.tickr.co]
```

The [Dockerfile](https://github.com/tickrdao/blockscout-frontend/blob/2653d70755691b5d35a9040d8aefece084b3398c/Dockerfile) runs as UID 1001. At startup it writes the browser config and logos under `/app/public/assets`, generates other files under `/app/public` and runs the favicon tool in its own directory. Have the platform owner review the per-service writable-root setting in the values PR. The container still runs without privilege escalation or Linux capabilities, under the chart's default seccomp profile. Mounting an empty volume over `/app/public` would hide the shipped assets. If a read-only root is required, adapt the image or chart to provide prepopulated writable paths and test that image before rollout.

## 3. Render and roll out

From the **GitOps repo root**, after creating the values file, set `TESTNET_SHA` to the full commit SHA from the testnet image build. The commands below assume a shell with the correct `KUBECONFIG` selected for `tickr-nonprod`. Check the context before running cluster commands.

```sh
: "${TESTNET_SHA:?Set TESTNET_SHA to the full SHA from the testnet CI build}"
IMAGE_REPO=tickr-nonprod-registry-vpc.ap-northeast-1.cr.aliyuncs.com/tickr-testnet/blockscout-frontend
VALUES=app/testnet/blockscout-frontend/values.yaml
helm lint charts/tickr-service -f "$VALUES" \
  --set-string image.repository="$IMAGE_REPO" --set-string image.tag="testnet-$TESTNET_SHA"
helm template blockscout-frontend charts/tickr-service -n testnet -f "$VALUES" \
  --set-string image.repository="$IMAGE_REPO" --set-string image.tag="testnet-$TESTNET_SHA" \
  > /tmp/blockscout-frontend-testnet.yaml
kubectl config current-context
kubectl -n testnet describe resourcequota quota
kubectl -n testnet apply --dry-run=server -f /tmp/blockscout-frontend-testnet.yaml
```

Expect a Deployment with the exact ACR image and probes on `/api/healthz`, a Service on port 80 targeting container port 3000, and an Ingress on `alb-public` for the explorer hostname. With an empty image tag, the chart intentionally renders none of them. Check live quota headroom for the pod and one extra pod during rolling updates. The stated requests and limit are starting values.

Merge the values PR into GitOps `main` once CI has published the image. The `apps-testnet` ApplicationSet creates `blockscout-frontend-testnet`. Image Updater supplies the Helm image tag, and Argo CD syncs it. A new Application can briefly have no workloads. Once the Deployment appears, run:

```sh
kubectl -n argocd get application blockscout-frontend-testnet
kubectl -n testnet rollout status deployment/blockscout-frontend --timeout=5m
kubectl -n testnet get deployment blockscout-frontend -o jsonpath='{.spec.template.spec.containers[0].image}{"\n"}'
kubectl -n testnet logs deployment/blockscout-frontend -c app --tail=100
kubectl -n testnet get ingress blockscout-frontend -o wide
kubectl -n testnet port-forward service/blockscout-frontend 18080:80
```

Keep the port-forward open. In a second terminal, verify the image before touching DNS:

```sh
curl -fsS http://127.0.0.1:18080/api/healthz
curl -fsS http://127.0.0.1:18080/assets/envs.js | grep -E 'NEXT_PUBLIC_(APP_HOST|API_HOST|STATS_API_HOST|NETWORK_RPC_URL|FONT_FAMILY_(BODY|HEADING)|GIT_COMMIT_SHA)'
curl -fsS -o /dev/null http://127.0.0.1:18080/static/tickr/fonts/onest-latin.woff2
curl -fsS -o /dev/null http://127.0.0.1:18080/assets/configs/network_logo.svg
```

Expect HTTP 200 and JSON `"ok"` for health. Check the deployed image and the generated commit SHA against the testnet build. Check the other browser config values against the destinations above.

In the December 1 local rehearsal, the Linux/amd64 image built with the step 1 changes and served health after 18 seconds as UID/GID 1001 with a 1 GiB limit. The generated env, font and logo files, homepage, `/blocks` and `/stats` passed the HTTP checks. The favicon generator kept the shipped browser icon because it cannot fetch the preset's `file://` URL. For a branded tab icon, package the favicon files or set `FAVICON_MASTER_URL` to a Tickr icon over HTTPS that the container can reach before DNS cutover.

## 4. Switch the explorer hostname

1. Wait for a Ready pod and a populated Ingress address. Get the ALB hostname from the live Ingress, or confirm it against the existing faucet Ingress on the same controller.

   ```sh
   kubectl -n testnet get ingress blockscout-frontend faucet-frontend \
     -o custom-columns='NAME:.metadata.name,ALB:.status.loadBalancer.ingress[*].hostname'
   ```

2. In Cloudflare, confirm an active **edge certificate** covers `explorer.testnet.tickr.co` (an exact name or `*.testnet.tickr.co`). Use **Full (strict)** to the origin. The GitOps ALB listener already declares an **origin certificate** for `*.testnet.tickr.co` and only accepts Cloudflare traffic on HTTPS 443. The chart supplies the listener annotation. No per-Ingress TLS secret is needed.
3. **Edit the existing explorer CNAME** from `blockscout.tickr-testnet.dev.eu-north-3.gateway.fm` to the ALB hostname. Enable **Proxied** (orange cloud) for this record. Keep `rpc.testnet.tickr.co` and `_acme-challenge.rpc.testnet.tickr.co` DNS-only at their existing Gateway targets for RPC and certificate renewal.
4. Verify through Cloudflare from a public network.

   ```sh
   curl -fsS https://explorer.testnet.tickr.co/api/healthz
   curl -fsS https://explorer.testnet.tickr.co/assets/envs.js | grep NEXT_PUBLIC_GIT_COMMIT_SHA
   ```

Open the homepage in a browser. Check the Tickr logo and font, populated stats cards, transaction chart, and new blocks arriving without a refresh. In the Network tab, Gateway should serve the API and stats requests and upgrade the explorer WebSocket. Search for a block, transaction and address. Refresh a detail page directly and check the mobile header. Also check pagination on `/txs`, the `/blocks`, `/tokens` and `/stats` pages, and a missing page. In a test wallet, **Add Network** should offer chain `84257` with `https://rpc.testnet.tickr.co`.

## If a check fails

| Symptom | What to check |
| --- | --- |
| CI stays queued or cannot push | Check runner-group access to the chosen repo/workflow, the protected branch, its OIDC trust, the four Actions secrets and `SERVICE`. The registry endpoint is VPC-only. |
| Yarn install fails in `@ipshipyard/node-datachannel` | Verify the BuildKit environment can download the pinned `v0.26.6` release asset `node-datachannel-v0.26.6-napi-v8-linuxmusl-x64.tar.gz` from `ipshipyard/js-node-datachannel` on GitHub. A failed download can lead to a second error in the package's source-build fallback. Restore access and retry the job. |
| CI build stops | For a Chakra import error, check the `COPY` in step 1. For exit 137 or `OOMKilled`, inspect the BuildKit sidecar, which has a 6 GiB limit. The Dockerfile allows an 8 GiB Node heap. For a job timeout, check the template's 30-minute limit against the cold-build duration. |
| Application exists but no Deployment | Check the exact ACR repo and tag against `^testnet-[0-9a-f]{40}$`. In Argo inspect the Application's `image.repository` and `image.tag` Helm parameters and Image Updater's registry access. `buildcache` does not qualify. |
| Pod restarts or never becomes Ready | Inspect pod events with `kubectl -n testnet describe pod -l app.kubernetes.io/name=blockscout-frontend` and previous logs with `kubectl -n testnet logs deployment/blockscout-frontend -c app --previous`. Check for write errors, invalid env, OOM, or liveness failures during startup. The chart begins liveness checks after 20 seconds. If slow initialization repeatedly kills an otherwise healthy pod, add startup-probe support to the shared chart and allow enough time for the measured cold start. |
| Health is green but branding or data is missing | Inspect `/assets/envs.js` and the logo and font requests. Verify the image used the Tickr preset. If stats fail, repeat an OPTIONS preflight and a GET against Gateway's `/stats-service/api/v1/pages/main` with `Origin: https://explorer.testnet.tickr.co`. |
| Internal checks pass but public HTTPS fails | Check the explorer CNAME target and proxy status, Cloudflare edge certificate, ALB host rule, origin certificate and backend health. The ALB ACL drops direct internet connections. |

## Rollback

For an image regression, revert the frontend change through `develop`, promote to `testnet`, and verify the new SHA tag rolls out. For a Helm configuration regression, revert the values change in GitOps and verify Argo syncs it. A manual Deployment edit or Argo image override can be overwritten by reconciliation.

For a failed first launch, keep the custom hostname out of published links and direct users to [Gateway's working explorer](https://blockscout.tickr-testnet.dev.eu-north-3.gateway.fm/). Repointing the Tickr hostname to Gateway reproduces the TLS failure. If decommissioning the frontend, remove its Cloudflare record and revert the GitOps service-folder addition. The RPC and Gateway services have separate lifecycles.
