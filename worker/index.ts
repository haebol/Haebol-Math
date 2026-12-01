import { CfAdminAuthEnv, handleCfAdminAuthRequest } from '../shared/cfAdminAuth';

interface WorkerAssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface WorkerEnv extends CfAdminAuthEnv {
  ASSETS: WorkerAssetsBinding;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/admin/auth/')) {
      return handleCfAdminAuthRequest(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
