import { createContext,useContext,useEffect,useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
const AuthContext=createContext<{user:User|null;ready:boolean;admin:boolean}>({user:null,ready:false,admin:false});
export function AuthProvider({children}:{children:React.ReactNode}){
 const [user,setUser]=useState<User|null>(null);const [ready,setReady]=useState(false);const [admin,setAdmin]=useState(false);const queryClient=useQueryClient();const router=useRouter();
 useEffect(()=>{let live=true;let generation=0;const apply=(next:User|null)=>{if(!live)return;setUser(next);setReady(true);setAdmin(false);const current=++generation;if(next)void supabase.rpc('has_role',{_user_id:next.id,_role:'admin'}).then(({data})=>{if(live&&generation===current)setAdmin(data===true);});};
 const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{apply(session?.user??null);if(['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event)){void router.invalidate();if(event!=='SIGNED_OUT')void queryClient.invalidateQueries();}});
 void supabase.auth.getSession().then(({data})=>{if(generation===0)apply(data.session?.user??null);});return()=>{live=false;subscription.unsubscribe();};},[queryClient,router]);
 return <AuthContext.Provider value={{user,ready,admin}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
