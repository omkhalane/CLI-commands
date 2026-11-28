export function authFlow(){
const encode=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
return {
 async create(project,redirect,kind){const verifier=encode(crypto.getRandomValues(new Uint8Array(48))),challenge=encode(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)));return {project,redirect,kind,verifier,challenge,createdAt:Date.now()}},
 authorize(flow,provider){if(!['google','github'].includes(provider))throw Error('Unsupported OAuth provider');const u=new URL('/auth/v1/authorize',flow.project);u.search=new URLSearchParams({provider,redirect_to:flow.redirect,flow_type:'pkce',code_challenge:flow.challenge,code_challenge_method:'s256'});return u.href},
 body(flow,code,flowId){if(typeof code!=='string'||!code||code.length>2000)throw Error('Invalid authorization code');return {auth_code:code,code_verifier:flow.verifier,...(flowId?{flow_id:flowId}:{})}},
 valid(flow,project,now=Date.now()){return !!flow&&flow.project===project&&/^[a-zA-Z0-9_-]{43,128}$/.test(flow.verifier||'')&&Number.isFinite(flow.createdAt)&&now>=flow.createdAt&&now-flow.createdAt<=1800000},
 callback(href){const u=new URL(href),code=u.searchParams.get('code'),flowId=u.searchParams.get('flow_id'),error=u.searchParams.get('error')||u.searchParams.get('error_code'),implicit=/access_token=|refresh_token=/.test(u.hash);for(const k of ['code','flow_id','error','error_code','error_description'])u.searchParams.delete(k);if(implicit)u.hash='';return {code,flowId,error,implicit,clean:u.href}}
}}
