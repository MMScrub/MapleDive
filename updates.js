// Pages stamps the same build number on every JS import. Local previews skip checks.
export function watchUpdates(isIdle,env=window){
  const build=Number(new URL(import.meta.url).searchParams.get('v')?.match(/^build(\d+)$/)?.[1])
  if(!build)return ()=>false
  const {document,location}=env
  let pending=0,checking=false,redirecting=false
  function apply(mode){
    if(!pending||redirecting||env.navigator.onLine===false)return redirecting
    const url=new URL(location.href)
    url.searchParams.set('v','build'+pending)
    if(mode==='practice')url.searchParams.set('resume','practice')
    redirecting=true
    location.replace(url.href)
    return true
  }
  async function check(){
    if(document.hidden||checking||redirecting||env.navigator.onLine===false)return
    checking=true
    try{
      const response=await env.fetch('./version.json?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(5000)})
      if(!response.ok)return
      const next=(await response.json()).build
      if(!Number.isSafeInteger(next)||next<=build)return
      // A CDN edge may briefly serve stale HTML after navigation. Don't reload in a loop.
      if(new URL(location.href).searchParams.get('v')==='build'+next)return
      pending=next
      if(!document.hidden&&isIdle())apply('daily')
    }catch{}finally{checking=false}
  }
  document.addEventListener('visibilitychange',check)
  env.addEventListener('online',check)
  env.addEventListener('pageshow',event=>{if(event.persisted)check()})
  env.setInterval(check,5*60*1000)
  check()
  return apply
}
